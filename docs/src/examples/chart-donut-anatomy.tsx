import { ChartDonut } from "@/components/ui/chart-donut"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { budget } from "./chart-bar-content"

// Figma: Documentações DS APP (Rascunho), Anatomia do Chart Donut (node
// 2467:5573). Como no board, o 1 aponta a borda esquerda do anel, o 2 e o 3
// o centro e o 4 o primeiro ponto da Legend. Chart Donut Medium (pedido da
// pessoa; o board usa o Large) e o orçamento por área no lugar dos
// investimentos do board.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const center = "[data-slot=chart-donut-center]"

const callouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=chart-donut-chart]") },
  { number: 2, kind: "end", target: by(`${center} > p:first-child`) },
  { number: 3, kind: "end", target: by(`${center} > p:last-child`) },
  {
    number: 4,
    kind: "start",
    target: by("[data-slot=chart-legend] > li:first-child > span > span"),
  },
]

export function ChartDonutAnatomyExample() {
  return (
    <Example label="Anatomia do Chart Donut: 1. Chart, o anel colorido; 2. Label, a palavra Total no centro; 3. Value, o valor total abaixo dela; 4. Legend, a lista das categorias com cor e valor, abaixo do anel">
      <AnatomyCallouts callouts={callouts} className="w-max px-10">
        <div className="w-80">
          <ChartDonut
            items={budget}
            size="medium"
            label="Total"
            valueType="currency"
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
