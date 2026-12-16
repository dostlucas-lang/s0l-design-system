import type { ComponentProps, ReactNode } from "react"
import {
  Archive01Icon,
  Clock01Icon,
  Copy01Icon,
  Delete01Icon,
  Download01Icon,
  FolderTransferIcon,
  MoreHorizontalIcon,
  Share08Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { DropdownItem } from "@/components/ui/dropdown"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { InputSelect } from "@/components/ui/input-select"
import { cn } from "@/lib/utils"

import { StaticDropdown } from "../layout/static-dropdown"

// Conteúdo comum dos exemplos do Dropdown. Figma: Documentações DS IB
// (Rascunho), seção Doc. Dropdown (node 61:45589), board da BMP adaptado ao
// componente e às medidas do DS.
//
// Conteúdo genérico, no lugar dos termos bancários do board:
// - as ações de boleto (Baixar 2ª via, Protestar, Negativar, Incluir
//   instrução, Cancelar boleto) → ações sobre um arquivo (Baixar PDF,
//   Compartilhar, Duplicar, Mover, Arquivar), com Ver detalhes, Ver
//   histórico e Excluir, que já estavam no board;
// - "Favorecido(s)" → "Participantes", com as pessoas do Checkbox;
// - Valor / Vencimento / Juros / Multa / Descontos e "Tipo de instrução" →
//   as opções de ordenação de uma lista de arquivos ("Ordenar por").
//
// O Dropdown real abre num portal, fora da moldura: os exemplos usam a cópia
// parada (`StaticDropdown`, em layout/static-dropdown.tsx), com 268px
// (`w-67`), salvo nas regras de largura.

/** A distância entre o trigger e o Dropdown: 12px, o `sideOffset` do componente. */
export const OFFSET = "gap-3"

export type Action = { label: string; icon: IconSvgElement }

export const actions = {
  details: { label: "Ver detalhes", icon: ViewIcon },
  download: { label: "Baixar PDF", icon: Download01Icon },
  share: { label: "Compartilhar", icon: Share08Icon },
  duplicate: { label: "Duplicar", icon: Copy01Icon },
  move: { label: "Mover", icon: FolderTransferIcon },
  history: { label: "Ver histórico", icon: Clock01Icon },
  archive: { label: "Arquivar", icon: Archive01Icon },
  delete: { label: "Excluir", icon: Delete01Icon },
} satisfies Record<string, Action>

/** As ações de um arquivo, na ordem dos menus do board. */
export const fileActions = [
  actions.details,
  actions.download,
  actions.share,
  actions.duplicate,
  actions.move,
  actions.history,
  actions.archive,
]

export const icon = (svg: IconSvgElement) => <HugeiconsIcon icon={svg} />

/** Itens de ação; `withIcon` diz, item a item, quem leva o ícone. */
export function ActionItems({
  items,
  withIcon = () => false,
}: {
  items: readonly Action[]
  withIcon?: (index: number) => boolean
}) {
  return items.map((action, index) => (
    <DropdownItem
      key={action.label}
      icon={withIcon(index) ? icon(action.icon) : undefined}
    >
      {action.label}
    </DropdownItem>
  ))
}

/** As opções de ordenação (o "Tipo de instrução" do board). */
export const sortOptions = ["Nome", "Data de criação", "Tamanho"]

/** O trigger dos menus de ações: o Button Ghost só com as reticências. */
export function MoreButton(props: ComponentProps<typeof Button>) {
  return (
    <Button variant="ghost" iconOnly aria-label="Mais ações" {...props}>
      <HugeiconsIcon icon={MoreHorizontalIcon} />
    </Button>
  )
}

/**
 * O Button de reticências com o Dropdown de ações aberto embaixo, alinhado
 * à direita do trigger (`align="end"`), como no board.
 */
export function MoreWithMenu({
  label = "Mais ações",
  children,
  className,
  menuClassName,
}: {
  label?: string
  children: ReactNode
  className?: string
  menuClassName?: string
}) {
  return (
    <div className={cn("flex w-max flex-col items-end", OFFSET, className)}>
      <MoreButton />
      <StaticDropdown label={label} className={menuClassName}>
        {children}
      </StaticDropdown>
    </div>
  )
}

/**
 * O Input Select real, fechado, como trigger, com o Dropdown aberto embaixo,
 * na largura do campo. O valor é o texto mostrado no campo (as opções
 * marcadas, separadas por vírgula, na seleção múltipla).
 */
export function SelectWithMenu({
  label,
  placeholder,
  value,
  width = "w-67",
  children,
  header,
  footer,
  className,
  bodyClassName,
}: {
  label?: string
  placeholder: string
  value?: string
  /** A largura do campo e do Dropdown. */
  width?: string
  children: ReactNode
  header?: ReactNode
  footer?: ReactNode
  className?: string
  /** Classes das seções: a altura máxima de uma lista que rola. */
  bodyClassName?: string
}) {
  return (
    <div className={cn("flex flex-col", OFFSET, width, className)}>
      <InputSelect
        label={label}
        aria-label={label ? undefined : placeholder}
        placeholder={placeholder}
        value={value ?? null}
        clearable={false}
      />
      <StaticDropdown
        label={label ?? placeholder}
        header={header}
        footer={footer}
        className="w-full min-w-0"
        bodyClassName={bodyClassName}
      >
        {children}
      </StaticDropdown>
    </div>
  )
}
