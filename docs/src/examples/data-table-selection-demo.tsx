import { useMemo, useState } from "react"

import { FitWidth } from "../layout/fit-width"
import { usePrefersReducedMotion } from "../layout/motion"
import { type ClickStep, useClickLoop } from "./data-table-click-loop"
import { invite, team, TeamDataTable } from "./data-table-content"
import { download, remove } from "./table-content"

// Ações em lote: o Data Table na largura de desktop (900px), reduzido na
// proporção, para a Bulk Action Bar aparecer completa, numa linha só. A mão
// fica fora da redução, no tamanho real.

const PAGE_SIZE = 5
const list = team.map(({ name }) => name)
const page = list.slice(0, PAGE_SIZE)

/** O Data Table das ações em lote. */
export function BulkDataTable({
  selected,
  showActionBar = true,
}: {
  selected: string[]
  showActionBar?: boolean
}) {
  return (
    <TeamDataTable
      className="w-225"
      rows={team}
      pageSizeOptions={[PAGE_SIZE, 10, 20]}
      actions={[invite]}
      actionsPrimary
      bulkActions={[remove, download]}
      selectedRows={selected}
      showActionBar={showActionBar}
    />
  )
}

const link = (text: string) => (root: HTMLElement) =>
  [
    ...root.querySelectorAll("[data-slot=data-table-bulk-action-bar] button"),
  ].find((button) => button.textContent?.startsWith(text)) ?? null

// Fazer: a mão marca uma pessoa e a barra aparece; seleciona a página, depois
// a lista inteira, e limpa a seleção, o que fecha a barra.
export function BulkSelectionDemo() {
  const reduced = usePrefersReducedMotion()
  const [animated, setSelected] = useState<string[]>([])
  // Com movimento reduzido: a barra com a página selecionada.
  const selected = reduced ? page : animated
  const steps = useMemo<ClickStep[]>(
    () => [
      {
        target: (root) => root.querySelector("tbody [data-slot=checkbox]"),
        run: () => setSelected([page[0]]),
      },
      { target: link("Selecionar página"), run: () => setSelected(page) },
      {
        target: link("Selecionar lista"),
        run: () => setSelected(list),
        hold: 1400,
      },
      {
        target: (root) => root.querySelector('[aria-label="Limpar seleção"]'),
        run: () => setSelected([]),
        hold: 1200,
      },
    ],
    []
  )
  const { ref, cursor } = useClickLoop(steps)
  return (
    <div ref={ref} className="relative w-full max-w-225">
      <FitWidth>
        <div className="grid *:[grid-area:1/1]">
          <BulkDataTable selected={selected} />
          {/* Uma cópia invisível com a barra: a Table sobe quando ela fecha, e
              o box não muda de altura. */}
          <div className="invisible">
            <BulkDataTable selected={page} />
          </div>
        </div>
      </FitWidth>
      {cursor}
    </div>
  )
}
