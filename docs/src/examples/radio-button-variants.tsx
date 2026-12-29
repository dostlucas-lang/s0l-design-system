import type { ComponentProps } from "react"

import { AnnotationLabel, AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { LoneRadio } from "./radio-button-content"

// Figma: Documentações DS IB (Rascunho), Estados do Radio Button (node
// 427:42848). O Radio Button não tem Error: o erro é da lista, no Radio Group
// (decisão da pessoa). O Focus é o do componente, ligado por
// `data-force-focus` (useForcedStates). "Enviar para o banco" virou "Enviar
// hoje".

const rows: Partial<ComponentProps<typeof LoneRadio>>[] = [
  {},
  { "data-force-focus": "" } as Partial<ComponentProps<typeof LoneRadio>>,
  { readOnly: true },
  { disabled: true },
]

export function RadioButtonStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Radio Button, cada um nas colunas Inactive (desmarcado) e Active (marcado), com a label Enviar hoje: 1. Default; 2. Focus, com o contorno de foco; 3. Read Only, com o círculo em contorno cinza; 4. Disabled, mais claro">
      <div className="inline-grid grid-cols-[14px_repeat(2,auto)] items-start justify-items-start gap-x-10 gap-y-6">
        <span />
        <AnnotationLabel>Inactive</AnnotationLabel>
        <AnnotationLabel>Active</AnnotationLabel>
        {rows.map((row, index) => (
          <div key={index} className="contents">
            <AnnotationNumber number={index + 1} className="leading-6" />
            <LoneRadio label="Enviar hoje" {...row} />
            <LoneRadio label="Enviar hoje" checked {...row} />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Posição da label: tópico novo, da prop `labelPosition` (texto escrito e
// aprovado), como no Checkbox.

export function RadioButtonLabelPositionExample() {
  return (
    <Example label="Posição da label do Radio Button: 1. Right, a label Enviar hoje à direita do círculo; 2. Left, a label à esquerda">
      <div className="inline-grid grid-cols-[14px_auto] items-start justify-items-start gap-6">
        <AnnotationNumber number={1} className="leading-6" />
        <LoneRadio label="Enviar hoje" checked />
        <AnnotationNumber number={2} className="leading-6" />
        <LoneRadio label="Enviar hoje" checked labelPosition="left" />
      </div>
    </Example>
  )
}
