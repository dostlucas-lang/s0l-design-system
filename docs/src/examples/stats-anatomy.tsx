import { Stats } from "@/components/ui/stats"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Sem board no Figma: segue a Anatomia do Data Item, com a Label, o Value e a
// Description apontados pela esquerda e o ícone de ajuda e o Trend pela
// direita. Conteúdo genérico de anatomia, no tamanho Large, para afastar os
// números.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=stats-label]") },
  { number: 2, kind: "end", target: by("[data-slot=stats-info]") },
  { number: 3, kind: "start", target: by("[data-slot=stats-value]") },
  { number: 4, kind: "end", target: by("[data-slot=stats-trend]") },
  { number: 5, kind: "start", target: by("[data-slot=stats-description]") },
]

export function StatsAnatomyExample() {
  return (
    <Example label="Anatomia do Stats: 1. Label, em cima; 2. Ícone de ajuda, o ícone de informação depois da label; 3. Value, o número em destaque abaixo da label; 4. Trend, a seta para cima e 100%, em verde, à direita do Value; 5. Description, o texto abaixo do Value">
      <AnatomyCallouts callouts={callouts} className="w-max px-12 py-1">
        <Stats
          size="lg"
          label="Label"
          info="Texto de ajuda"
          value="1.000"
          trend="positive"
          trendValue="100%"
          description="Description"
        />
      </AnatomyCallouts>
    </Example>
  )
}
