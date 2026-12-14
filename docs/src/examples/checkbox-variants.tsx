import { Checkbox, type CheckboxProps } from "@/components/ui/checkbox"

import { AnnotationLabel, AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Figma: Documentações DS APP (Rascunho), Estados do Checkbox (node
// 2099:12680). O board tem as colunas Inactive e Active; a Indeterminate e
// a linha Error entram pelo componente (aprovado). O Focus é o do
// componente, ligado por `data-force-focus` (useForcedStates). "PIX" virou
// "E-mail" (conteúdo genérico aprovado).

const columns: { title: string; props: CheckboxProps }[] = [
  { title: "Inactive", props: {} },
  { title: "Active", props: { checked: true } },
  { title: "Indeterminate", props: { indeterminate: true } },
]

const rows: CheckboxProps[] = [
  {},
  { "data-force-focus": "" } as CheckboxProps,
  { readOnly: true },
  { disabled: true },
  { error: "Obrigatório." },
]

export function CheckboxStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Checkbox, cada um nas colunas Inactive (desmarcado), Active (marcado) e Indeterminate (com traço), com a label E-mail: 1. Default; 2. Focus, com o contorno de foco; 3. Read Only, com a caixa em contorno cinza; 4. Disabled, mais claro; 5. Error, com o contorno vermelho e a mensagem Obrigatório abaixo da label">
      <div className="inline-grid grid-cols-[14px_repeat(3,auto)] items-start justify-items-start gap-x-5 gap-y-6">
        <span />
        {columns.map(({ title }) => (
          <AnnotationLabel key={title}>{title}</AnnotationLabel>
        ))}
        {rows.map((row, i) => (
          <div key={i} className="contents">
            <AnnotationNumber number={i + 1} className="leading-6" />
            {columns.map(({ title, props }) => (
              <Checkbox key={title} label="E-mail" {...props} {...row} />
            ))}
          </div>
        ))}
      </div>
    </Example>
  )
}

// Posição da label: tópico novo, da prop `labelPosition` (texto escrito e
// aprovado).

export function CheckboxLabelPositionExample() {
  return (
    <Example label="Posição da label do Checkbox: 1. Right, a label E-mail à direita da caixa; 2. Left, a label à esquerda">
      <div className="inline-grid grid-cols-[14px_auto] items-start justify-items-start gap-6">
        <AnnotationNumber number={1} className="leading-6" />
        <Checkbox label="E-mail" defaultChecked />
        <AnnotationNumber number={2} className="leading-6" />
        <Checkbox label="E-mail" defaultChecked labelPosition="left" />
      </div>
    </Example>
  )
}
