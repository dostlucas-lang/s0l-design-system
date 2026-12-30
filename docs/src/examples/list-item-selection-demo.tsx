import { Checkbox } from "@/components/ui/checkbox"
import { DataTableBulkActionBar } from "@/components/ui/data-table"
import { ListItem } from "@/components/ui/list-item"
import {
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
  PaginationSummary,
} from "@/components/ui/pagination"

import { ActionButton, ListPanel, people } from "./list-item-content"
import { usePagedSelection } from "./paged-selection"

// Seleção numa lista paginada (node 2443:20745). O board desenha o fluxo do
// Não fazer (o clique em avançar → "apaga seleção") e deixa a regra do Fazer
// ("preserve a seleção quando mudar de página") sem exemplo; aqui os dois são
// a mesma animação, com a Pagination Simple do DS:
// - Fazer (`preserve`): a mão avança e volta de página, e Adriana e Bruno
//   continuam marcados;
// - Não fazer: ao voltar, nada está marcado, e a mão marca os dois de novo.
// Acima da lista, a Bulk Action Bar do Data Table, com o número de itens
// selecionados em todas as páginas (pedido da pessoa; não está no board): no
// Fazer, continua em 2 na página 2; no Não fazer, some, e a lista
// sobe. Uma cópia invisível com a barra mantém a altura do box.
// Os dois ciclos terminam onde começaram. A Pagination é montada pelas partes
// (as mesmas do type="simple"), para marcar as setas com `data-demo`. Com
// movimento reduzido: a página 1 depois de voltar, sem a mão.

const PAGE_SIZE = 3
const INITIAL = [people[0].name, people[1].name]

export function SelectionDemo({ preserve }: { preserve: boolean }) {
  const { ref, page, selected, forced, cursor } = usePagedSelection({
    preserve,
    initial: INITIAL,
    forward: "next",
    back: "previous",
    checks: "[data-slot=checkbox]",
  })
  return (
    <div ref={ref} className="relative grid *:[grid-area:1/1]">
      <div>
        <SelectableList page={page} selected={selected} forced={forced} />
      </div>
      <div className="invisible">
        <SelectableList page={1} selected={INITIAL} />
      </div>
      {cursor}
    </div>
  )
}

/** A lista, com a barra só quando há seleção. */
function SelectableList({
  page,
  selected,
  forced,
}: {
  page: number
  selected: string[]
  /** As marcas das setas, só na lista animada. */
  forced?: ReturnType<typeof usePagedSelection>["forced"]
}) {
  // Como no Pagination: a seta sem destino fica Disabled.
  const lastPage = Math.ceil(people.length / PAGE_SIZE)
  const from = (page - 1) * PAGE_SIZE
  return (
    <ListPanel>
      {selected.length > 0 && (
        <div className="mb-2">
          <DataTableBulkActionBar selectedCount={selected.length} />
        </div>
      )}
      {people.slice(from, from + PAGE_SIZE).map((person, index) => (
        <ListItem
          // Pela posição: o Checkbox não é remontado ao trocar de página.
          key={index}
          type="divider"
          checkbox={
            <Checkbox
              aria-label={person.name}
              checked={selected.includes(person.name)}
            />
          }
          label={person.name}
          description={person.email}
          actions={<ActionButton action="delete" />}
        />
      ))}
      <PaginationRoot className="justify-center pt-6">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={page === 1}
              {...forced?.("previous", page === 1)}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationSummary
              page={page}
              from={from + 1}
              to={from + PAGE_SIZE}
              itemCount={people.length}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              disabled={page === lastPage}
              {...forced?.("next", page === lastPage)}
            />
          </PaginationItem>
        </PaginationContent>
      </PaginationRoot>
    </ListPanel>
  )
}
