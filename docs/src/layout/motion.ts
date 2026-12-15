import { useEffect, useState } from "react"

// Peças das animações controladas por JavaScript (Accordion, Carousel,
// Chart Line, Chip): a espera cancelável entre os passos e a preferência de
// movimento reduzido.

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
