import { DataTable } from "@/components/ui/data-table"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { edit, remove } from "./table-content"

// Figma: a segunda anatomia do node 1098:14400. O Ícone de informação (3) e
// as Linhas por página (11) são do componente, sem equivalente no board. É a
// versão de desktop, a única com todas as partes, com 900px e reduzida na
// proporção; os marcadores ficam no tamanho real.

const header = "[data-slot=data-table-header]"
const pagination = "[data-slot=data-table-pagination]"

const callouts: Callout[] = [
  { number: 1, kind: "area-end", target: bySelector(header) },
  { number: 2, kind: "top", target: bySelector(`${header} p`) },
  { number: 3, kind: "top", target: bySelector(`${header} p + *`) },
  {
    number: 4,
    kind: "start",
    target: bySelector(`${header} p.text-body-medium`),
  },
  {
    number: 5,
    kind: "top",
    target: bySelector(`${header} [data-slot=data-table-actions]`),
  },
  {
    number: 6,
    kind: "start",
    target: (root) => root.querySelector(header)!.lastElementChild,
  },
  {
    number: 7,
    kind: "start",
    target: bySelector("[data-slot=data-table-bulk-action-bar]"),
  },
  {
    number: 8,
    kind: "area-end",
    target: bySelector("[data-slot=table-container]"),
  },
  { number: 9, kind: "area-end", target: bySelector(pagination) },
  { number: 10, kind: "bottom", target: bySelector(`${pagination} > div p`) },
  {
    number: 11,
    kind: "bottom",
    target: bySelector(`${pagination} [data-slot=input-select]`),
  },
]

// Duas páginas de três linhas: com uma só, as setas e os botões não aparecem.
const rows = ["1", "2", "3", "4", "5", "6"]

export function DataTableAnatomyExample() {
  return (
    <Example label="Anatomia do Data Table, de cima para baixo: 1. Header, a área de cima inteira; 2. Título; 3. Ícone de informação, ao lado do título; 4. Descrição, abaixo dele; 5. Ações, um botão e o menu à direita; 6. Busca; 7. Bulk Action Bar, com 2 selecionados; 8. Table, com três linhas, duas delas marcadas; 9. Pagination, a área de baixo inteira; 10. Page Count, Exibindo 1 a 3 de 6 itens; 11. Linhas por página, o campo 3 linhas por página">
      <AnatomyCallouts callouts={callouts} className="w-max px-12 py-13">
        <div className="w-78">
          <FitWidth>
            <DataTable
              className="w-225"
              title="Title"
              subtitle="Description"
              info="Info"
              rows={rows}
              pageSizeOptions={[3, 10, 20]}
              getRowId={(row) => row}
              columns={["1", "2"].map((key) => ({
                key,
                title: "Title",
                value: () => "Label",
              }))}
              defaultSelectedRows={rows.slice(0, 2)}
              actions={[{ label: "Label" }]}
              moreActions={[edit]}
              bulkMoreActions={[remove]}
              rowActionsType="hidden-actions"
              rowActions={() => [edit, remove]}
            />
          </FitWidth>
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
