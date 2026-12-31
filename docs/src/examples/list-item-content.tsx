import type { ReactNode } from "react"
import {
  Copy01Icon,
  Delete01Icon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  Share08Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

// Conteúdo comum dos exemplos do List Item. Figma: Documentações DS APP
// (Rascunho), seção Doc do List Item (node 2422:5586).
//
// Conteúdo genérico, no lugar dos dados pessoais e bancários do board:
// - o CPF das pessoas ("319.797.424-97") → e-mails @empresa.com;
// - CNPJ, E-mail e Celular, com os dados de cada um → arquivos (Contrato de
//   serviço, Orçamento anual, Cronograma), com o formato e o tamanho;
// - "Estabelecimento XPTO", cartão e valor → um relatório.

export const noop = () => {}

export type Person = { name: string; email: string }

export const people: Person[] = [
  { name: "Adriana Cunha", email: "adriana.cunha@empresa.com" },
  { name: "Bruno Oliveira", email: "bruno.oliveira@empresa.com" },
  { name: "Carla Souza", email: "carla.souza@empresa.com" },
  { name: "Daniel Pereira", email: "daniel.pereira@empresa.com" },
  { name: "Fernanda Costa", email: "fernanda.costa@empresa.com" },
  { name: "Gabriel Silva", email: "gabriel.silva@empresa.com" },
]

export const files = [
  { label: "Contrato de serviço", description: "PDF, 2 MB" },
  { label: "Orçamento anual", description: "XLSX, 1 MB" },
  { label: "Cronograma", description: "PDF, 3 MB" },
]

/** As ações rápidas dos exemplos: Buttons Ghost só com ícone. */
const actions = {
  copy: { label: "Copiar link", icon: Copy01Icon, danger: false },
  share: { label: "Compartilhar", icon: Share08Icon, danger: false },
  edit: { label: "Renomear", icon: PencilEdit02Icon, danger: false },
  delete: { label: "Excluir", icon: Delete01Icon, danger: true },
  more: { label: "Mais ações", icon: MoreHorizontalIcon, danger: false },
} satisfies Record<
  string,
  { label: string; icon: IconSvgElement; danger: boolean }
>

export type ActionName = keyof typeof actions

export function ActionButton({
  action,
  disabled,
}: {
  action: ActionName
  disabled?: boolean
}) {
  const { label, icon, danger } = actions[action]
  return (
    <Button
      variant="ghost"
      iconOnly
      danger={danger}
      disabled={disabled}
      aria-label={label}
    >
      <HugeiconsIcon icon={icon} />
    </Button>
  )
}

/** O fundo branco da lista: 400px, com 20px de respiro, como no board. */
export function ListPanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn("flex w-100 flex-col bg-background-surface p-5", className)}
    >
      {children}
    </div>
  )
}
