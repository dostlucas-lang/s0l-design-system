import { CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Card, CardMoreActions } from "@/components/ui/card"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { SlotPlaceholder } from "./bottom-sheet-static"

// Figma: Documentações DS APP (Rascunho), Anatomia do Card (node
// 2427:11500), os diagramas Default e Slot. Os de Chart Value e Icon Value
// saíram: o componente não tem esses tipos. O Card é o real, com 320px (a
// largura padrão dos exemplos; 240px no board), e os marcadores medem as
// partes (data-slot do Card).
//
// Diferenças do board: o ícone de tendência ganhou número próprio (6), e o
// Details (7) aponta para o texto pela direita, porque o ícone de tendência
// ocupa a esquerda. O Container (1) aponta para o Card de cima, como no
// board. O Slot do Custom é o 11, continuando a lista do Default (no
// board, é o 2).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const defaultCallouts: Callout[] = [
  { number: 1, kind: "top", target: by("[data-slot=card]") },
  { number: 2, kind: "area-end", target: by("[data-slot=card-body]") },
  { number: 3, kind: "start", target: by("[data-slot=card-icon]") },
  { number: 4, kind: "start", target: byText("[data-slot=card-label]") },
  { number: 5, kind: "start", target: byText("[data-slot=card-description]") },
  { number: 6, kind: "start", target: by("[data-slot=list-item-trend]") },
  { number: 7, kind: "end", target: byText("[data-slot=card-details] > span") },
  { number: 8, kind: "start", target: by("[data-slot=card-tag]") },
  { number: 9, kind: "end", target: by("[data-slot=card-more-actions]") },
  { number: 10, kind: "area-end", target: by("[data-slot=card-footer]") },
]

const customCallouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=card]"), length: 14 },
  { number: 11, kind: "end", target: by("[data-slot=card-body] > span") },
]

// Os dois diagramas no mesmo box, 40px entre eles (gap-10), com os Cards
// alinhados à esquerda: o 1 do Custom tem a linha mais curta (14px) para
// caber no mesmo recuo do Default.
export function CardAnatomyExample() {
  return (
    <Example label="Anatomia do Card, em dois diagramas. Default: 1. Container, o Card inteiro; 2. Body, a área de cima; 3. Ícone; 4. Label; 5. Description; 6. Ícone de tendência; 7. Details; 8. Tag; 9. More Actions, no canto de cima à direita; 10. Footer, a área de baixo com o botão. Custom: 1. Container, o Card; 11. Slot, a área tracejada do conteúdo livre">
      <div className="flex flex-col items-start gap-10">
        <AnatomyCallouts
          callouts={defaultCallouts}
          className="w-max pt-14 pr-12 pl-9"
        >
          <Card
            className="w-80"
            icon={CommandIcon}
            label="Label"
            description="Description"
            details="Details"
            detailsTrend="positive"
            tag="Label"
            moreActions={<CardMoreActions />}
            footer={<Button>Label</Button>}
          />
        </AnatomyCallouts>
        <AnatomyCallouts callouts={customCallouts} className="w-max pr-9 pl-9">
          <Card className="w-80">
            <SlotPlaceholder className="w-full" />
          </Card>
        </AnatomyCallouts>
      </div>
    </Example>
  )
}
