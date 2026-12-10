import { CommandIcon } from "@hugeicons/core-free-icons"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { ListItemContentLeft } from "@/components/ui/list-item"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: [S0L] Design System Documentação, dois .Example Neutral: o item do
// Accordion (1–5, node 63:4053) e o Content Left do header em detalhe (6–13,
// node 50:2411). Os componentes são os reais, nas posições do Figma, e os
// marcadores medem as partes (data-slot do Accordion e da List Item, de onde
// vem o Content Left). O Body leva o "Slot" de anotação do Figma.

const ITEM = "[data-slot=accordion-item]"

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

/**
 * A caixa da peça do Content Left (40px de altura) que contém o elemento:
 * no Figma, os marcadores do Drag Handle, Checkbox e Media apontam para ela,
 * e não para o ícone.
 */
const leadOf =
  (selector: string): AnatomyTarget =>
  (root) =>
    root
      .querySelector(selector)
      ?.closest("[data-slot=list-item-content-left] > *") ?? null

const accordionCallouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=accordion-ribbon]") },
  // O header é o <h3> do Base UI, à direita da faixa.
  { number: 2, kind: "area-end", target: by(`${ITEM} > h3`) },
  { number: 3, kind: "area-end", target: by("[data-slot=accordion-content]") },
  {
    number: 4,
    kind: "area-top",
    target: by("[data-slot=list-item-content-left]"),
  },
  { number: 5, kind: "top", target: by("[data-slot=accordion-trigger-icon]") },
]

// 6–8: linha de 20px, para os números ficarem na altura do Figma (y 12).
const contentLeftCallouts: Callout[] = [
  {
    number: 6,
    kind: "top",
    target: leadOf("[data-slot=list-item-drag-handle]"),
    length: 20,
  },
  {
    number: 7,
    kind: "top",
    target: leadOf("[data-slot=checkbox]"),
    length: 20,
  },
  {
    number: 8,
    kind: "top",
    target: leadOf("[data-slot=list-item-icon]"),
    length: 20,
  },
  { number: 9, kind: "end", target: byText("[data-slot=list-item-label]") },
  {
    number: 10,
    kind: "end",
    target: byText("[data-slot=list-item-description]"),
  },
  { number: 11, kind: "end", target: byText("[data-slot=list-item-details]") },
  // No Figma, a linha do ícone de tendência vem de longe (144px), do lado
  // esquerdo do diagrama.
  {
    number: 12,
    kind: "start",
    target: by("[data-slot=list-item-trend]"),
    length: 144,
  },
  { number: 13, kind: "end", target: by("[data-slot=list-item-tag]") },
]

/** O "Slot" do Figma: a área tracejada que marca o conteúdo livre do Body. */
function SlotPlaceholder() {
  return (
    <span className="flex h-11 items-center justify-center border border-dashed border-[#9747ff] bg-[#9747ff]/20 px-4 py-2 text-body-medium leading-[1.5] text-[#9747ff]">
      Slot
    </span>
  )
}

export function AccordionAnatomyExample() {
  return (
    <Example label="Anatomia do item do Accordion: 1. Ribbon, 2. Header, 3. Body, 4. Content Left, 5. Indicator (chevron)">
      {/* Diagrama de 402 × 183px, com o Accordion de 320px. */}
      <AnatomyCallouts
        callouts={accordionCallouts}
        className="h-[183px] w-[402px] shrink-0"
      >
        <Accordion
          variant="container"
          defaultValue={["item"]}
          className="absolute top-[51px] left-[41px] w-80"
        >
          <AccordionItem value="item">
            <AccordionTrigger description="Description">Label</AccordionTrigger>
            <AccordionContent>
              <SlotPlaceholder />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </AnatomyCallouts>
    </Example>
  )
}

export function ContentLeftAnatomyExample() {
  return (
    <Example
      label="Anatomia do Content Left do header: 6. Drag Handle, 7. Checkbox, 8. Media, 9. Label, 10. Description, 11. Details, 12. Ícone de tendência, 13. Tag"
      // 23px nas laterais (24px no Figma): a coluna larga tem 488px e o
      // .Example do Figma, 490px; assim os 442px cabem em tamanho real.
      // Mais estreito, o Example reduz o diagrama.
      className="px-[23px]"
    >
      <AnatomyCallouts
        callouts={contentLeftCallouts}
        className="h-[161px] w-[442px] shrink-0"
      >
        <span className="absolute top-[60px] left-[120px] flex w-[201px]">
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
