import type { ReactNode } from "react"
import { Search01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { DataTableHeader } from "@/components/ui/data-table"
import { cn } from "@/lib/utils"

import { AnnotationNumber, Example } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import {
  ComposedDataTable,
  exportList,
  importList,
  invite,
  team,
  TeamDataTable,
} from "./data-table-content"
import { Empty } from "./empty-state-content"
import { download, remove } from "./table-content"

// Exemplos das propriedades do Data Table: nenhuma tem tópico no board; os
// textos foram propostos e aprovados pela pessoa.

/** Itens largos numerados: o número em cima, a 24px, e 40px entre eles. */
function Numbered({
  items,
  className,
}: {
  items: ReactNode[]
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-10", className)}>
      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-6">
          <AnnotationNumber number={index + 1} />
          {item}
        </div>
      ))}
    </div>
  )
}

/** A lista ainda sem itens, com a ação para criar o primeiro. */
export const TeamEmpty = () => (
  <Empty
    icon={UserGroupIcon}
    title="Nenhuma pessoa na equipe"
    description="As pessoas convidadas aparecem aqui."
    actions={<Button>Convidar pessoa</Button>}
  />
)

/** A busca sem resultados, com os textos padrão do componente. */
export const NoResults = () => (
  <Empty
    icon={Search01Icon}
    title="Nenhum resultado encontrado"
    description="Tente buscar com outro termo."
    actions={<Button>Limpar busca</Button>}
  />
)

// Sem a Pagination: ela não muda entre os estados.
export function DataTableStatesExample() {
  const props = {
    className: "w-100",
    showPagination: false,
    moreActions: [invite],
  }
  return (
    <Example label="O Data Table Equipe em cinco estados. 1. Default: o título, a busca e a Table com três pessoas; 2. Com seleção: duas pessoas marcadas e a barra 2 selecionados acima da Table; 3. Loading: as células em Skeletons; 4. Sem resultados: a busca por Marina e o Empty State Nenhum resultado encontrado, com o botão Limpar busca; 5. Sem itens: o Empty State Nenhuma pessoa na equipe, com o botão Convidar pessoa">
      <Numbered
        items={[
          <TeamDataTable key="default" {...props} />,
          <TeamDataTable
            key="selection"
            {...props}
            defaultSelectedRows={[team[0].name, team[1].name]}
            bulkActions={[remove, download]}
          />,
          <TeamDataTable key="loading" {...props} loading />,
          <ComposedDataTable
            key="no-results"
            header={{ searchValue: "Marina", moreActions: [invite] }}
            empty={<NoResults />}
          />,
          <TeamDataTable
            key="empty"
            {...props}
            rows={[]}
            emptyState={<TeamEmpty />}
          />,
        ]}
      />
    </Example>
  )
}

// Os três tipos na largura de desktop (900px) e, por último, a versão de
// smartphone (360px), em que o próprio Header guarda todas as ações no menu.
// Cada Header é reduzido sozinho; os números ficam no tamanho real.
export function DataTableHeaderActionsExample() {
  const props = { title: "Equipe", showSearch: false, className: "w-225" }
  const headers = [
    <DataTableHeader
      key="secondary"
      {...props}
      actions={[invite, exportList]}
    />,
    <DataTableHeader
      key="primary"
      {...props}
      actions={[invite, exportList]}
      primary
    />,
    <DataTableHeader
      key="more"
      {...props}
      actions={[invite]}
      moreActions={[exportList, importList]}
    />,
    <DataTableHeader
      key="smartphone"
      {...props}
      className="w-90"
      actions={[invite]}
      moreActions={[exportList, importList]}
    />,
  ]
  return (
    <Example label="Quatro Headers com o título Equipe. Em largura de desktop: 1. Secondary: os botões Exportar e Convidar, com o mesmo peso; 2. Primary: Convidar em destaque; 3. More Actions: o botão Convidar e o menu Mais ações. Em largura de smartphone: 4. More Actions em telas pequenas: só o menu Mais ações">
      <Numbered
        className="w-full max-w-max"
        items={headers.map((header) => (
          <FitWidth key={header.key}>{header}</FitWidth>
        ))}
      />
    </Example>
  )
}
