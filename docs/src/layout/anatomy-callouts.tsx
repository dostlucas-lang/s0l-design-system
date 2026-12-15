import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import { screenScale } from "./fit"
import type { AnatomyTarget } from "./anatomy-pointer"

// Anotações de anatomia com linhas de comprimento variável (.Pointer Bottom,
// .Pointer Left, .Pointer Right, .Pointer Area Bottom e .Pointer Area Left no
// Figma). Como o AnatomyDiagram, cada marcador mede a parte real do
// componente que indica; aqui, além disso, os números se alinham entre si:
//
// - "top": número numa linha comum acima do componente; a linha desce até a
//   borda de cima da parte e termina num ponto.
// - "bottom": o contrário de "top": número numa linha comum abaixo do
//   componente; a linha sobe até a borda de baixo da parte (.Pointer Top).
// - "end": ponto na borda direita da parte, na altura do meio; a linha vai
//   até uma coluna comum de números à direita.
// - "start": número à esquerda; a linha vai até o ponto na borda esquerda.
// - "area-top" / "area-end" / "area-start": um contorno em volta da parte
//   (uma área, como o Header) e uma linha sem ponto saindo de cima, da
//   direita ou da esquerda do contorno. Os números de "area-start" ficam
//   numa coluna comum à esquerda.
//
// As linhas têm 1px e o ponto 5,33px, como os vetores do Figma. O roxo
// #9747FF é a cor de anotação do Figma, não um token do Design System.

export type Callout = {
  number: number
  kind:
    "top" | "bottom" | "end" | "start" | "area-top" | "area-end" | "area-start"
  target: AnatomyTarget
  /**
   * Comprimento da linha. Em "top", "bottom" e "end" é o mínimo: o marcador mais perto
   * da linha/coluna de números usa esse valor e os outros se esticam até ela.
   * Padrão: 24px (36px em "area-top").
   */
  length?: number
  /**
   * Em "top": a linha de números fica acima desta parte (o componente
   * inteiro), a `length` dela, para o número não cair sobre o componente
   * quando a parte apontada está no meio dele (o Node do Chart Line).
   */
  above?: AnatomyTarget
}

const COLOR = "#9747ff"
const DOT = 16 / 3 // 5,33px
const NUMBER_HEIGHT = 24 // Body/Medium, altura de linha 1,5
const GAP_V = 4 // entre o número e a linha, na vertical
const GAP_H = 8 // entre a linha e o número, na horizontal

type Rect = { left: number; top: number; right: number; bottom: number }

/** A caixa da parte, relativa a `origin`, já sem a escala da tela (`k`). */
function rectOf(target: Element | Text, origin: DOMRect, k: number): Rect {
  let rect: DOMRect
  if (target instanceof Element) rect = target.getBoundingClientRect()
  else {
    const range = document.createRange()
    range.selectNodeContents(target)
    rect = range.getBoundingClientRect()
  }
  return {
    left: (rect.left - origin.left) / k,
    top: (rect.top - origin.top) / k,
    right: (rect.right - origin.left) / k,
    bottom: (rect.bottom - origin.top) / k,
  }
}

const defaultLength = (kind: Callout["kind"]) => (kind === "area-top" ? 36 : 24)

/**
 * O componente (posicionado por quem usa, dentro de uma caixa de tamanho
 * fixo em `className`) com os marcadores por cima. `callouts` precisa ser
 * estável (declarado fora do componente).
 */
