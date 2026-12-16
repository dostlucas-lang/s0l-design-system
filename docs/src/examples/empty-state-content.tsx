import { Folder01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import type { IconSvgElement } from "@/components/ui/icon"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/components/ui/empty-state"

// Conteúdo comum dos exemplos do Empty State. Os boards (Documentações DS APP
// e IB, rascunho) usam conteúdo bancário (boletos, cartões, chaves Pix,
// favorecidos, transferências); aqui ele virou o de uma equipe que organiza
// projetos (projetos, membros, tarefas), com os ícones trocados para
// combinar com o texto.

/** O Empty State preenchido: ícone, título, descrição e ações opcionais. */
export function Empty({
  icon,
  title,
  description,
  actions,
  direction = "stacked",
  className,
}: {
  icon?: IconSvgElement
  title?: string
  description: ReactNode
  actions?: ReactNode
  direction?: "inline" | "stacked"
  className?: string
}) {
  return (
    <EmptyState direction={direction} className={className}>
      {icon && <EmptyStateIcon icon={icon} />}
      <EmptyStateHeader>
        {title && <EmptyStateTitle>{title}</EmptyStateTitle>}
        <EmptyStateDescription>{description}</EmptyStateDescription>
      </EmptyStateHeader>
      {actions && <EmptyStateActions>{actions}</EmptyStateActions>}
    </EmptyState>
  )
}

/**
 * "Nenhum projeto criado", o Empty State mais usado na página. Com `two`,
 * ganha a ação secundária Importar. Os boards desenham uma ação só, em
 * largura total: é a direção Stacked do componente.
 */
export function ProjectsEmpty({
  direction = "stacked",
  two = false,
  className,
}: {
  direction?: "inline" | "stacked"
  two?: boolean
  className?: string
}) {
  return (
    <Empty
      icon={Folder01Icon}
      title="Nenhum projeto criado"
      description="Crie um projeto para organizar as tarefas da equipe."
      direction={direction}
      className={className}
      actions={
        <>
          <Button>Criar projeto</Button>
          {two && <Button variant="secondary">Importar</Button>}
        </>
      }
    />
  )
}

/** "Nenhum membro na equipe": o Empty State das Direções e do Alert. */
export function MembersEmpty({
  direction = "stacked",
  two = false,
  className,
}: {
  direction?: "inline" | "stacked"
  two?: boolean
  className?: string
}) {
  return (
    <Empty
      icon={UserGroupIcon}
      title="Nenhum membro na equipe"
      description="Convide pessoas para colaborar nos projetos da equipe."
      direction={direction}
      className={className}
      actions={
        <>
          <Button>Convidar</Button>
          {two && <Button variant="secondary">Importar lista</Button>}
        </>
      }
    />
  )
}
