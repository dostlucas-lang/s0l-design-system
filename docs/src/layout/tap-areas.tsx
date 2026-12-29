import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import { Cursor, GrabCursor } from "./cursor"
import { screenScale } from "./fit"

// Áreas de interação marcadas sobre o componente real (as .Tap Area do
// Figma): um retângulo roxo #9747FF a 30% (cor de anotação, não é token) em
// cima de cada parte clicável, com os mesmos cantos dela, e a mão do cursor
// tocando a parte. As partes são medidas, então as marcas acompanham o
// layout e a redução do `Example`.

export type TapArea = {
  /** Seletor da parte clicável, dentro do `TapAreas`. */
  selector: string
  /**
   * Onde a ponta do dedo toca, em fração da largura e da altura da parte
   * (0 a 1). Sem `cursor`, a área fica sem a mão.
   */
  cursor?: { x: number; y: number }
  /**
   * A área é o `::before` da parte, que passa dela (o Checkbox e o Radio
   * Button têm 8px a mais em cima e embaixo). Medida no próprio componente.
   */
  before?: boolean
  /** A mão de arrastar no desktop (Grab), no lugar da mão de clique. */
  grab?: boolean
}

type Measured = {
  left: number
  top: number
  width: number
  height: number
  radius: string
}

export function TapAreas({
  areas,
  children,
  className,
}: {
  /** Precisa ser estável (declarado fora do componente). */
  areas: TapArea[]
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [rects, setRects] = useState<(Measured | null)[]>([])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const measure = () => {
      const origin = root.getBoundingClientRect()
      const k = screenScale(root)
      setRects(
        areas.map(({ selector, before }) => {
          const part = root.querySelector(selector)
          if (!part) return null
          const rect = part.getBoundingClientRect()
          const inset = before ? getComputedStyle(part, "::before") : null
          const side = (name: "top" | "right" | "bottom" | "left") =>
            inset ? parseFloat(inset[name]) || 0 : 0
          return {
            left: (rect.left - origin.left) / k + side("left"),
            top: (rect.top - origin.top) / k + side("top"),
            width: rect.width / k - side("left") - side("right"),
            height: rect.height / k - side("top") - side("bottom"),
            radius: getComputedStyle(part).borderRadius,
          }
        })
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    let active = true
    document.fonts?.ready.then(() => active && measure())
    return () => {
      active = false
      observer.disconnect()
    }
  }, [areas])

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
      {areas.map(({ cursor, grab }, i) => {
        const rect = rects[i]
        if (!rect) return null
        return (
          <div key={i}>
            <span
              className="pointer-events-none absolute bg-[#9747ff]/30"
              style={{
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
                borderRadius: rect.radius,
              }}
            />
            {cursor && grab && (
              <GrabCursor
                className="absolute"
                style={{
                  left: rect.left + rect.width * cursor.x,
                  top: rect.top + rect.height * cursor.y,
                }}
              />
            )}
            {cursor && !grab && (
              // A ponta do dedo fica em (1, 1) da posição do Cursor.
              <Cursor
                className="absolute"
                style={{
                  left: rect.left + rect.width * cursor.x - 1,
                  top: rect.top + rect.height * cursor.y - 1,
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
