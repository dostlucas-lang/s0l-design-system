import type { ReactNode } from "react"
import { Delete01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons"

import { ListItem } from "@/components/ui/list-item"
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
  PaginationSummary,
  getPaginationRange,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

// Conteúdo comum dos exemplos do Pagination. Figma: Documentações DS IB
// (Rascunho), seção Doc Pagination (node 514:2853).
//
// A Pagination é montada pelas partes do componente: o `Pagination` pronto
// vira Simple sozinho quando não cabe no contêiner, e nos exemplos quem
// resolve isso é o `Example`, que reduz tudo na proporção. O tamanho é o
// Small, como no board. Como no componente, a seta de anterior fica Disabled
// na primeira página, e a de próximo, na última (no board, seguem ativas).

type Entry = number | "ellipsis"

/** O tipo Buttons, com a lista de páginas do componente ou a de `entries`. */
export function Pages({
  page,
  pageCount = 10,
  size = "sm",
  entries = [...getPaginationRange(page, pageCount)],
  controls = true,
  linkProps,
  className,
  contentClassName,
}: {
  page: number
  pageCount?: number
  size?: "sm" | "md"
  /** Só para os Não fazer que o componente impede. */
  entries?: Entry[]
  /** Os botões de anterior e próximo. */
  controls?: boolean
  linkProps?: (page: number) => object
  className?: string
  contentClassName?: string
}) {
  return (
    <PaginationRoot size={size} className={className}>
      <PaginationContent className={contentClassName}>
        {controls && (
          <PaginationItem>
            <PaginationPrevious disabled={page <= 1} />
          </PaginationItem>
        )}
        {entries.map((entry, index) => (
          <PaginationItem key={entry === "ellipsis" ? `e${index}` : entry}>
            {entry === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink isActive={entry === page} {...linkProps?.(entry)}>
                {entry}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        {controls && (
          <PaginationItem>
            <PaginationNext disabled={page >= pageCount} />
          </PaginationItem>
        )}
      </PaginationContent>
    </PaginationRoot>
  )
}

/** O tipo Simple: "Página 1 | 1 a 5 de 50 itens". */
export function SimplePages() {
  return (
    <PaginationRoot>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled />
        </PaginationItem>
        <PaginationItem>
          <PaginationSummary page={1} from={1} to={5} itemCount={50} />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  )
}

// No board, "Pagador" (nome e CPF) e "Valor (R$)"; aqui, as pessoas de uma
// equipe, a área e o número de acessos.
export const team = [
  { name: "Adriana Cunha", area: "Marketing", visits: 52 },
  { name: "Bruno Oliveira", area: "Vendas", visits: 136 },
  { name: "Carla Souza", area: "Financeiro", visits: 64 },
  { name: "Daniel Pereira", area: "Produto", visits: 28 },
  { name: "Fernanda Costa", area: "Vendas", visits: 97 },
  { name: "Gabriel Silva", area: "Produto", visits: 41 },
  { name: "Helena Rocha", area: "Marketing", visits: 83 },
  { name: "Igor Martins", area: "Financeiro", visits: 19 },
]
export const TEAM_PAGE = 4

/** A Table com uma página da equipe, ou com as `rows` primeiras pessoas. */
export function TeamTable({
  page = 1,
  rows = TEAM_PAGE,
  selected = [],
}: {
  page?: number
  rows?: number
  selected?: string[]
}) {
  const from = (page - 1) * TEAM_PAGE
  return (
    <Table
      caption="Equipe"
      selectable
      selectedRows={selected}
      actions="hidden-actions"
    >
      <TableHeader>
        <TableRow>
          <TableHead>Pessoa</TableHead>
          <TableHead align="right" width="hug">
            Acessos
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {team.slice(from, from + rows).map((person, index) => (
          <TableRow
            // Pela posição: o Checkbox não é remontado ao trocar de página.
            key={index}
            value={person.name}
            selectLabel={person.name}
            actions={[
              { label: "Editar", icon: PencilEdit02Icon },
              { label: "Excluir", icon: Delete01Icon, danger: true },
            ]}
          >
            <TableCell type="with-description" description={person.area}>
              {person.name}
            </TableCell>
            <TableCell type="number" width="hug">
              {person.visits}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** O fundo branco da lista e o que vem embaixo dela, a 24px. */
export function Panel({
  plain = false,
  children,
  className,
}: {
  /** Sem o fundo e as margens dele: as linhas da Table já têm o delas. */
  plain?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-100 flex-col items-center gap-6",
        !plain && "bg-background-surface p-5",
        className
      )}
    >
      {children}
    </div>
  )
}

// O conteúdo para explorar, sem voltar a um ponto específico. Não está no
// board, que só mostra a Table.
const comments = [
  { label: "Adriana Cunha", description: "Gostei da nova versão da capa." },
  { label: "Bruno Oliveira", description: "Podemos rever o cronograma?" },
  { label: "Carla Souza", description: "Anexei os números de agosto." },
  { label: "Daniel Pereira", description: "Ficou ótimo, parabéns!" },
  { label: "Fernanda Costa", description: "Marquei a reunião para terça." },
  { label: "Gabriel Silva", description: "Atualizei a lista de tarefas." },
  { label: "Helena Rocha", description: "As fotos já estão na pasta." },
  { label: "Igor Martins", description: "Reviso o texto ainda hoje." },
]

/** Uma lista de comentários, com os `count` primeiros. */
export function CommentList({ count = 3 }: { count?: number }) {
  return (
    <div className="flex w-full flex-col">
      {comments.slice(0, count).map((comment) => (
        <ListItem key={comment.label} type="divider" {...comment} />
      ))}
    </div>
  )
}
