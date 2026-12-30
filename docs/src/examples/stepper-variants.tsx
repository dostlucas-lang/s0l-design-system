import type { ReactNode } from "react"

import { InputText } from "@/components/ui/input-text"
import { Stepper } from "@/components/ui/stepper"

import { AnnotationNumber, Example } from "../layout/doc"
import { describedSteps, steps } from "./stepper-content"

// Estados e Tipos do Stepper. Figma: nodes 891:8001 (IB) e o board do APP.

// Uma etapa só, sempre a de número 1, como no board do IB. O status vem do
// `currentStep`; o Disabled, do `disabled` da etapa.
const states = [
  { status: "Default", currentStep: 0 },
  { status: "Active", currentStep: 1 },
  { status: "Success", currentStep: 2 },
  { status: "Disabled", currentStep: 0, disabled: true },
]

export function StepperStatesExample() {
  return (
    <Example label="Estados de uma etapa do Stepper, com a label Detalhes: 1. Default, número 1 com contorno; 2. Active, número 1 e label na cor de destaque; 3. Success, um check no lugar do número; 4. Disabled, número e label apagados">
      <div className="inline-grid grid-cols-[14px_auto] items-center gap-6">
        {states.map(({ status, currentStep, disabled }, i) => (
          <div key={status} className="contents">
            <AnnotationNumber number={i + 1} />
            <Stepper
              steps={[{ label: "Detalhes", disabled }]}
              currentStep={currentStep}
            />
          </div>
        ))}
      </div>
    </Example>
  )
}

function NumberedItem({
  number,
  children,
}: {
  number: number
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

// A área de conteúdo leva um campo de verdade no lugar do Slot do board.
const accordionSteps = describedSteps.map((step, index) => ({
  ...step,
  content:
    index === 1 ? (
      <InputText label="E-mail" placeholder="nome@exemplo.com" />
    ) : null,
}))

// 400px: a largura em que o Horizontal cabe com as três labels.
export function StepperTypesExample() {
  return (
    <Example label="Tipos do Stepper, com as etapas Detalhes, Equipe e Revisão, na etapa 2: 1. Horizontal, as três etapas em linha; 2. Vertical, as três etapas em coluna, com a descrição de cada uma; 3. Vertical com Accordion, com um chevron em cada etapa e a etapa Equipe aberta, mostrando o campo E-mail; 4. Simple, três barras, duas preenchidas, e o texto Etapa 2 de 3">
      <div className="flex w-100 flex-col gap-10">
        <NumberedItem number={1}>
          <Stepper steps={steps} currentStep={2} />
        </NumberedItem>
        <NumberedItem number={2}>
          <Stepper type="vertical" steps={describedSteps} currentStep={2} />
        </NumberedItem>
        <NumberedItem number={3}>
          <Stepper
            type="vertical"
            accordion
            steps={accordionSteps}
            currentStep={2}
          />
        </NumberedItem>
        <NumberedItem number={4}>
          <Stepper type="simple" steps={3} currentStep={2} />
        </NumberedItem>
      </div>
    </Example>
  )
}