export function AnatomyCallouts({
  callouts,
  children,
  className,
  startColumn = false,
}: {
  callouts: Callout[]
  children: ReactNode
  className?: string
  /**
   * Os números de "start" na mesma coluna dos de "area-start" (a Anatomia
   * do Date Picker, com partes em profundidades diferentes do painel): a
   * linha de cada um se estica até a coluna. Sem isto, cada "start" tem a
   * própria `length`.
   */
  startColumn?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [rects, setRects] = useState<(Rect | null)[]>([])
  const [aboves, setAboves] = useState<(Rect | null)[]>([])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const measure = () => {
      const origin = root.getBoundingClientRect()
      // O Example pode estar reduzindo o diagrama.
      const k = screenScale(root)
      setRects(
        callouts.map(({ target }) => {
          const part = target(root)
          return part ? rectOf(part, origin, k) : null
        })
      )
      setAboves(
        callouts.map(({ above }) => {
          const part = above?.(root)
          return part ? rectOf(part, origin, k) : null
        })
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    root.querySelectorAll("*").forEach((el) => observer.observe(el))
    // Partes que aparecem depois (o Node e o Tooltip do Chart Line, ligados
    // após a montagem) também são medidas.
    const mutations = new MutationObserver(measure)
    mutations.observe(root, { childList: true, subtree: true })
    let active = true
    document.fonts?.ready.then(() => active && measure())
    return () => {
      active = false
      observer.disconnect()
      mutations.disconnect()
    }
  }, [callouts])

  // Onde começam as linhas de "top" (logo abaixo dos números) e onde
  // terminam as de "end" (logo antes dos números): o marcador mais perto
  // define, os outros se esticam.
  const measured = callouts.map((c, i) => ({ ...c, rect: rects[i] }))
  const tops = measured.filter((c) => c.kind === "top" || c.kind === "area-top")
  const lineTop = Math.min(
    ...tops.map((c) =>
      c.rect
        ? c.rect.top - (c.length ?? defaultLength(c.kind))
        : Number.POSITIVE_INFINITY
    ),
    ...measured.map((c, i) =>
      (c.kind === "top" || c.kind === "area-top") && aboves[i]
        ? aboves[i].top - (c.length ?? defaultLength(c.kind))
        : Number.POSITIVE_INFINITY
    )
  )
  const bottoms = measured.filter((c) => c.kind === "bottom")
  const lineBottom = Math.max(
    ...bottoms.map((c) =>
      c.rect
        ? c.rect.bottom + (c.length ?? defaultLength(c.kind))
        : Number.NEGATIVE_INFINITY
    )
  )

  const ends = measured.filter((c) => c.kind === "end" || c.kind === "area-end")
  const lineEnd = Math.max(
    ...ends.map((c) =>
      c.rect
        ? c.rect.right + (c.length ?? defaultLength(c.kind))
        : Number.NEGATIVE_INFINITY
    )
  )

  const starts = measured.filter(
    (c) => c.kind === "area-start" || (startColumn && c.kind === "start")
  )
  const lineStart = Math.min(
    ...starts.map((c) =>
      c.rect
        ? c.rect.left - (c.length ?? defaultLength(c.kind))
        : Number.POSITIVE_INFINITY
    )
  )

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {measured.map(({ number, kind, rect, length }, i) => {
          if (!rect) return null
          const midY = (rect.top + rect.bottom) / 2
          const midX = (rect.left + rect.right) / 2
          const area =
            kind === "area-top" || kind === "area-end" || kind === "area-start"
          return (
            // A posição, não o número: um número pode se repetir (o 1 do
            // Container do Badge aponta para os dois tipos).
            <span key={i}>
              {area && (
                <span
                  className="absolute border border-solid"
                  style={{
                    borderColor: COLOR,
                    left: rect.left,
                    top: rect.top,
                    width: rect.right - rect.left,
                    height: rect.bottom - rect.top,
                  }}
                />
              )}

              {(kind === "top" || kind === "area-top") && (
                <>
                  <Line
                    x={midX}
                    y={lineTop}
                    length={rect.top - lineTop - (area ? 0 : DOT)}
                    vertical
                  />
                  {!area && <Dot x={midX} y={rect.top - DOT / 2} />}
                  <CalloutNumber
                    value={number}
                    x={midX}
                    y={lineTop - GAP_V - NUMBER_HEIGHT / 2}
                    align="center"
                  />
                </>
              )}

              {kind === "bottom" && (
                <>
                  <Dot x={midX} y={rect.bottom + DOT / 2} />
                  <Line
                    x={midX}
                    y={rect.bottom + DOT}
                    length={lineBottom - rect.bottom - DOT}
                    vertical
                  />
                  <CalloutNumber
                    value={number}
                    x={midX}
                    y={lineBottom + GAP_V + NUMBER_HEIGHT / 2}
                    align="center"
                  />
                </>
              )}

              {(kind === "end" || kind === "area-end") && (
                <>
                  {!area && <Dot x={rect.right + DOT / 2} y={midY} />}
                  <Line
                    x={rect.right + (area ? 0 : DOT)}
                    y={midY}
                    length={lineEnd - rect.right - (area ? 0 : DOT)}
                  />
                  <CalloutNumber
                    value={number}
                    x={lineEnd + GAP_H}
                    y={midY}
                    align="start"
                  />
                </>
              )}

              {kind === "area-start" && (
                <>
                  <Line x={lineStart} y={midY} length={rect.left - lineStart} />
                  <CalloutNumber
                    value={number}
                    x={lineStart - GAP_H}
                    y={midY}
                    align="end"
                  />
                </>
              )}

              {kind === "start" && startColumn && (
                <>
                  <Dot x={rect.left - DOT / 2} y={midY} />
                  <Line
                    x={lineStart}
                    y={midY}
                    length={rect.left - DOT - lineStart}
                  />
                  <CalloutNumber
                    value={number}
                    x={lineStart - GAP_H}
                    y={midY}
                    align="end"
                  />
                </>
              )}

              {kind === "start" && !startColumn && (
                <>
                  <Dot x={rect.left - DOT / 2} y={midY} />
                  <Line
                    x={rect.left - (length ?? 24)}
                    y={midY}
                    length={(length ?? 24) - DOT}
                  />
                  <CalloutNumber
                    value={number}
                    x={rect.left - (length ?? 24) - GAP_H}
                    y={midY}
                    align="end"
                  />
                </>
              )}
            </span>
          )
        })}
      </div>
    </div>
  )
}

/** Linha de 1px a partir de (x, y), para a direita ou (`vertical`) para baixo. */
function Line({
  x,
  y,
  length,
  vertical = false,
}: {
  x: number
  y: number
  length: number
  vertical?: boolean
}) {
  return (
    <span
      className="absolute"
      style={{
        background: COLOR,
        ...(vertical
          ? { left: x - 0.5, top: y, width: 1, height: Math.max(length, 0) }
          : { left: x, top: y - 0.5, width: Math.max(length, 0), height: 1 }),
      }}
    />
  )
}

/** O ponto na ponta da linha, centrado em (x, y). */
function Dot({ x, y }: { x: number; y: number }) {
  return (
    <span
      className="absolute rounded-full"
      style={{
        background: COLOR,
        left: x - DOT / 2,
        top: y - DOT / 2,
        width: DOT,
        height: DOT,
      }}
    />
  )
}

/**
 * O número, centrado na vertical em y. `align` diz qual ponto dele fica em
 * x: o meio, o começo (à direita da linha) ou o fim (à esquerda da linha).
 */
function CalloutNumber({
  value,
  x,
  y,
  align,
}: {
  value: number
  x: number
  y: number
  align: "center" | "start" | "end"
}) {
  const translateX = { center: "-50%", start: "0", end: "-100%" }[align]
  return (
    <span
      className="absolute text-body-medium leading-[1.5] whitespace-nowrap"
      style={{
        color: COLOR,
        left: x,
        top: y,
        transform: `translate(${translateX}, -50%)`,
      }}
    >
      {value}
    </span>
  )
}
