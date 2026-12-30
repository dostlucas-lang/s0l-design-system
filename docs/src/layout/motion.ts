import { useEffect, useState } from "react"

// Peças das animações controladas por JavaScript (Accordion, Carousel,
// Chart Line, Chip, Toast): a espera cancelável entre os passos, o loop de
// passos e a preferência de movimento reduzido.

/** Espera `ms`; o timer entra em `timers`, para o efeito cancelar ao sair. */
export const wait = (ms: number, timers: number[]) =>
  new Promise<void>((resolve) => {
    timers.push(window.setTimeout(resolve, ms))
  })

/** `prefers-reduced-motion: reduce`, acompanhando mudanças. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return reduced
}

/** Repete `steps` em loop: o tempo de cada passo e o que ele muda. */
export function useSequence(
  steps: [ms: number, run: () => void][],
  enabled: boolean
) {
  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    const timers: number[] = []
    async function loop() {
      while (!cancelled) {
        for (const [ms, run] of steps) {
          await wait(ms, timers)
          if (cancelled) return
          run()
        }
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
    }
    // `steps` só chama setState: a primeira versão serve para todo o loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled])
}
