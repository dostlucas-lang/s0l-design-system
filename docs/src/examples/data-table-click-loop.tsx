import { useEffect, useRef, useState } from "react"

import { Cursor } from "../layout/cursor"
import { screenScale } from "../layout/fit"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { followTip } from "./chip-menu-demo"

// O loop de cliques das animações do Data Table (Busca e Ações em
// lote). Os alvos são partes de dentro do componente, que não recebem
// props: o `data-demo` e os estados de Hover e Pressed são postos direto no
// elemento, no passo dele.

export type ClickStep = {
  target: (root: HTMLElement) => Element | null
  /**
   * O que o clique muda. Uma digitação espera entre as letras com `step`, que
   * devolve `false` quando a animação para.
   */
  run: (
    root: HTMLElement,
    step: (ms: number) => Promise<boolean>
  ) => void | Promise<void>
  /** A espera depois do clique, em ms. */
  hold?: number
}

/**
 * Repete `steps`, que precisa ser estável e terminar no estado inicial. O
 * `ref` vai na raiz `relative`, e `cursor`, dentro dela. Com movimento
 * reduzido, nada roda.
 */
export function useClickLoop(steps: ClickStep[]) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}
    let at: Element | null = null
    let hovered: Element | null = null

    const hover = (el: Element | null) => {
      if (el === hovered) return
      hovered?.removeAttribute("data-force-hover")
      el?.setAttribute("data-force-hover", "")
      hovered = el
    }

    const point = (el: Element) => {
      const origin = root.getBoundingClientRect()
      const rect = el.getBoundingClientRect()
      const k = screenScale(root)
      return {
        x: (rect.left - origin.left + rect.width * 0.6) / k,
        y: (rect.top - origin.top + rect.height * 0.6) / k,
      }
    }

    async function loop() {
      if (!(await step(650))) return
      for (let i = 0; !cancelled; i = (i + 1) % steps.length) {
        const { target, run, hold = 900 } = steps[i]
        const el = target(root!)
        if (!el) return
        const to = point(el)
        if (el !== at) {
          el.setAttribute("data-demo", String(i))
          const first = at === null && i === 0
          setCursor({ ...to, pressed: false })
          stopTip = followTip(root!, (key) =>
            hover(key ? root!.querySelector(`[data-demo="${key}"]`) : null)
          )
          if (!(await step(first ? 50 : 550))) return
          setShown(true)
          stopTip()
          hover(el)
          at = el
          if (!(await step(450))) return
        }
        el.setAttribute("data-force-active", "")
        setCursor({ ...to, pressed: true })
        if (!(await step(150))) return
        el.removeAttribute("data-force-active")
        setCursor({ ...to, pressed: false })
        await run(root!, step)
        if (!(await step(50))) return
        // O alvo saiu de baixo da mão (a barra empurrou a Table): sem hover.
        if (Math.abs(point(el).y - to.y) > 2) hover(null)
        if (!(await step(hold))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
      stopTip()
      hover(null)
    }
  }, [reduced, steps])

  return {
    ref,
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
