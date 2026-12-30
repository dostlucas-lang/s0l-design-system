import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { edit, remove, TablePanel } from "./table-content"

// Figma: Anatomia da Table (node 1098:14400). A segunda anatomia do board
// (Header, Título, Busca, Action Bar, Footer) é do Data Table e fica para a
// página dele (decisão da pessoa).
//
// A coluna não é um elemento da <table>: a área do 5 é uma caixa vazia sobre
// ela, depois dos 56px da seleção.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "bottom",
    target: bySelector("tbody tr:last-child [data-slot=table-cell]"),
  },
  { number: 2, kind: "top", target: bySelector("[data-part=title-cell]") },
  { number: 3, kind: "area-start", target: bySelector("tbody tr") },
  { number: 4, kind: "area-start", target: bySelector("thead tr") },
  {
    number: 5,
    kind: "area-top",
    target: bySelector("[data-part=column]"),
    length: 24,
  },
]

const rows = ["1", "2", "3"]

export function TableAnatomyExample() {
  return (
    <Example label="Anatomia da Table, com seleção, duas colunas e ações: 1. Body Cell, uma célula de conteúdo; 2. Title Cell, uma célula do cabeçalho; 3. Body Row, uma linha de conteúdo; 4. Title Row, a linha do cabeçalho; 5. Column, a coluna inteira, do título à última linha">
      <AnatomyCallouts callouts={callouts} className="w-max pt-13 pb-13 pl-12">
        <TablePanel className="relative w-90">
          <Table caption="Title" selectable actions="hidden-actions">
            <TableHeader>
              <TableRow>
                <TableHead width={120}>Title</TableHead>
                <TableHead data-part="title-cell">Title</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row} value={row} actions={[edit, remove]}>
                  <TableCell
                    type="with-description"
                    description="Description"
                    width={120}
                  >
                    Label
                  </TableCell>
                  <TableCell>Label</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div
            data-part="column"
            className="absolute inset-y-0 left-14 w-[120px]"
          />
        </TablePanel>
      </AnatomyCallouts>
    </Example>
  )
}
