import type { ReactNode, RefObject } from "react"
import {
  Home01Icon,
  MoreHorizontalIcon,
  Notification01Icon,
  Search01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import {
  BottomBar,
  BottomBarItem,
  type BottomBarItemProps,
} from "@/components/ui/bottom-bar"
import { ListItem } from "@/components/ui/list-item"

// Conteúdo comum dos exemplos da Bottom Bar. O componente não tem board de
// documentação no Figma: as seções são as da story, e as telas foram criadas
// para esta página, com conteúdo genérico.

export type Destination = Pick<
  BottomBarItemProps,
  "icon" | "badge" | "disabled"
> & { label: string }

export const home: Destination = { label: "Início", icon: Home01Icon }
export const search: Destination = { label: "Buscar", icon: Search01Icon }
export const alerts: Destination = { label: "Avisos", icon: Notification01Icon }
export const profile: Destination = { label: "Perfil", icon: UserIcon }
export const more: Destination = { label: "Mais", icon: MoreHorizontalIcon }

export const destinations = [home, search, alerts, profile]

/** A largura da barra com quatro itens de 88px. */
export const BAR_WIDTH = "w-92"

/** A Bottom Bar real, com os itens `active` (a label) ativos. */
export function DemoBar({
  items = destinations,
  active = home.label,
  className,
  itemClassName,
  itemProps,
}: {
  items?: Destination[]
  active?: string | string[] | null
  className?: string
  itemClassName?: string
  /** Props a mais de cada item (os estados fixos das animações). */
  itemProps?: (label: string) => Record<string, unknown>
}) {
  return (
    <BottomBar className={className}>
      {items.map((item) => (
        <BottomBarItem
          key={item.label}
          {...item}
          active={
            Array.isArray(active)
              ? active.includes(item.label)
              : active === item.label
          }
          className={itemClassName}
          {...itemProps?.(item.label)}
        />
      ))}
    </BottomBar>
  )
}

/**
 * Uma tela de celular de 360px, sem moldura de aparelho: o conteúdo rola
 * (`scrollRef`), e a `bar` flutua embaixo, no centro, a 16px das bordas.
 * `space` é o espaço no fim do conteúdo, para a barra não cobrir o último
 * item.
 */
export function PhoneScreen({
  children,
  bar,
  space = true,
  scrollRef,
  className,
}: {
  children: ReactNode
  bar?: ReactNode
  space?: boolean
  scrollRef?: RefObject<HTMLDivElement | null>
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative h-80 w-90 overflow-hidden rounded-md bg-background-primary",
        className
      )}
    >
      <div
        ref={scrollRef}
        className={cn(
          "flex h-full flex-col gap-4 overflow-hidden p-5",
          // A altura da barra (80px) e 16px acima e abaixo dela.
          bar && space && "pb-28"
        )}
      >
        {children}
      </div>
      {bar && (
        <div className="absolute inset-x-4 bottom-4 flex justify-center">
          {bar}
        </div>
      )}
    </div>
  )
}

export function ScreenTitle({ children }: { children: ReactNode }) {
  return (
    <p className="flex min-h-8 shrink-0 items-center text-heading-small text-text-primary">
      {children}
    </p>
  )
}

export type Row = { label: string; description: string }

/** O que cada seção mostra. */
export const sectionRows: Record<string, Row[]> = {
  Início: [
    { label: "Projeto Horizonte", description: "Atualizado hoje" },
    { label: "Projeto Aurora", description: "Atualizado ontem" },
  ],
  Avisos: [
    { label: "Reunião de equipe", description: "Hoje, 10:00" },
    { label: "Revisão do projeto", description: "Amanhã, 14:30" },
  ],
  Perfil: [
    { label: "Dados pessoais", description: "Nome, e-mail e telefone" },
    { label: "Preferências", description: "Idioma e aparência" },
  ],
}

export function Rows({ rows }: { rows: Row[] }) {
  return (
    <div className="flex shrink-0 flex-col">
      {rows.map((row) => (
        <ListItem key={row.label} type="divider" {...row} />
      ))}
    </div>
  )
}
