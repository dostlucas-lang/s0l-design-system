import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"

import { followTip } from "./chip-menu-demo"

// O loop de cliques sobre o Calendar real, das animações do Date Picker e do
// Calendar (Seleção de mês e ano e Intervalo de datas). Os botões recebem os
// cliques de verdade (`click()`): as visualizações, as legendas e os destaques
// vêm do componente.
//
// O hover segue a ponta do dedo o tempo todo (`followTip`), inclusive depois
// de um clique, quando outra parte aparece embaixo do dedo; os botões
// mostram o Pressed no clique. Com movimento reduzido: o calendário parado,
// sem a mão.

/**
 * Os alvos: o Header Button, um mês / ano da grade, pela legenda, ou um dia,
 * pela data (`day-2026-01-16`).
 */
export type CalendarKey = "caption" | `item-${string}` | `day-${string}`

/**
 * Marca as partes com o `data-demo` (o que o `followTip` procura). As
 * partes trocam a cada visualização, dentro do Calendar: marca de novo a
 * cada medida.
 */
function tagParts(root: HTMLElement) {
  root
    .querySelector("[data-slot=calendar-caption]")
    ?.setAttribute("data-demo", "caption")
  root
    .querySelectorAll<HTMLElement>("[data-slot=calendar-button]")
    .forEach((item) =>
      item.setAttribute("data-demo", `item-${item.textContent?.trim()}`)
    )
  root
    .querySelectorAll<HTMLElement>("[data-slot=calendar-day]:not(:disabled)")
    .forEach((day) => day.setAttribute("data-demo", `day-${day.dataset.day}`))
}

const part = (root: HTMLElement, key: CalendarKey) =>
  root.querySelector<HTMLElement>(`[data-demo="${key}"]`)

/** Onde a ponta do dedo toca a parte: no meio, um pouco abaixo. */
function measure(root: HTMLElement, key: CalendarKey) {
  tagParts(root)
  const el = part(root, key)
  if (!el) return { x: 0, y: 0 }
  const origin = root.getBoundingClientRect()
  const rect = el.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  return {
    x: (rect.left - origin.left + rect.width * 0.55) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

export function CalendarClickLoop({
  sequence,
  pauses,
  children,
}: {
  /** Os cliques de um ciclo. Estável, e termina no estado inicial. */
  sequence: CalendarKey[]
  /** Os cliques (pelo índice) com uma pausa depois. Estável. */
  pauses: number[]
  /** O Calendar, com o painel em volta ou não. */
  children: ReactNode
}) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  // A altura do calendário, medida antes de qualquer clique, fica como
  // altura mínima do box: as grades de mês e de ano são mais baixas.
  useLayoutEffect(() => {
    const root = ref.current
    const content = root?.firstElementChild as HTMLElement | null | undefined
    if (root && content) root.style.minHeight = `${content.offsetHeight}px`
  }, [])

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let hover: CalendarKey | null = null
    let pressed = false

    // Hover e Pressed forçados na parte sob a ponta do dedo.
    const paint = () => {
      root.querySelectorAll<HTMLElement>("[data-demo]").forEach((el) => {
        const on = el.dataset.demo === hover
        if (on) el.setAttribute("data-force-hover", "")
        else el.removeAttribute("data-force-hover")
        if (on && pressed) el.setAttribute("data-force-active", "")
        else el.removeAttribute("data-force-active")
      })
    }
    tagParts(root)
    const stopTip = followTip<CalendarKey>(root, (key) => {
      tagParts(root)
      hover = key
      paint()
    })

    let at = { x: -1, y: -1 }

    /** Leva a mão até a parte (se ela não estiver lá) e clica nela. */
    async function press(key: CalendarKey) {
      const target = measure(root!, key)
      const moves = Math.hypot(target.x - at.x, target.y - at.y) > 2
      if (moves) {
        setCursor({ ...target, pressed: false })
        at = target
        if (!(await step(800))) return false
      } else if (!(await step(550))) return false
      pressed = true
      paint()
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      part(root!, key)?.click()
      pressed = false
      paint()
      setCursor({ ...target, pressed: false })
      return true
    }

    async function loop() {
      // A mão aparece já sobre o primeiro alvo.
      at = measure(root!, sequence[0])
      setCursor({ ...at, pressed: false })
      if (!(await step(650))) return
      setShown(true)
      while (!cancelled) {
        for (const [index, key] of sequence.entries()) {
          if (!(await press(key))) return
          if (pauses.includes(index) && !(await step(900))) return
        }
        if (!(await step(900))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced, sequence, pauses])

  return (
    <div ref={ref} className="relative flex w-max flex-col items-start">
      {children}
      {!reduced && shown && (
        <Cursor
          className="absolute top-0 left-0 z-50 transition-transform duration-500 ease-in-out"
          style={{
            // A ponta do dedo fica em (1, 1) do Cursor.
            transform: `translate(${cursor.x - 1}px, ${cursor.y - 1}px) scale(${cursor.pressed ? 0.85 : 1})`,
            transitionDuration: cursor.pressed ? "100ms" : undefined,
          }}
        />
      )}
    </div>
  )
}
