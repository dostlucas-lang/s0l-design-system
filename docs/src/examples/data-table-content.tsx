import type { ReactNode } from "react"
import { FileUploadIcon, UserAdd01Icon } from "@hugeicons/core-free-icons"

import {
  DataTable,
  DataTableBulkActionBar,
  type DataTableBulkActionBarProps,
  type DataTableColumn,
  DataTableHeader,
  type DataTableHeaderProps,
  DataTablePagination,
  type DataTableProps,
} from "@/components/ui/data-table"
import {
  Table,
  type TableAction,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { download, edit, remove } from "./table-content"

// Conteúdo comum dos exemplos do Data Table. Figma: Documentações DS IB
// (Rascunho), seção Doc da Table (node 1098:14394). O board só tem a Anatomia
// e a comparação com a Table; "Pagadores cadastrados" virou a equipe, como na
// página da Table.

export type Person = { name: string; area: string; email: string }

// As três primeiras são as da página da Table.
const names = [
  "Adriana Cunha",
  "Bruno Oliveira",
  "Carla Souza",
  "Daniel Pereira",
  "Eduarda Lima",
  "Fernanda Costa",
  "Gabriel Silva",
  "Helena Rocha",
  "Igor Martins",
  "Joana Ribeiro",
  "Lucas Souza",
  "Mateus Alves",
  "Natália Gomes",
  "Otávio Barros",
  "Paula Mendes",
  "Quésia Lopes",
  "Rafael Teixeira",
  "Sofia Nunes",
  "Tiago Moreira",
  "Úrsula Dias",
  "Vitor Freitas",
  "Wagner Pinto",
  "Yasmin Souza",
  "Zeca Ramos",
]
const areas = ["Marketing", "Vendas", "Financeiro", "Produto", "Suporte"]

/** A equipe em ordem alfabética: 24 pessoas. */
export const team: Person[] = names.map((name, index) => ({
  name,
  area: areas[index % areas.length],
  email: `${name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(" ", ".")}@empresa.com`,
}))

export const teamColumns: DataTableColumn<Person>[] = [
  {
    key: "name",
    title: "Pessoa",
    value: (person) => person.name,
    type: "with-description",
    cell: (person) => ({ description: person.area }),
  },
  { key: "email", title: "E-mail", value: (person) => person.email },
]

export const invite: TableAction = { label: "Convidar", icon: UserAdd01Icon }
export const exportList: TableAction = {
  label: "Exportar",
  icon: download.icon,
}
export const importList: TableAction = {
  label: "Importar",
  icon: FileUploadIcon,
}

export const SEARCH = "Buscar por nome ou e-mail"

/**
 * As ações visíveis num exemplo mais estreito que 896px. O Header e a Bulk
 * Action Bar seguem a própria largura e, abaixo dela, escondem os botões no
 * menu; com 896px, o box de 408px os reduziria a menos da metade.
 */
export const desktopHeader =
  "[&_[data-slot=data-table-actions]]:flex [&_[data-slot=data-table-actions]+div]:hidden"
export const desktopBar = cn(
  desktopHeader,
  // Os links Selecionar página e Selecionar lista, e as ações na segunda
  // linha quando não cabem na primeira.
  "[&_p+div]:flex [&>div]:flex-wrap"
)

/** O rodapé de desktop, no lugar da Pagination Simple. */
export const desktopFooter =
  "[&_[data-slot=data-table-pagination]>nav]:hidden [&_[data-slot=data-table-pagination]>div]:flex"

/** O Data Table da equipe, com o componente real. */
export function TeamDataTable(
  props: Partial<Omit<DataTableProps<Person>, "columns" | "getRowId">>
) {
  const { labels, ...rest } = props
  return (
    <DataTable
      title="Equipe"
      rows={team.slice(0, 3)}
      columns={teamColumns}
      getRowId={(person) => person.name}
      rowActionsType="hidden-actions"
      rowActions={() => [edit, remove]}
      labels={{ search: SEARCH, ...labels }}
      {...rest}
    />
  )
}

/**
 * O Data Table montado pelas partes, quando o exemplo precisa de um estado que
 * o componente guarda por dentro (o texto da busca) ou impede.
 */
export function ComposedDataTable({
  header,
  bar,
  rows = team.slice(0, 3),
  selected = [],
  rowActions = true,
  empty,
  pagination,
  className,
}: {
  header?: DataTableHeaderProps
  bar?: DataTableBulkActionBarProps
  rows?: Person[]
  selected?: string[]
  /** A coluna de ações. */
  rowActions?: boolean
  /** O Empty State no lugar das linhas. */
  empty?: ReactNode
  /** O total de itens: mostra a Pagination da primeira página. */
  pagination?: number
  className?: string
}) {
  return (
    <div className={cn("flex w-100 flex-col gap-6", className)}>
      <DataTableHeader title="Equipe" searchPlaceholder={SEARCH} {...header} />
      {bar && (
        <DataTableBulkActionBar selectedCount={selected.length} {...bar} />
      )}
      <Table
        caption="Equipe"
        selectable
        selectedRows={selected}
        actions={rowActions ? "hidden-actions" : undefined}
      >
        <TableHeader>
          <TableRow>
            <TableHead sortable sort="ascending">
              Pessoa
            </TableHead>
            <TableHead sortable sort="none">
              E-mail
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {empty ? (
            <TableRow>
              <TableEmpty colSpan={rowActions ? 4 : 3}>{empty}</TableEmpty>
            </TableRow>
          ) : (
            rows.map((person) => (
              <TableRow
                key={person.name}
                value={person.name}
                selectLabel={person.name}
                actions={rowActions ? [edit, remove] : undefined}
              >
                <TableCell type="with-description" description={person.area}>
                  {person.name}
                </TableCell>
                <TableCell>{person.email}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {pagination !== undefined && (
        <DataTablePagination page={1} pageSize={10} rowCount={pagination} />
      )}
    </div>
  )
}
