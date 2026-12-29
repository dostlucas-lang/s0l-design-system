import { useEffect, type RefObject } from "react"

import { usePrefersReducedMotion, wait } from "./motion"

// A rolagem em loop dos exemplos (o Drawer e o Modal): muda o `scrollTop` do
// elemento, sem ponteiro (como a rolagem da página no Accordion): um impulso
// que arranca rápido e desacelera (~1s) para descer, uma pausa e outro para
// subir. A distância é medida (`scrollHeight - clientHeight`). Com movimento
// reduzido: parado no topo.

/** Desacelera como o `cubic-bezier(0.15, 0.75, 0.3, 1)` do Accordion. */
const easeOut = (t: number) => 1 - (1 - t) ** 4

const SCROLL_DURATION = 1000

/**
 * Rola o elemento até `to` em `SCROLL_DURATION`, quadro a quadro. Resolve
 * `false` quando a animação é cancelada.
 */
export function scrollElement(
  el: HTMLElement,
  to: number,
  isCancelled: () => boolean
) {
  const from = el.scrollTop
  return new Promise<boolean>((resolve) => {
    const start = performance.now()
    const tick = (now: number) => {
      if (isCancelled()) return resolve(false)
      const t = Math.min(1, Math.max(0, now - start) / SCROLL_DURATION)
      el.scrollTop = from + (to - from) * easeOut(t)
      if (t < 1) requestAnimationFrame(tick)
      else resolve(true)
    }
    requestAnimationFrame(tick)
  })
}

/** Rola o elemento de `ref` até o fim e de volta ao topo, sem parar. */
export function useScrollLoop(ref: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (reduced || !el) return
    let cancelled = false
    const isCancelled = () => cancelled
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)

    async function loop() {
      el!.scrollTop = 0
      while (!cancelled) {
        if (!(await step(1000))) return
        const distance = el!.scrollHeight - el!.clientHeight
        if (!(await scrollElement(el!, distance, isCancelled))) return
        if (!(await step(1200))) return
        if (!(await scrollElement(el!, 0, isCancelled))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      el.scrollTop = 0
    }
  }, [reduced, ref])
}
