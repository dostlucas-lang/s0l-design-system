import { useEffect, useRef, useState } from "react"

import { Cursor } from "../layout/cursor"
import { screenScale } from "../layout/fit"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { followTip } from "./chip-menu-demo"

// O loop da seleção numa lista paginada, comum ao List Item (Seleção) e ao
// Pagination (Filtros e seleção). A mão avança para a página 2 e volta:
// - `preserve` (Fazer): os itens de `initial` continuam marcados;
// - sem `preserve` (Não fazer): a seleção some ao trocar de página, e a mão
//   marca os dois de novo.
// Os dois ciclos terminam onde começaram. Com movimento reduzido: a página 1
// depois de voltar, sem a mão.

/**
 * `forward` e `back` são os `data-demo` das partes que trocam de página
 * (espalhe `forced(chave)` nelas); `checks` é o seletor dos Checkboxes da
 * lista, na ordem dos itens. O `ref` vai na raiz `relative`, e `cursor`,
 * dentro dela.
 */
export function usePagedSelection({
  preserve,
  initial,
  forward,
  back,
  checks,
}: {
  preserve: boolean
  /** Os dois primeiros itens da página 1. Precisa ser estável. */
  initial: string[]
  forward: string
  back: string
  checks: string
}) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(initial)
  const [hover, setHover] = useState<string | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}
    let at: string | number = forward

    /** Onde a ponta do dedo toca a parte (a chave) ou o Checkbox (o índice). */
    function measure(key: string | number) {
      const part =
        typeof key === "number"
          ? root!.querySelectorAll(checks)[key]
          : root!.querySelector(`[data-demo="${key}"]`)!
      const origin = root!.getBoundingClientRect()
      const rect = part.getBoundingClientRect()
      const k = screenScale(root!)
      return {
        x: (rect.left - origin.left + rect.width * 0.6) / k,
        y: (rect.top - origin.top + rect.height * 0.6) / k,
      }
    }

    /** Leva a mão até a parte e clica. */
    async function press(key: string | number) {
      const target = measure(key)
      if (key !== at) {
        setCursor({ ...target, pressed: false })
        stopTip = followTip(root!, setHover)
        if (!(await step(550))) return false
        stopTip()
        setHover(typeof key === "string" ? key : null)
        at = key
        if (!(await step(350))) return false
      } else if (!(await step(900))) return false
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      return true
    }

    async function loop() {
      setPage(1)
      setSelected(initial)
      setCursor({ ...measure(forward), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover(forward)
      while (!cancelled) {
        if (!(await press(forward))) return
        setPage(2)
        if (!preserve) {
          setSelected([])
          // A barra some e a lista sobe: a parte clicada sai de baixo da mão.
          setHover(null)
        }
        if (!(await step(1000))) return
        if (!(await press(back))) return
        setPage(1)
        if (!(await step(1400))) return
        if (!preserve) {
          if (!(await press(0))) return
          setSelected([initial[0]])
          // A barra volta e empurra a lista: espera para medir o próximo.
          if (!(await step(50))) return
          if (!(await press(1))) return
          setSelected(initial)
          if (!(await step(500))) return
        }
        // De volta à parte de avançar, para o próximo ciclo.
        setCursor({ ...measure(forward), pressed: false })
        stopTip = followTip(root!, setHover)
        if (!(await step(550))) return
        stopTip()
        setHover(forward)
        at = forward
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced, preserve, initial, forward, back, checks])

  return {
    ref,
    page: reduced ? 1 : page,
    selected: reduced ? (preserve ? initial : []) : selected,
    /** `disabled`: a parte sem ação, que não tem Hover nem Pressed. */
    forced: (key: string, disabled = false) => ({
      "data-demo": key,
      "data-force-hover":
        !reduced && !disabled && hover === key ? "" : undefined,
      "data-force-active":
        !reduced && !disabled && hover === key && cursor.pressed
          ? ""
          : undefined,
    }),
    cursor: !reduced && shown && (
      <Cursor
        className="absolute top-0 left-0 z-10 transition-transform duration-500 ease-in-out"
        style={{
          // A ponta do dedo fica em (1, 1) do Cursor.
          transform: `translate(${cursor.x - 1}px, ${cursor.y - 1}px) scale(${cursor.pressed ? 0.85 : 1})`,
          transitionDuration: cursor.pressed ? "100ms" : undefined,
        }}
      />
    ),
  }
}
