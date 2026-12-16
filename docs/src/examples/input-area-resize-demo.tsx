import { useEffect, useRef, useState } from "react"

import { GrabCursor } from "../layout/cursor"
import { usePrefersReducedMotion } from "../layout/motion"
import { Field, LONG_VALUE } from "./input-area-content"

// Transbordo de Value, Fazer: o fluxo do board (o campo no limite de 152px
// com a barra de rolagem, o cursor "Drag" no Resize Handle e o campo aberto
// com o texto inteiro) vira uma animação com o Input Area real. O gesto é
// de arrastar no desktop, então o cursor é o Grab / Grabbing do DS
// (`GrabCursor`), centrado no Resize Handle.
//
// O ciclo:
// 1. o campo no limite de 152px, com a barra de rolagem;
// 2. a mão aparece aberta (Grab) sobre o Resize Handle, fecha (Grabbing)
//    e arrasta para baixo; o campo acompanha até mostrar o texto inteiro;
//    a mão abre e some;
// 3. pausa, e o gesto contrário volta o campo aos 152px.
// O ciclo termina onde começou. A altura do box é a do campo aberto, fixa
// durante o ciclo. Com movimento reduzido: o campo parado no limite.
//
// O `<textarea>` do exemplo é `inert`, então o arraste não passa pelo
// componente: a animação muda a altura dele direto (`style.height`), como o
// navegador faz no arraste, sem o limite de 152px (`maxHeight: none`), que o
// componente também tira quando a pessoa arrasta.

/** A altura do `<textarea>` no limite: 152px menos a borda do campo. */
const LIMIT = 150

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2

export function ResizeDemo() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [touch, setTouch] = useState({
    x: 0,
    y: 0,
    on: false,
    down: false,
  })
  const [boxHeight, setBoxHeight] = useState<number>()

  useEffect(() => {
    const root = ref.current
    const area = root?.querySelector<HTMLTextAreaElement>("textarea")
    if (reduced || !root || !area) return
    area.style.height = `${LIMIT}px`
    area.scrollTop = 0
    // A altura do texto inteiro (sem a barra) e a do box com o campo aberto.
    const full = area.scrollHeight
    setBoxHeight(root.offsetHeight - LIMIT + full)

    let cancelled = false
    let frame = 0
    const timers: number[] = []

    const pause = (ms: number) =>
      new Promise<boolean>((resolve) => {
        timers.push(window.setTimeout(() => resolve(!cancelled), ms))
      })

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

    /** O Resize Handle: o canto de baixo à direita do campo. */
    const handle = () => {
      const field = area.parentElement!
      // O `Example` pode reduzir o box com `scale`: volta ao tamanho de
      // layout.
      const k = root.getBoundingClientRect().width / root.offsetWidth
      const a = root.getBoundingClientRect()
      const b = field.getBoundingClientRect()
      return { x: (b.right - a.left) / k - 8, y: (b.bottom - a.top) / k - 8 }
    }

    async function drag(from: number, to: number) {
      const start = handle()
      setTouch({ ...start, on: true, down: false })
      if (!(await pause(400))) return false
      // A mão fecha: pegou o Resize Handle.
      setTouch((current) => ({ ...current, down: true }))
      if (!(await pause(250))) return false
      const dragged = await tween(900, (t) => {
        const d = (to - from) * easeInOut(t)
        area!.style.height = `${from + d}px`
        setTouch({ x: start.x, y: start.y + d, on: true, down: true })
      })
      if (!dragged) return false
      // Solta: a mão abre e some.
      setTouch((current) => ({ ...current, down: false }))
      if (!(await pause(400))) return false
      setTouch((current) => ({ ...current, on: false }))
      return true
    }

    async function loop() {
      if (!(await pause(1200))) return
      while (!cancelled) {
        if (!(await drag(LIMIT, full))) return
        if (!(await pause(1600))) return
        if (!(await drag(full, LIMIT))) return
        if (!(await pause(1600))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((t) => window.clearTimeout(t))
      area.style.height = `${LIMIT}px`
    }
  }, [reduced])

  return (
    <div ref={ref} className="relative" style={{ height: boxHeight }}>
      <Field
        defaultValue={LONG_VALUE}
        style={reduced ? undefined : { maxHeight: "none" }}
      />
      {!reduced && (
        <GrabCursor
          grabbing={touch.down}
          className="absolute transition-opacity duration-150"
          style={{ left: touch.x, top: touch.y, opacity: touch.on ? 1 : 0 }}
        />
      )}
    </div>
  )
}
