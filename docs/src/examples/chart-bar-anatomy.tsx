import { ChartBar, type ChartBarItem } from "@/components/ui/chart-bar"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Chart Bar (node
// 2464:3270). O board tem seis números na imagem e quatro termos no texto:
// Color (2) e Label (3) entraram com texto escrito e aprovado. Conteúdo
// genérico no lugar de Pix, Boletos e Cartões, com os valores do board.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const firstItem = "[data-slot=chart-bar] > [data-slot=chart-legend] > li"

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-start",
    target: by("[data-slot=chart-bar] > [data-slot=chart-legend]"),
  },
  { number: 2, kind: "top", target: by(`${firstItem} > span > span`) },
  { number: 3, kind: "top", target: by(`${firstItem} > p > span`) },
  { number: 4, kind: "end", target: by(`${firstItem} > p > span:last-child`) },
  { number: 5, kind: "end", target: by("[data-slot=chart-bar-bars]") },
  { number: 6, kind: "area-start", target: by("[data-slot=chart-bar-total]") },
]

const items: ChartBarItem[] = [
  { label: "Categoria 1", value: 2450000 },
  { label: "Categoria 2", value: 1820000 },
  { label: "Categoria 3", value: 980000 },
]

export function ChartBarAnatomyExample() {
  return (
    <Example label="Anatomia do Chart Bar: 1. Legend, a lista das categorias em cima; 2. Color, o ponto colorido de cada categoria; 3. Label, o nome da categoria; 4. Value, o valor à direita; 5. Bar, a barra com um segmento de cada cor; 6. Total, a linha de baixo com a soma">
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pr-8 pl-12">
        <div className="w-80">
          <ChartBar items={items} valueType="currency" />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
