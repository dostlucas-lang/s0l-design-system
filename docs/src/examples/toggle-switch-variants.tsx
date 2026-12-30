import type { ComponentProps } from "react"

import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { AnnotationLabel, AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { SHORT_LABEL } from "./toggle-switch-content"

// Figma: Estados do Toggle Switch (IB node 325:73408, APP 2112:10436). No
// APP, os quatro estados aparecem iguais; aqui, como no IB. O Focus é o do
// componente, ligado por `data-force-focus` (useForcedStates).

type Props = ComponentProps<typeof ToggleSwitch>

const rows: Props[] = [
  {},
  { "data-force-focus": "" } as Props,
  { readOnly: true },
  { disabled: true },
]

export function ToggleSwitchStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Toggle Switch, cada um nas colunas Inactive (desligado) e Active (ligado), com a label Modo escuro: 1. Default; 2. Focus, com o contorno de foco; 3. Read Only, só com o contorno cinza; 4. Disabled, mais claro">
      <div className="inline-grid w-max grid-cols-[14px_repeat(2,auto)] items-start justify-items-start gap-x-5 gap-y-6">
        <span />
        <AnnotationLabel>Inactive</AnnotationLabel>
        <AnnotationLabel>Active</AnnotationLabel>
        {rows.map((row, index) => (
          <div key={index} className="contents">
            <AnnotationNumber number={index + 1} className="leading-6" />
            <ToggleSwitch label={SHORT_LABEL} {...row} />
            <ToggleSwitch label={SHORT_LABEL} defaultChecked {...row} />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Posição da label: da prop `labelPosition`, como no Checkbox e no Radio
// Button (texto escrito e aprovado).

export function ToggleSwitchLabelPositionExample() {
  return (
    <Example label="Posição da label do Toggle Switch: 1. Right, a label Modo escuro à direita do controle; 2. Left, a label à esquerda">
      <div className="inline-grid grid-cols-[14px_auto] items-start justify-items-start gap-6">
        <AnnotationNumber number={1} className="leading-6" />
        <ToggleSwitch label={SHORT_LABEL} defaultChecked />
        <AnnotationNumber number={2} className="leading-6" />
        <ToggleSwitch label={SHORT_LABEL} defaultChecked labelPosition="left" />
      </div>
    </Example>
  )
}
