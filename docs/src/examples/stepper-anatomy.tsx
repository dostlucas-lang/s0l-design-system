import { Stepper } from "@/components/ui/stepper"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Anatomia do Stepper nos dois boards: o Horizontal no do IB (node
// 891:8389) e o Vertical com Accordion e o Simple no do APP. Cada tipo tem o
// próprio box (pedido da pessoa), com a numeração contínua. O Chevron, que o
// board não numera, foi acrescentado. No Vertical, a Label, a Description e a
// Área de conteúdo são apontadas pela direita, para as linhas não passarem por
// cima do Indicator.

const STEP = "[data-slot=stepper-step]"

/** A parte `selector` da etapa `index` (a partir de 0). */
const inStep =
  (index: number, selector: string): AnatomyTarget =>
  (root) =>
    root.querySelectorAll(STEP)[index]?.querySelector(selector) ?? null

const textInStep =
  (index: number, selector: string): AnatomyTarget =>
  (root) => {
    const step = root.querySelectorAll<HTMLElement>(STEP)[index]
    return step ? byText(selector)(step) : null
  }

const horizontalCallouts: Callout[] = [
  {
    number: 1,
    kind: "area-top",
    target: (root) => root.querySelector(STEP),
    length: 24,
  },
  { number: 2, kind: "top", target: inStep(1, "[data-slot=stepper-icon]") },
  {
    number: 3,
    kind: "top",
    target: textInStep(1, "[data-slot=stepper-label]"),
  },
  {
    number: 4,
    kind: "top",
    target: (root) => root.querySelectorAll("li[aria-hidden]")[1] ?? null,
  },
]

// 18px de linha e mais espaço à direita, para os números de dois dígitos: o
// diagrama fica com 406px e cabe no box sem redução.
const verticalCallouts: Callout[] = [
  { number: 5, kind: "area-start", target: inStep(0, "h3"), length: 18 },
  {
    number: 8,
    kind: "start",
    target: inStep(0, ":scope > [aria-hidden] > span"),
    length: 18,
  },
  {
    number: 6,
    kind: "start",
    target: inStep(1, "[data-slot=stepper-icon]"),
    length: 18,
  },
  {
    number: 10,
    kind: "end",
    target: inStep(0, "[data-slot=stepper-chevron]"),
    length: 18,
  },
  { number: 11, kind: "end", target: inStep(1, "[data-slot-placeholder]") },
  {
    number: 7,
    kind: "end",
    target: textInStep(2, "[data-slot=stepper-label]"),
  },
  {
    number: 9,
    kind: "end",
    target: textInStep(2, "[data-slot=stepper-description]"),
  },
]

const simpleCallouts: Callout[] = [
  {
    number: 12,
    kind: "top",
    target: (root) => root.querySelector("[data-slot=stepper-bar]"),
  },
  { number: 13, kind: "bottom", target: byText("[data-slot=stepper-label]") },
]

/** O "Slot" do Figma: a área tracejada que marca o conteúdo livre da etapa. */
function SlotPlaceholder() {
  return (
    <span
      data-slot-placeholder=""
      className="flex h-10 items-center justify-center border border-dashed border-[#9747ff] bg-[#9747ff]/20 text-body-medium text-[#9747ff]"
    >
      Slot
    </span>
  )
}

const genericSteps = Array.from({ length: 3 }, () => ({
  label: "Label",
  description: "Description",
  content: <SlotPlaceholder />,
}))

export function StepperHorizontalAnatomyExample() {
  return (
    <Example label="Anatomia do Stepper Horizontal: 1. Step, 2. Indicator, 3. Label, 4. Connector">
      <AnatomyCallouts callouts={horizontalCallouts} className="w-80 pt-13">
        <Stepper steps={genericSteps} currentStep={2} />
      </AnatomyCallouts>
    </Example>
  )
}

export function StepperVerticalAnatomyExample() {
  return (
    <Example label="Anatomia do Stepper Vertical com Accordion, com a segunda etapa aberta: 5. Step, 6. Indicator, 7. Label, 8. Connector, 9. Description, 10. Chevron, 11. Área de conteúdo">
      <AnatomyCallouts
        callouts={verticalCallouts}
        startColumn
        className="w-[406px] pr-12.5 pl-9"
      >
        <Stepper
          type="vertical"
          accordion
          steps={genericSteps}
          currentStep={2}
        />
      </AnatomyCallouts>
    </Example>
  )
}

export function StepperSimpleAnatomyExample() {
  return (
    <Example label="Anatomia do Stepper Simple, na etapa 2 de 3: 12. Progress Indicator, as barras; 13. Label, embaixo delas">
      <AnatomyCallouts callouts={simpleCallouts} className="w-80 py-13">
        <Stepper type="simple" steps={3} currentStep={2} />
      </AnatomyCallouts>
    </Example>
  )
}
