import { CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { HugeiconsIcon } from "@/components/ui/icon"
import { ListItem, ListItemContentLeft } from "@/components/ui/list-item"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { SlotPlaceholder } from "./bottom-sheet-static"

// Figma: Documentações DS APP (Rascunho), Anatomia do List Item (node
// 2443:22435), em três diagramas: o item, o Content Left e o Content Right.
// A numeração continua de um para o outro (no board, recomeça em cada um),
// como na Anatomia do Accordion.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

// O item --------------------------------------------------------------------
// 320px (360px no board), para caber com os números sem redução.

const itemCallouts: Callout[] = [
  { number: 1, kind: "top", target: by("[data-slot=list-item]") },
  {
    number: 2,
    kind: "start",
    target: by("[data-slot=list-item-content-left] > span"),
    length: 48,
  },
  {
    number: 3,
    kind: "end",
    target: by("[data-slot=list-item-content-right] span"),
    length: 40,
  },
  { number: 4, kind: "top", target: by("[data-slot=list-item-ribbon]") },
]

export function ListItemAnatomyExample() {
  return (
    <Example label="Anatomia do List Item Container: 1. Container, o item inteiro; 2. Content Left, a área tracejada à esquerda; 3. Content Right, a área tracejada à direita; 4. Ribbon, a faixa colorida na lateral esquerda">
      <AnatomyCallouts
        callouts={itemCallouts}
        className="w-max px-10 pt-14 pb-2"
      >
        <ListItem
          type="container"
          className="w-80"
          contentCustom={<SlotPlaceholder />}
          contentCustomRight={<SlotPlaceholder />}
        />
      </AnatomyCallouts>
    </Example>
  )
}

// Content Left --------------------------------------------------------------

const contentLeftCallouts: Callout[] = [
  { number: 5, kind: "top", target: by("[data-slot=list-item-drag-handle]") },
  { number: 6, kind: "top", target: by("[data-slot=checkbox]") },
  { number: 7, kind: "top", target: by("[data-slot=list-item-icon]") },
  { number: 8, kind: "end", target: byText("[data-slot=list-item-label]") },
  {
    number: 9,
    kind: "end",
    target: byText("[data-slot=list-item-description]"),
  },
  { number: 10, kind: "start", target: by("[data-slot=list-item-trend]") },
  {
    number: 11,
    kind: "end",
    target: byText("[data-slot=list-item-details] > span"),
  },
  { number: 12, kind: "end", target: by("[data-slot=list-item-tag]") },
]

export function ListItemContentLeftAnatomyExample() {
  return (
    <Example label="Anatomia do Content Left: 5. Drag Handle; 6. Checkbox; 7. Ícone; 8. Label; 9. Description; 10. Trend Icon, antes do Details; 11. Details; 12. Tag, abaixo dos textos">
      <AnatomyCallouts callouts={contentLeftCallouts} className="w-max pt-14">
        <span className="flex w-64">
          <ListItemContentLeft
            dragHandle
            checkbox={<Checkbox aria-label="Selecionar" />}
            icon={CommandIcon}
            label="Label"
            description="Description"
            details="Details"
            detailsTrend="positive"
            tag="Label"
          />
        </span>
      </AnatomyCallouts>
    </Example>
  )
}

// Content Right -------------------------------------------------------------
// O componente não exporta o Content Right: cada linha é um List Item
// Discreet só com a parte da direita, na largura dela.

const contentRightCallouts: Callout[] = [
  { number: 13, kind: "start", target: by("[data-slot=list-item-arrow]") },
  { number: 14, kind: "start", target: by("[data-slot=list-item-trend]") },
  {
    number: 15,
    kind: "end",
    target: by("[data-slot=list-item-text-right]"),
  },
  { number: 16, kind: "start", target: by("[data-slot=list-item-tag-right]") },
  { number: 17, kind: "start", target: by("[data-slot=list-item-actions]") },
]

export function ListItemContentRightAnatomyExample() {
  return (
    <Example label="Anatomia do Content Right, uma parte por linha: 13. Arrow Right; 14. Trend Icon, antes do texto; 15. Text Right; 16. Tag; 17. Buttons, três botões só com ícone">
      <AnatomyCallouts callouts={contentRightCallouts} className="w-max px-8">
        <div className="flex flex-col items-start gap-10">
          <ListItem className="w-max" arrow />
          <ListItem
            className="w-max"
            textRight="Text right"
            textRightTrend="positive"
          />
          <ListItem className="w-max" tagRight="Label" />
          <ListItem
            className="w-max"
            actions={[1, 2, 3].map((n) => (
              <Button key={n} variant="ghost" iconOnly aria-label={`Ação ${n}`}>
                <HugeiconsIcon icon={CommandIcon} />
              </Button>
            ))}
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
