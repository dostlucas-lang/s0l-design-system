import type { ReactNode } from "react"

import { DataItem } from "@/components/ui/data-item"

// Conteúdo comum dos exemplos do Divider: os dados de uma conta, em dois
// grupos, com o Data Item real. Conteúdo genérico, criado para esta página.

export type Group = {
  title: string
  items: { label: string; value: string }[]
}

export const personal: Group = {
  title: "Dados pessoais",
  items: [
    { label: "Nome", value: "Amanda Lima" },
    { label: "E-mail", value: "amanda.lima@email.com" },
  ],
}

export const preferences: Group = {
  title: "Preferências",
  items: [
    { label: "Idioma", value: "Português" },
    { label: "Fuso horário", value: "Brasília (GMT-3)" },
  ],
}

export function GroupTitle({ children }: { children: ReactNode }) {
  return <p className="text-heading-small text-text-primary">{children}</p>
}

/** Um grupo: o título e os dados dele, sem Divider entre eles. */
export function InfoGroup({ group }: { group: Group }) {
  return (
    <div className="flex flex-col gap-4">
      <GroupTitle>{group.title}</GroupTitle>
      {group.items.map((item) => (
        <DataItem key={item.label} {...item} />
      ))}
    </div>
  )
}
