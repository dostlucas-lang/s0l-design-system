import { useEffect, useRef, useState } from "react"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { cashFlow, Line, pointAt, semester } from "./chart-line-content"

// Figma: Documentações DS APP (Rascunho), Anatomia do Chart Line (node
// 2480:15517). Como no board: o 1 e o 2 contornam o X Axis e o Y Axis, o 3
// aponta o fim da linha de Saídas, o 4 o Node de Entradas em fevereiro, o 5
// o Tooltip e o 6 contorna a Legend. O board escreve "Axis X" e "Axis Y";
// aqui são X Axis e Y Axis, os nomes do componente.
//
// O Node e o Tooltip só aparecem com o ponteiro: o Node de fevereiro é ligado
// por um evento de ponteiro no próprio gráfico (`pointAt`). Os números 4 e 5
// ficam acima do gráfico (`above`), para não cobrir as linhas (pedido da
// pessoa). O fim da linha não é um elemento: um marcador sem tamanho é posto
// no último ponto do traço de Saídas, lido no próprio SVG. A área do 1 vai
// de ponta a ponta do componente (pedido da pessoa), na altura dos meses:
// outro marcador, com a largura do gráfico e a altura dos rótulos.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-start",
    target: by("[data-anatomy=x-axis]"),
  },
  {
    number: 2,
    kind: "area-start",
    target: by("[data-slot=chart-line-y-axis]"),
  },
  { number: 3, kind: "end", target: by("[data-anatomy=line-end]") },
  {
    number: 4,
    kind: "top",
    above: by("[data-slot=chart-line]"),
    // A primeira linha é desenhada por último: o último indicador é o de
    // Entradas.
    target: (root) =>
      [...root.querySelectorAll("[data-slot=chart-line-indicator]")].at(-1) ??
      null,
  },
  {
    number: 5,
    kind: "top",
    above: by("[data-slot=chart-line]"),
    target: by("[data-slot=chart-line-overlay]"),
  },
  { number: 6, kind: "area-start", target: by("[data-slot=chart-legend]") },
]

/** Fevereiro, o Node ativo do board. */
const NODE = 1

function AnatomyLine() {
  const ref = useRef<HTMLDivElement>(null)
  const [end, setEnd] = useState<{ left: number; top: number } | null>(null)
  const [axis, setAxis] = useState<{ top: number; height: number } | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const plot = root.querySelector<HTMLElement>("[data-slot=chart-line-plot]")
    // As linhas saem na ordem inversa: o primeiro traço é o de Saídas.
    const path = root.querySelector<SVGPathElement>(
      "[data-slot=chart-line-item]"
    )
    if (!plot || !path) return
    const { y } = path.getPointAtLength(path.getTotalLength())
    // Os rótulos dos meses: a mesma altura e posição em todos.
    const label = root.querySelector<HTMLElement>(
      "[data-slot=chart-line-x-axis] p"
    )
    if (label) {
      setAxis({
        top: plot.offsetTop + label.parentElement!.offsetTop + label.offsetTop,
        height: label.offsetHeight,
      })
    }
    setEnd({
      left: plot.offsetLeft + plot.offsetWidth,
      top: plot.offsetTop + y,
    })
    const timer = window.setTimeout(
      () => pointAt(root, NODE, semester.length),
      0
    )
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div ref={ref} className="relative">
      <Line lines={cashFlow} xLabels={semester} />
      {axis && (
        <span
          data-anatomy="x-axis"
          aria-hidden="true"
          className="absolute inset-x-0"
          style={axis}
        />
      )}
      {end && (
        <span
          data-anatomy="line-end"
          aria-hidden="true"
          className="absolute size-0"
          style={end}
        />
      )}
    </div>
  )
}

export function ChartLineAnatomyExample() {
  return (
    <Example label="Anatomia do Chart Line, com as linhas de Entradas e Saídas de janeiro a junho e fevereiro selecionado: 1. X Axis, os meses abaixo do gráfico; 2. Y Axis, a escala de valores à esquerda; 3. Lines, as linhas de cada série; 4. Node, o ponto destacado de Entradas em fevereiro; 5. Tooltip, o quadro com os valores de fevereiro, R$ 30.000,00 e R$ 25.000,00; 6. Legend, as séries com cor e total, abaixo do gráfico">
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pr-10 pl-12">
        <AnatomyLine />
      </AnatomyCallouts>
    </Example>
  )
}
