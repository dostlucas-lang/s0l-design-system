import { DataTableBulkActionBar } from "@/components/ui/data-table"

import { usePagedSelection } from "./paged-selection"
import { Pages, Panel, TeamTable, team } from "./pagination-content"

// Filtros e seleção (node 535:26366). O board desenha o fluxo em dois quadros
// (o clique na página 2 → a lista nova); aqui, uma animação: a mão vai à
// página 2 e volta. Com `preserve` (Fazer), a barra continua com "2
// selecionados" e as duas pessoas seguem marcadas na volta; sem ele, a
// seleção some, e a mão marca as duas de novo.
//
// O Checkbox do cabeçalho fica Indeterminate nas duas páginas enquanto houver
// seleção, mesmo sem nenhuma linha marcada na página 2: a Table conta também
// as linhas das outras páginas.
//
// A barra é a do Data Table. Sem seleção, ela não aparece (o board mostra
// "Selecione itens para ações múltiplas", que o componente não tem); a Table
// sobe, e uma cópia invisível com a barra mantém a altura do box.

const INITIAL = [team[0].name, team[1].name]

export function PagedTableDemo({ preserve }: { preserve: boolean }) {
  const { ref, page, selected, forced, cursor } = usePagedSelection({
    preserve,
    initial: INITIAL,
    forward: "page-2",
    back: "page-1",
    checks: "tbody [data-slot=checkbox]",
  })
  return (
    <div ref={ref} className="relative grid *:[grid-area:1/1]">
      <div>
        <Panel plain>
          {selected.length > 0 && (
            <div className="w-full">
              <DataTableBulkActionBar selectedCount={selected.length} />
            </div>
          )}
          <TeamTable page={page} selected={selected} />
          <Pages page={page} linkProps={(value) => forced(`page-${value}`)} />
        </Panel>
      </div>
      <div className="invisible">
        <Panel plain>
          <div className="w-full">
            <DataTableBulkActionBar selectedCount={INITIAL.length} />
          </div>
          <TeamTable page={1} selected={INITIAL} />
          <Pages page={1} />
        </Panel>
      </div>
      {cursor}
    </div>
  )
}
