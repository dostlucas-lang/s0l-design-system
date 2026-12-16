import { useEffect, useRef, useState } from "react"

import { IconFileFormat } from "@/components/ui/input-file"

import { Cursor, GrabCursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion } from "../layout/motion"
import { Upload } from "./input-file-content"

// Área de upload, Fazer: as duas formas de escolher arquivos do board (o
// clique na área e o arraste de um arquivo até ela, com um "ou" entre os
// dois) viram uma animação com a Upload Area real.
//
// O ciclo:
// 1. a mão aparece sobre a área (Hover) e clica no meio dela, longe do
//    ícone: a área inteira é clicável;
// 2. a mão some, e um arquivo PDF aparece abaixo da área, com a mão aberta
//    (Grab) sobre ele; a mão fecha (Grabbing) e pega o arquivo;
// 3. a mão arrasta o arquivo até a área, que muda para Drag (o mesmo visual
//    do Hover) quando ele entra, e abre de novo para soltar: o arquivo some.
// O ciclo termina vazio, como começou. O arraste de arquivos é de desktop
// (vem do sistema operacional): o cursor do arraste é o Grab / Grabbing do
// DS (`GrabCursor`), e não o ponto de toque dos gestos de celular. Com
// movimento reduzido: a área parada, em Default.

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2

/** O espaço abaixo da área, de onde o arquivo sai. */
const BELOW = 112

/**
 * Onde o arquivo fica em relação à mão: logo abaixo e à direita, como a
 * imagem de arraste do sistema, para a mão segurar a borda de cima sem
 * cobrir o desenho.
 */
const GRIP = { x: 8, y: 18 }

export function UploadDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [hand, setHand] = useState({
    x: 0,
    y: 0,
    on: false,
    down: false,
    grab: false,
  })
  const [file, setFile] = useState({ x: 0, y: 0, on: false })

  useEffect(() => {
    const root = ref.current
    const found = root?.querySelector<HTMLElement>(
      "[data-slot=input-file-area]"
    )
    if (reduced || !root || !found) return
    const area: HTMLElement = found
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
    const toggle = (name: string, on: boolean) =>
      on ? area.setAttribute(name, "") : area.removeAttribute(name)

    // O meio da área, à direita do ícone (as medidas de layout, sem a
    // redução do `Example`).
    const x = area.offsetWidth / 2 + 24
    const y = area.offsetHeight / 2

    async function cycle() {
      // 1. O clique.
      setHand({ x, y, on: true, down: false, grab: false })
      toggle("data-force-hover", true)
      if (!(await pause(700))) return false
      setHand((h) => ({ ...h, down: true }))
      if (!(await pause(160))) return false
      setHand((h) => ({ ...h, down: false }))
      if (!(await pause(900))) return false
      setHand((h) => ({ ...h, on: false }))
      toggle("data-force-hover", false)
      if (!(await pause(700))) return false

      // 2 e 3. O arraste do arquivo, de baixo para dentro da área: o arquivo
      // termina no meio dela, e a área fica em Drag quando o meio dele entra.
      const startY = area.offsetHeight + BELOW / 2
      setFile({ x, y: startY, on: true })
      setHand({ x, y: startY, on: true, down: false, grab: true })
      if (!(await pause(500))) return false
      // A mão fecha sobre o arquivo: pegou.
      setHand((h) => ({ ...h, down: true }))
      if (!(await pause(300))) return false
      const moved = await tween(1000, (t) => {
        const yy = startY + (y - GRIP.y - startY) * easeInOut(t)
        setFile({ x, y: yy, on: true })
        setHand((h) => ({ ...h, y: yy }))
        toggle("data-dragging", yy + GRIP.y < area.offsetHeight)
      })
      if (!moved) return false
      if (!(await pause(400))) return false
      // Solta: a mão abre, o arquivo é entregue, e a área volta ao Default.
      setHand((h) => ({ ...h, down: false }))
      setFile((f) => ({ ...f, on: false }))
      toggle("data-dragging", false)
      if (!(await pause(500))) return false
      setHand((h) => ({ ...h, on: false }))
      return pause(1300)
    }

    async function loop() {
      if (!(await pause(800))) return
      while (!cancelled) if (!(await cycle())) return
    }
    loop()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((t) => window.clearTimeout(t))
      toggle("data-force-hover", false)
      toggle("data-dragging", false)
    }
  }, [reduced])

  return (
    <div ref={ref} className="relative" style={{ paddingBottom: BELOW }}>
      <Upload />
      {!reduced && (
        <>
          <IconFileFormat
            format="PDF"
            className="absolute -translate-1/2 transition-opacity duration-200"
            style={{
              left: file.x + GRIP.x,
              top: file.y + GRIP.y,
              opacity: file.on ? 1 : 0,
            }}
          />
          {hand.grab ? (
            <GrabCursor
              grabbing={hand.down}
              className="absolute top-0 left-0 transition-opacity duration-150"
              style={{
                translate: `${hand.x}px ${hand.y}px`,
                opacity: hand.on ? 1 : 0,
              }}
            />
          ) : (
            <Cursor
              className="absolute top-0 left-0 transition-[opacity,scale] duration-150"
              style={{
                translate: `${hand.x}px ${hand.y}px`,
                opacity: hand.on ? 1 : 0,
                scale: hand.down ? "0.85" : "1",
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
