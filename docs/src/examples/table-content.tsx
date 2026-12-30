import type { ReactNode } from "react"
import {
  Copy01Icon,
  Delete01Icon,
  Download01Icon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons"

import {
  Table,
  type TableAction,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  type TableProps,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { ListItem } from "@/components/ui/list-item"
import { ActionButton } from "./list-item-content"

// Conteúdo comum dos exemplos da Table. Figma: Documentações DS IB
// (Rascunho), seção Doc da Table (node 1098:14394).
//
// Conteúdo genérico, no lugar do bancário do board:
// - "Pagador" e o CPF → as pessoas de uma equipe e a área de cada uma;
// - "Protesto" (Automático, Manual, Desabilitado) → arquivos;
// - "Favorecido" e "Identificador" (CNPJ, agência e conta) → arquivos e pastas;
// - "Nosso Nº" → o número do pedido.
//
// A célula de título das ações fica vazia: no componente, "Ações" é só para
// leitores de tela (no board, o texto aparece).

export const people = [
  {
    name: "Adriana Cunha",
    area: "Marketing",
    email: "adriana.cunha@empresa.com",
    phone: "(11) 91234-5678",
    visits: 52,
  },
  {
    name: "Bruno Oliveira",
    area: "Vendas",
    email: "bruno.oliveira@empresa.com",
    phone: "(21) 99876-5432",
    visits: 136,
  },
  {
    name: "Carla Souza",
    area: "Financeiro",
    email: "carla.souza@empresa.com",
    phone: "(31) 98765-1234",
    visits: 28,
  },
]
export type TablePerson = (typeof people)[number]

export const edit: TableAction = { label: "Editar", icon: PencilEdit02Icon }
export const download: TableAction = { label: "Baixar", icon: Download01Icon }
export const duplicate: TableAction = { label: "Duplicar", icon: Copy01Icon }
export const remove: TableAction = {
  label: "Excluir",
  icon: Delete01Icon,
  danger: true,
}

/**
 * A largura da Table no box: 400px. Sem fundo: as linhas do Body já têm o
 * delas no componente.
 */
export function TablePanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn("w-100", className)}>{children}</div>
}

/** A Table da equipe: Pessoa (com a área) e E-mail, seleção e ações. */
export function PeopleTable({
  phone = false,
  email = true,
  ...props
}: TableProps & {
  /** A coluna Telefone. */
  phone?: boolean
  email?: boolean
}) {
  return (
    <Table caption="Equipe" selectable actions="hidden-actions" {...props}>
      <TableHeader>
        <TableRow>
          <TableHead>Pessoa</TableHead>
          {email && <TableHead>E-mail</TableHead>}
          {phone && <TableHead>Telefone</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => (
          <TableRow
            key={person.name}
            value={person.name}
            selectLabel={person.name}
            actions={[edit, remove]}
          >
            {email ? (
              <TableCell type="with-description" description={person.area}>
                {person.name}
              </TableCell>
            ) : (
              <TableCell>{person.name}</TableCell>
            )}
            {email && <TableCell>{person.email}</TableCell>}
            {phone && <TableCell>{person.phone}</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** As mesmas pessoas em List Items, para telas pequenas. */
export function PeopleList({ className }: { className?: string }) {
  return (
    <TablePanel className={cn("flex flex-col", className)}>
      {people.map((person) => (
        <ListItem
          key={person.name}
          type="divider"
          label={person.name}
          description={person.area}
          actions={<ActionButton action="more" />}
        />
      ))}
    </TablePanel>
  )
}
