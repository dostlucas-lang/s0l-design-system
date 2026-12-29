import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { ToggleSwitch } from "@/components/ui/toggle-switch"
import { cn } from "@/lib/utils"

import { AnnotationLabel } from "../layout/doc"

// Conteúdo comum dos exemplos do Checkbox. Figma: Documentações DS APP
// (Rascunho), Checkbox (node 61:45588). Conteúdo genérico aprovado na
// síntese, no lugar dos termos bancários do board:
// - "Método de pagamento" (PIX, TED, DOC) → "Canais de contato" (E-mail,
//   SMS, WhatsApp);
// - "Permissões" (Emitir boletos, Cancelar boletos, Consultar cobranças, com
//   o pai "Cobrança") → Criar, Editar e Consultar relatórios, com o pai
//   "Relatórios";
// - "Beneficiário" → "Participantes", com e-mails @empresa.com.

export const channels = ["E-mail", "SMS", "WhatsApp"]

export const reports = [
  "Criar relatórios",
  "Editar relatórios",
  "Consultar relatórios",
]

export const people = [
  "Adriana Cunha",
  "Bruno Oliveira",
  "Carla Souza",
  "Daniel Pereira",
  "Fernanda Costa",
  "Gabriel Silva",
  "Isabela Santos",
  "Lucas Rodrigues",
]

/** O e-mail genérico de uma pessoa da lista. */
export const emailOf = (name: string) =>
  `${name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(" ", ".")}@empresa.com`

export const terms = "Li e aceito os termos de uso"

/** Um cenário com título roxo: 24px do título ao cenário. */
export function Scenario({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

/** Os cenários de um box: 40px entre eles. */
export function Scenarios({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn("flex flex-col gap-10", className)}>{children}</div>
}

/**
 * A label de um grupo montado à mão (os Não fazer que o CheckboxGroup não
 * deixa montar), com o estilo e o espaço da label do CheckboxGroup.
 */
export function GroupByHand({
  label,
  children,
  className,
}: {
  label?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {label && (
        <div className="text-label-small text-text-primary">{label}</div>
      )}
      <div className="flex flex-col items-start gap-4">{children}</div>
    </div>
  )
}

// Os Toggle Switches não têm grupo no DS: a label "Configurações" tem o
// estilo e o espaço da label do CheckboxGroup.

export const settings = [
  "Ativar notificações automáticas",
  "Ativar autenticação em duas etapas",
]

export function Switches({
  label,
  options,
}: {
  label: string
  options: string[]
}) {
  return (
    <GroupByHand label={label} className="w-60">
      {options.map((option, index) => (
        <ToggleSwitch
          key={option}
          label={option}
          defaultChecked={index === 0}
        />
      ))}
    </GroupByHand>
  )
}

/** Um grupo com o Button Aplicar, 24px abaixo. */
export function WithApply({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6">
      {children}
      <Button size="sm">Aplicar</Button>
    </div>
  )
}
