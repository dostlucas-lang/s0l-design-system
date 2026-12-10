import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import pointerDown from "../assets/pointer-down.svg"
import pointerUp from "../assets/pointer-up.svg"

import { screenScale } from "./fit"

// Diagrama de anatomia: o componente real com marcadores numerados (.Pointer
// Bottom e .Pointer Top no Figma) apontando para as suas partes.
//
// Os marcadores não têm posição fixa: cada um mede a parte do componente que
// indica (um elemento ou um texto) e se alinha a ela. Se o componente mudar
// no Design System (padding, tamanho do ícone, altura), os marcadores
// acompanham.
//
// As linhas são os SVGs do Figma, desenhados na horizontal e girados -90°,
// como lá. O roxo #9747FF é a cor de anotação do Figma, não um token do
// Design System.

/** Encontra, dentro do diagrama, a parte do componente que o marcador indica. */
export type AnatomyTarget = (root: HTMLElement) => Element | Text | null

export type AnatomyMarker = {
  number: number
  /**
   * "down": número em cima, o ponto toca a borda de cima da parte.
   * "up": número embaixo, o ponto toca a borda de baixo da parte.
   */
  direction: "down" | "up"
  target: AnatomyTarget
}

/** A parte é o primeiro elemento que casa com o seletor. */
export function bySelector(selector: string): AnatomyTarget {
  return (root) => root.querySelector(selector)
}

/** A parte é o primeiro texto visível dentro do elemento do seletor. */
export function byText(selector: string): AnatomyTarget {
  return (root) => {
    const container = root.querySelector(selector)
    if (!container) return null
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.textContent?.trim()) return node as Text
    }
    return null
  }
}

function rectOf(target: Element | Text) {
  if (target instanceof Element) return target.getBoundingClientRect()
  const range = document.createRange()
  range.selectNodeContents(target)
  return range.getBoundingClientRect()
}

type Point = { x: number; y: number }

/**
 * O componente com os marcadores. `markers` precisa ser estável (declarado
 * fora do componente): as posições são medidas de novo só quando o tamanho de
 * algo no diagrama muda.
 */
export function AnatomyDiagram({
  markers,
  children,
  className,
}: {
  markers: AnatomyMarker[]
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [points, setPoints] = useState<(Point | null)[]>([])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    const measure = () => {
      const origin = root.getBoundingClientRect()
      // O Example pode estar reduzindo o diagrama.
      const k = screenScale(root)
      setPoints(
        markers.map(({ target, direction }) => {
          const part = target(root)
          if (!part) return null
          const rect = rectOf(part)
          return {
            x: (rect.left + rect.width / 2 - origin.left) / k,
            y:
              ((direction === "down" ? rect.top : rect.bottom) - origin.top) /
              k,
          }
        })
      )
    }

    measure()
    // Mede de novo quando qualquer parte muda de tamanho e quando as fontes
    // terminam de carregar (a largura da label muda com a fonte).
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    root.querySelectorAll("*").forEach((el) => observer.observe(el))
    let active = true
    document.fonts?.ready.then(() => active && measure())
    return () => {
      active = false
      observer.disconnect()
    }
  }, [markers])

  return (
    // 47px acima e abaixo do componente: o espaço dos marcadores no Figma.
    <div ref={ref} className={cn("relative py-[47px]", className)}>
      {children}
      {markers.map((marker, i) => {
        const point = points[i]
        return point ? (
          <AnatomyPointer
            key={i}
            number={marker.number}
            direction={marker.direction}
            point={point}
          />
        ) : null
      })}
    </div>
  )
}

const lines = {
  // 33.67 × 5.33, ponto à esquerda → depois de girar, o ponto fica embaixo.
  down: { src: pointerDown, length: 33.6667 },
  // 19.67 × 5.33, ponto à direita → depois de girar, o ponto fica em cima.
  up: { src: pointerUp, length: 19.6667 },
} as const

const THICKNESS = 5.33333
/** Raio do ponto na ponta da linha. */
const DOT_RADIUS = THICKNESS / 2

function AnatomyPointer({
  number,
  direction,
  point,
}: {
  number: number
  direction: "down" | "up"
  /** Onde fica o centro do ponto, relativo ao diagrama. */
  point: Point
}) {
  const { src, length } = lines[direction]
  const label = (
    <span className="text-body-medium leading-[1.5] text-[#9747ff]">
      {number}
    </span>
  )
  return (
    <div
      className={cn(
        "pointer-events-none absolute flex -translate-x-1/2 flex-col items-center gap-1",
        // "down" cresce para cima a partir do ponto; "up", para baixo.
        direction === "down" && "-translate-y-full"
      )}
      style={{
        left: point.x,
        top: direction === "down" ? point.y + DOT_RADIUS : point.y - DOT_RADIUS,
      }}
    >
      {direction === "down" && label}
      <div className="relative" style={{ width: THICKNESS, height: length }}>
        <img
          src={src}
          alt=""
          width={length}
          height={THICKNESS}
          className="absolute top-1/2 left-1/2 block max-w-none -translate-1/2 -rotate-90"
          style={{ width: length, height: THICKNESS }}
        />
      </div>
      {direction === "up" && label}
    </div>
  )
}
