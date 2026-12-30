import { useEffect, useState } from "react"

import { GrabCursor } from "../layout/cursor"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { format, InputWithSlider } from "./slider-content"

// Atualização do valor: o fluxo do board (o Slider em 50.000, o arraste e o
// Slider em 75.000) vira uma animação com o Slider e o Input Text reais. O
// cursor é o Grab / Grabbing do DS (`GrabCursor`), centrado no handle.
//
// O ciclo: a mão aparece aberta sobre o handle, fecha, arrasta de 50.000 até
// 75.000, abre e some; depois de uma pausa, o gesto contrário volta aos
// 50.000. O ciclo termina onde começou.
// - `live` (Fazer): o valor do campo acompanha o arraste.
// - sem `live` (Não fazer): o campo só muda depois que a mão solta.
//
// Com movimento reduzido: parado no fim do arraste, com o campo já em 75.000
// (Fazer) ou ainda em 50.000 (Não fazer).

const START = 50_000
const END = 75_000
const MAX = 100_000
/** O passo do valor durante o arraste: 1,5px na track de 300px. */
const STEP = 500

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2

export function SliderDragDemo({ live = false }: { live?: boolean }) {
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(START)
  const [field, setField] = useState(START)
  const [hand, setHand] = useState({ on: false, down: false })

  useEffect(() => {
    if (reduced) return
    let cancelled = false
    let frame = 0
    const timers: number[] = []

    const tween = (from: number, to: number, ms: number) =>
      new Promise<void>((resolve) => {
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / ms, 1)
          const next =
            Math.round((from + (to - from) * easeInOut(t)) / STEP) * STEP
          setValue(next)
          if (live) setField(next)
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve()
        }
        frame = requestAnimationFrame(tick)
      })

    async function drag(from: number, to: number) {
      setHand({ on: true, down: false })
      await wait(400, timers)
      setHand({ on: true, down: true })
      await wait(250, timers)
      await tween(from, to, 1200)
      // A mão para no fim, ainda fechada: no Não fazer, dá para ver o campo
      // com o valor antigo.
      await wait(600, timers)
      setHand({ on: true, down: false })
      setField(to)
      await wait(400, timers)
      setHand({ on: false, down: false })
    }

    async function loop() {
      setValue(START)
      setField(START)
      await wait(1000, timers)
      while (!cancelled) {
        await drag(START, END)
        await wait(1400, timers)
        await drag(END, START)
        await wait(1400, timers)
      }
    }
    loop()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [reduced, live])

  const shown = reduced ? END : value
  const text = reduced ? (live ? END : START) : field

  return (
    <div className="relative">
      <InputWithSlider
        label="Orçamento (R$)"
        text={format(text)}
        value={shown}
        max={MAX}
      />
      {!reduced && (
        // A track: 10px de cada lado do Slider, com o meio a 38px da base
        // (12px do espaço, 22px da escala e metade dos 8px da track).
        <div className="absolute inset-x-2.5 bottom-9.5 h-0">
          <GrabCursor
            grabbing={hand.down}
            className="absolute transition-opacity duration-150"
            style={{
              left: `${(shown / MAX) * 100}%`,
              top: 0,
              opacity: hand.on ? 1 : 0,
            }}
          />
        </div>
      )}
    </div>
  )
}
