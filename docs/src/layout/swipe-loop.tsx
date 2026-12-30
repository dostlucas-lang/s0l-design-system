import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import { TouchPoint } from "./cursor"
import { usePrefersReducedMotion } from "./motion"

// O gesto de rolagem horizontal, em loop, numa tela de 360px: o dedo
// (`TouchPoint`) arrasta a linha real do componente (`row`), solta, e ela
// continua por inércia até o fim; depois, o gesto contrário volta ao começo.
// O ciclo termina onde começou, sem salto. Com movimento reduzido: a linha
// parada no começo, sem o toque. Usado no Chip e nas Tabs.

/** A parte do percurso feita com o dedo; o resto é a inércia. */
const DRAG = 0.7

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
// O impulso que desacelera, como a rolagem real.
const easeOut = (t: number) => 1 - (1 - t) ** 3

export function SwipeLoop({
  row: selector,
  plain = false,
  children,
}: {
  /** O seletor da área do componente que rola. */
  row: string
  /** Sem o fundo e as margens da tela: a linha direto no fundo do box. */
  plain?: boolean
  children: ReactNode
}) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [touch, setTouch] = useState({ x: 0, y: 0, down: false })

  useEffect(() => {
    const root = ref.current
    const row = root?.querySelector<HTMLElement>(selector)
    if (reduced || !root || !row) return
    row.scrollLeft = 0
    let cancelled = false
    let frame = 0
    const timers: number[] = []

    const pause = (ms: number) =>
      new Promise<boolean>((resolve) => {
        timers.push(window.setTimeout(() => resolve(!cancelled), ms))
      })

    /** Chama `fn` a cada quadro com o progresso (0 a 1) em `ms`. */
    const tween = (ms: number, fn: (t: number) => void) =>
      new Promise<boolean>((resolve) => {
        const start = performance.now()
        const tick = (now: number) => {
          if (cancelled) return resolve(false)
          const t = Math.min((now - start) / ms, 1)
          fn(t)
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve(true)
        }
        frame = requestAnimationFrame(tick)
      })

    /** Um swipe: o dedo arrasta `DRAG` do percurso, a inércia faz o resto. */
    async function swipe(toEnd: boolean) {
      const origin = root!.getBoundingClientRect()
      const rect = row!.getBoundingClientRect()
      // O `Example` pode reduzir o box com `scale`: volta ao tamanho de
      // layout.
      const k = origin.width / root!.offsetWidth
      const max = row!.scrollWidth - row!.clientWidth
      const from = row!.scrollLeft
      const to = toEnd ? max : 0
      const distance = to - from
      // O dedo toca no meio da altura da linha, do lado de onde a linha vem.
      const y = (rect.top - origin.top + rect.height / 2) / k
      const x0 = toEnd ? 280 : 80
      const drag = distance * DRAG

      setTouch({ x: x0, y, down: true })
      if (!(await pause(250))) return false
      // O conteúdo acompanha o dedo.
      const dragged = await tween(700, (t) => {
        const d = drag * easeInOut(t)
        row!.scrollLeft = from + d
        setTouch({ x: x0 - d, y, down: true })
      })
      if (!dragged) return false
      // O dedo solta; a linha continua por inércia.
      setTouch((current) => ({ ...current, down: false }))
      return tween(600, (t) => {
        row!.scrollLeft = from + drag + (distance - drag) * easeOut(t)
      })
    }

    async function loop() {
      if (!(await pause(600))) return
      while (!cancelled) {
        if (!(await swipe(true))) return
        if (!(await pause(1300))) return
        if (!(await swipe(false))) return
        if (!(await pause(1300))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((t) => window.clearTimeout(t))
      row.scrollLeft = 0
    }
  }, [reduced, selector])

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-90 overflow-hidden",
        !plain && "bg-background-primary p-5"
      )}
    >
      {children}
      {!reduced && (
        <TouchPoint
          className="absolute transition-[opacity,scale] duration-200"
          style={{
            left: touch.x,
            top: touch.y,
            opacity: touch.down ? 1 : 0,
            // Ao tocar, o círculo encolhe até o ponto; ao soltar, cresce e
            // some.
            scale: touch.down ? "1" : "1.3",
          }}
        />
      )}
    </div>
  )
}
