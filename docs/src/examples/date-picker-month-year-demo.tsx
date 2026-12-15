import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"

import { followTip } from "./chip-menu-demo"
import { MonthCalendar, StaticPanel } from "./date-picker-content"

// Seleção de mês e ano, animado (pedido da pessoa, no lugar do fluxo
// desenhado no board). O Calendar real de dias, no painel parado do Date
// Picker, recebe os cliques de verdade (`click()` nos botões dele): as
// visualizações, as legendas e os destaques vêm do componente.
//
// O ciclo mostra as duas regras do texto:
// 1. o Header Button três vezes: dia → mês → ano → dia (janeiro de 2026);
// 2. o Header Button duas vezes (mês, ano), 2025 (volta para a visualização
//    de mês) e Jun (volta para a de dia): junho de 2025, sem passar mês a
//    mês pelas setas;
// 3. o caminho de volta, do mesmo jeito: Header Button duas vezes, 2026 e
//    Jan. O ciclo termina em janeiro de 2026, onde começou.
// Junho de 2025 e janeiro de 2026 têm 5 semanas: o painel de dias tem a
// mesma altura nos dois. O box guarda a altura do painel de dias, que é o
// maior, para não mudar quando o painel passa para mês ou ano.
//
// O hover segue a ponta do dedo o tempo todo (`followTip`), inclusive depois
// de um clique, quando outra parte aparece embaixo do dedo; os botões
// mostram o Pressed no clique. Com movimento reduzido: o painel de dias,
// parado, sem a mão.

/** Os alvos: o Header Button ou um mês / ano da grade, pela legenda. */
type Key = "caption" | `item-${string}`

const sequence: Key[] = [
  "caption",
  "caption",
  "caption",
  "caption",
  "caption",
  "item-2025",
  "item-Jun",
  "caption",
  "caption",
  "item-2026",
  "item-Jan",
]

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
}

const part = (root: HTMLElement, key: Key) =>
  root.querySelector<HTMLElement>(`[data-demo="${key}"]`)

/** Onde a ponta do dedo toca a parte: no meio, um pouco abaixo. */
function measure(root: HTMLElement, key: Key) {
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

export function DatePickerMonthYearDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  // A altura do painel de dias, medida antes de qualquer clique, fica como
  // altura mínima do box.
  useLayoutEffect(() => {
    const root = ref.current
    const panel = root?.querySelector<HTMLElement>(
      "[data-slot=date-picker-content]"
    )
    if (root && panel) root.style.minHeight = `${panel.offsetHeight}px`
  }, [])

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let hover: Key | null = null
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
    const stopTip = followTip<Key>(root, (key) => {
      tagParts(root)
      hover = key
      paint()
    })

    let at = { x: -1, y: -1 }

    /** Leva a mão até a parte (se ela não estiver lá) e clica nela. */
    async function press(key: Key) {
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
      // A mão aparece já sobre o Header Button.
      at = measure(root!, "caption")
      setCursor({ ...at, pressed: false })
      if (!(await step(650))) return
      setShown(true)
      while (!cancelled) {
        for (const [index, key] of sequence.entries()) {
          if (!(await press(key))) return
          // Pausas: depois de voltar ao dia (a 3ª legenda) e em junho.
          if (index === 2 || index === 6) {
            if (!(await step(900))) return
          }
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
  }, [reduced])

  return (
    <div ref={ref} className="relative flex w-max flex-col items-start">
      <StaticPanel>
        <MonthCalendar />
      </StaticPanel>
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
