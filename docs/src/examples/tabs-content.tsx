import type { ReactNode } from "react"
import {
  Clock01Icon,
  DashboardSquare01Icon,
  File01Icon,
} from "@hugeicons/core-free-icons"

import type { IconSvgElement } from "@/components/ui/icon"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  type TabsLevel,
} from "@/components/ui/tabs"

// Conteúdo comum dos exemplos das Tabs: as seções da página de um projeto. Nos
// boards são seções de um negócio específico (Protestados, Negativações e
// Recorrências no do IB; Cobranças, Recebíveis e Agenda no do APP).

export type DemoTab = {
  label: string
  icon?: IconSvgElement
  badge?: ReactNode
  disabled?: boolean
}

export const sections: DemoTab[] = [
  { label: "Resumo" },
  { label: "Arquivos" },
  { label: "Atividade" },
]

export const sectionsWithIcon: DemoTab[] = [
  { label: "Resumo", icon: DashboardSquare01Icon },
  { label: "Arquivos", icon: File01Icon },
  { label: "Atividade", icon: Clock01Icon },
]

/** Mais seções do que cabem numa tela de celular. */
export const manySections: DemoTab[] = [
  ...sections,
  { label: "Comentários" },
  { label: "Configurações" },
]

/**
 * As Tabs reais, com a aba `active` (a posição, a partir de 0) selecionada.
 * `children` é o conteúdo embaixo das abas.
 */
export function DemoTabs({
  tabs,
  active = 0,
  level,
  listClassName,
  className,
  children,
}: {
  tabs: DemoTab[]
  active?: number
  level?: TabsLevel
  listClassName?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <Tabs value={active} className={className}>
      <TabsList level={level} className={listClassName}>
        {tabs.map(({ label, ...tab }, index) => (
          <TabsTrigger key={label} value={index} {...tab}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  )
}
