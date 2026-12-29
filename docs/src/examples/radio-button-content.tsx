import type { ComponentProps } from "react"

import { RadioButton, RadioGroup } from "@/components/ui/radio-button"

// Conteúdo comum dos exemplos do Radio Button. Figma: Documentações DS IB
// (Rascunho) e Documentações DS APP (Rascunho), Radio Button (node 61:45594
// nos dois). Conteúdo genérico no lugar dos termos bancários dos boards:
// - "Data do pagamento" (Pagar hoje, Pagar no vencimento, Escolher data) →
//   "Data de envio" (Enviar hoje, Enviar amanhã, Escolher data);
// - "Tipo de perfil" (Master, Operador) → Administrador e Colaborador;
// - "Enviar comprovante automaticamente para o e-mail cadastrado do
//   favorecido" → "Enviar resumo … da equipe";
// - "Beneficiário" → "Responsável", com as pessoas do Checkbox.

export const DATE_LABEL = "Data de envio"
export const dates = ["Enviar hoje", "Enviar amanhã", "Escolher data"]

export const PROFILE_LABEL = "Tipo de perfil"
export const profiles = ["Administrador", "Colaborador"]

export const adminDescription =
  "Tem acesso completo a todas as funcionalidades e permissões da conta, incluindo a criação e edição de novos usuários e aprovações."
export const memberDescription =
  "Tem acesso às funcionalidades e permissões definidas no momento do cadastro. Defina as permissões antes de salvar o usuário."

type GroupProps = Omit<ComponentProps<typeof RadioGroup>, "children">

/** Um RadioGroup com uma opção por texto; `value` é a opção marcada. */
export function Radios({
  options,
  optionClassName,
  ...props
}: GroupProps & { options: string[]; optionClassName?: string }) {
  return (
    <RadioGroup {...props}>
      {options.map((option) => (
        <RadioButton
          key={option}
          value={option}
          label={option}
          className={optionClassName}
        />
      ))}
    </RadioGroup>
  )
}

/**
 * Um Radio Button sozinho, no seu RadioGroup (sem ele, não há como marcar).
 */
export function LoneRadio({
  label,
  checked = false,
  ...props
}: Omit<ComponentProps<typeof RadioButton>, "value" | "label"> & {
  label: string
  checked?: boolean
}) {
  return (
    <RadioGroup aria-label={label} value={checked ? label : null}>
      <RadioButton value={label} label={label} {...props} />
    </RadioGroup>
  )
}
