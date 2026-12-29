import { useEffect, useRef, useState } from "react"

import { ListItem } from "@/components/ui/list-item"
import { cn } from "@/lib/utils"

import { GrabCursor } from "../layout/cursor"
import { screenScale } from "../layout/fit"
import { usePrefersReducedMotion } from "../layout/motion"
import { ActionButton, ListPanel, people } from "./list-item-content"

// Reordenação, Fazer (node 2443:20437): o board mostra o cursor de arrastar
// parado sobre o Drag Handle; aqui o gesto é animado.
//
// O componente só desenha o Drag Handle, não arrasta: a animação faz o que o
// produto faria, com `translate` em volta dos List Items reais. O ciclo:
// 1. a mão aberta aparece sobre o Drag Handle de Bruno, fecha e o pega;
// 2. arrasta o item para baixo, e Carla sobe quando ele passa do meio dela;
// 3. solta, pega de novo e arrasta de volta: a lista termina como começou.
// O item arrastado leva fundo e sombra, para se separar dos outros. Com
// movimento reduzido: a lista parada, com a mão sobre o Drag Handle.

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2

/** O item que a mão arrasta (Bruno). */
const DRAGGED = 1

export function ReorderDemo() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [hand, setHand] = useState({ x: 0, y: 0, on: false, down: false })
  // `y`: quanto o item andou; `height`: a altura de um item.
  const [drag, setDrag] = useState({ y: 0, height: 0 })

  useEffect(() => {
    const root = ref.current
    const item = root?.querySelectorAll<HTMLElement>("[data-slot=list-item]")[
      DRAGGED
    ]
    const handle = item?.querySelector("[data-slot=list-item-drag-handle]")
    if (!root || !item || !handle) return
    let cancelled = false
    let frame = 0
    const timers: number[] = []

    const pause = (ms: number) =>
      new Promise<boolean>((resolve) => {
        timers.push(window.setTimeout(() => resolve(!cancelled), ms))
      })

    const height = item.offsetHeight
    const origin = root.getBoundingClientRect()
    const rect = handle.getBoundingClientRect()
    const k = screenScale(root)
    const x = (rect.left + rect.width / 2 - origin.left) / k
    const y = (rect.top + rect.height / 2 - origin.top) / k

    /** Pega o item, leva de `from` a `to` e solta. */
    async function move(from: number, to: number) {
      setHand((h) => ({ ...h, down: true }))
      if (!(await pause(300))) return false
      const moved = await new Promise<boolean>((resolve) => {
        const start = performance.now()
        const tick = (now: number) => {
          if (cancelled) return resolve(false)
          const t = Math.min((now - start) / 900, 1)
          const at = from + (to - from) * easeInOut(t)
          setDrag({ y: at, height })
          setHand((h) => ({ ...h, y: y + at }))
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve(true)
        }
        frame = requestAnimationFrame(tick)
      })
      if (!moved || !(await pause(250))) return false
      setHand((h) => ({ ...h, down: false }))
      return pause(1200)
    }

    async function loop() {
      if (!(await pause(500))) return
      setHand({ x, y, on: true, down: false })
      if (reduced || !(await pause(900))) return
      while (!cancelled) {
        if (!(await move(0, height))) return
        if (!(await move(height, 0))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((t) => window.clearTimeout(t))
      setDrag({ y: 0, height: 0 })
      setHand((h) => ({ ...h, y, down: false }))
    }
  }, [reduced])

  const swapped = drag.height > 0 && drag.y > drag.height / 2

  return (
    <div ref={ref} className="relative">
      <ListPanel>
        {people.slice(0, 3).map((person, index) => {
          const dragged = index === DRAGGED
          return (
            <div
              key={person.name}
              className={cn(
                "bg-background-surface",
                dragged && "relative z-10 transition-shadow duration-150",
                dragged && hand.down && "shadow-md",
                index === DRAGGED + 1 &&
                  "transition-[translate] duration-200 ease-in-out"
              )}
              style={{
                translate: dragged
                  ? `0 ${drag.y}px`
                  : index === DRAGGED + 1 && swapped
                    ? `0 ${-drag.height}px`
                    : undefined,
              }}
            >
              <ListItem
                type="divider"
                dragHandle
                label={person.name}
                description={person.email}
                actions={<ActionButton action="delete" />}
              />
            </div>
          )
        })}
      </ListPanel>
      <GrabCursor
        grabbing={hand.down}
        className="absolute top-0 left-0 z-20 transition-opacity duration-150"
        style={{
          translate: `${hand.x}px ${hand.y}px`,
          opacity: hand.on ? 1 : 0,
        }}
      />
    </div>
  )
}
