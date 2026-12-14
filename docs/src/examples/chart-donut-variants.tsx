import type { ReactNode } from "react"

import { ChartDonut } from "@/components/ui/chart-donut"

import { AnnotationNumber, Example } from "../layout/doc"
import { budget } from "./chart-bar-content"

// Tamanhos (prop `size`) e Posição da legenda (prop `legend`) do Chart Donut,
// tópicos que não estão no board (texto escrito e aprovado). O número de
// cada variante fica em cima dela, na ordem da lista do texto.

/** Variantes empilhadas, com o número de cada uma em cima. */
function Numbered({ children }: { children: ReactNode[] }) {
  return (
    <div className="flex flex-col gap-10">
      {children.map((child, index) => (
        <div key={index} className="flex flex-col items-start gap-4">
          <AnnotationNumber number={index + 1} className="w-auto" />
          {child}
        </div>
      ))}
    </div>
  )
}

export function ChartDonutSizesExample() {
  return (
    <Example label="Tamanhos do Chart Donut com o orçamento por área: 1. Large, anel de 240px com a Legend embaixo; 2. Medium, anel de 134px com a Legend embaixo; 3. X-Small, só um anel pequeno com a participação do primeiro item, 46,8%">
      <Numbered>
        <div className="w-80">
          <ChartDonut
            items={budget}
            size="large"
            label="Total"
            valueType="currency"
          />
        </div>
        <div className="w-80">
          <ChartDonut
            items={budget}
            size="medium"
            label="Total"
            valueType="currency"
          />
        </div>
        {/* O X-Small só considera o primeiro item: sem `total`, ele seria 100%. */}
        <ChartDonut
          items={budget}
          total={385000}
          size="x-small"
          valueType="currency"
        />
      </Numbered>
    </Example>
  )
}

// O Right só fica ao lado com 512px ou mais de largura: com menos, a Legend
// passa para baixo. O box reduz esse cenário na proporção.
export function ChartDonutLegendExample() {
  return (
    <Example label="Posição da legenda: 1. Bottom, a Legend em lista abaixo do anel; 2. Right, a Legend à direita do anel, com as categorias lado a lado">
      <Numbered>
        <div className="w-80">
          <ChartDonut
            items={budget}
            label="Total"
            legend="bottom"
            valueType="currency"
          />
        </div>
        <div className="w-[512px]">
          <ChartDonut
            items={budget}
            label="Total"
            legend="right"
            valueType="currency"
          />
        </div>
      </Numbered>
    </Example>
  )
}
