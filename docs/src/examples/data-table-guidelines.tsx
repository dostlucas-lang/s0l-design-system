import type { ReactNode } from "react"

import { Pagination } from "@/components/ui/pagination"
import type { TableAction } from "@/components/ui/table"

import { Example, Scenario } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import {
  ComposedDataTable,
  desktopBar,
  desktopFooter,
  desktopHeader,
  exportList,
  importList,
  invite,
  SEARCH,
  team,
  TeamDataTable,
} from "./data-table-content"
import { SearchDemo } from "./data-table-search-demo"
import { BulkDataTable, BulkSelectionDemo } from "./data-table-selection-demo"
import { NoResults, TeamEmpty } from "./data-table-variants"
import { download, edit, remove } from "./table-content"

// Exemplos das regras de uso do Data Table. Elas não estão no board: os textos
// foram propostos e aprovados pela pessoa. "Table ou Data Table?" vem da página
// da Table.

function Scenarios({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-10">{children}</div>
}

const twoSelected = [team[0].name, team[1].name]

// Busca ----------------------------------------------------------------------

export function SearchDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Data Table Equipe, com 24 pessoas e o placeholder Buscar por nome ou e-mail: a mão clica no campo de busca, souza é digitado e a Table mostra Carla, Lucas e Yasmin Souza, de páginas diferentes, com 1 a 3 de 3 itens. A mão clica no X, e a lista volta à primeira página, com 1 a 5 de 24 itens"
    >
      <SearchDemo />
    </Example>
  )
}

export function SearchDontExample() {
  return (
    <Example
      kind="dont"
      label={`O Data Table Equipe com o campo ${SEARCH} e só três pessoas`}
    >
      <TeamDataTable className="w-100" showPagination={false} />
    </Example>
  )
}

// Ações do Header ------------------------------------------------------------

// O Data Table de desktop inteiro (900px), reduzido de uma vez: o cabeçalho e a
// tabela ficam na mesma proporção, igual no Fazer e no Não fazer.

export function HeaderActionsDoExample() {
  return (
    <Example
      kind="do"
      label="O Data Table Equipe com Convidar em destaque no Header, ao lado de Importar, Exportar e do menu Mais ações. Cada linha tem o próprio menu de ações"
    >
      <ComposedDataTable
        className="w-225"
        header={{
          showSearch: false,
          actions: [invite, exportList, importList],
          moreActions: [edit],
          primary: true,
        }}
      />
    </Example>
  )
}

export function HeaderActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Ação de uma linha: o botão Editar Adriana no Header, e as linhas sem ações. Ação que depende de seleção: duas pessoas marcadas e o botão Excluir selecionados no Header, sem a Bulk Action Bar"
    >
      <div className="flex w-full max-w-max flex-col gap-10">
        <Scenario title="Ação de uma linha">
          <FitWidth>
            <ComposedDataTable
              className="w-225"
              header={{
                showSearch: false,
                actions: [{ ...edit, label: "Editar Adriana" }],
              }}
              rowActions={false}
            />
          </FitWidth>
        </Scenario>
        <Scenario title="Ação que depende de seleção">
          <FitWidth>
            <ComposedDataTable
              className="w-225"
              header={{
                showSearch: false,
                actions: [{ ...remove, label: "Excluir selecionados" }],
              }}
              selected={twoSelected}
            />
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

// Ações em lote --------------------------------------------------------------

export function BulkActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Data Table Equipe em largura de desktop: a mão marca Adriana Cunha e a barra 1 selecionado aparece acima da Table, com Selecionar página, Selecionar lista, Baixar e Excluir; clica em Selecionar página, com 5 selecionados, depois em Selecionar lista, com 24 selecionados, e limpa a seleção, o que fecha a barra"
    >
      <BulkSelectionDemo />
    </Example>
  )
}

export function BulkActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Data Table com Adriana Cunha e Bruno Oliveira marcados e nenhuma barra de ações acima da Table"
    >
      <div className="w-full max-w-225">
        <FitWidth>
          <BulkDataTable selected={twoSelected} showActionBar={false} />
        </FitWidth>
      </div>
    </Example>
  )
}

// Paginação ------------------------------------------------------------------

// Do board enviado pela pessoa, que só tem a tela pequena; a grande foi pedida
// por ela. Cada cenário mostra só as três primeiras linhas da página, como no
// board. "≤ 10 linhas" dizia "1 a 10 de 100 itens" nele; aqui, a contagem é a da
// lista. Com uma página só, o componente esconde a navegação: o Não fazer a põe
// à mão.
const titleOnly = { showSearch: false }
const withoutCount =
  "[&_[data-slot=pagination-item]:has([data-slot=pagination-summary])]:hidden [&_[data-slot=data-table-pagination]>div_p]:hidden"

export function PaginationDoExample() {
  return (
    <Example
      kind="do"
      label="O Data Table Equipe em duas telas, com até 10 linhas e com mais de 10. Tela grande, até 10 linhas: no rodapé, Exibindo 1 a 3 de 3 itens e o campo 10 linhas por página, sem setas nem botões de página; mais de 10 linhas: Exibindo 1 a 10 de 24 itens, o campo e, à direita, as setas e os botões 1, 2 e 3. Tela pequena, até 10 linhas: só a contagem Página 1, 1 a 3 de 3 itens; mais de 10 linhas: a contagem Página 1, 1 a 10 de 24 itens entre as duas setas"
    >
      <div className="flex w-full max-w-max flex-col gap-10">
        <Scenario title="Tela grande, ≤ 10 linhas">
          <FitWidth>
            <ComposedDataTable
              className="w-225"
              header={titleOnly}
              pagination={3}
            />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela grande, > 10 linhas">
          <FitWidth>
            <ComposedDataTable
              className="w-225"
              header={titleOnly}
              pagination={24}
            />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena, ≤ 10 linhas">
          <FitWidth>
            <ComposedDataTable
              className="w-90"
              header={titleOnly}
              pagination={3}
            />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena, > 10 linhas">
          <FitWidth>
            <ComposedDataTable
              className="w-90"
              header={titleOnly}
              pagination={24}
            />
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

export function PaginationDontExample() {
  return (
    <Example
      kind="dont"
      label="O Data Table Equipe em duas telas. Navegação com uma página: três pessoas e, no rodapé, a contagem 1 a 3 de 3 itens com as duas setas desabilitadas e, na tela grande, o botão da página 1. Contagem oculta: na tela grande, só o campo 10 linhas por página, as setas e os botões 1, 2 e 3; na pequena, só as duas setas"
    >
      <div className="flex w-full max-w-max flex-col gap-10">
        <Scenario title="Tela grande, navegação com uma página">
          <FitWidth>
            <div className="relative">
              <ComposedDataTable
                className="w-225"
                header={titleOnly}
                pagination={3}
              />
              <Pagination
                page={1}
                pageCount={1}
                className="absolute right-0 bottom-0"
              />
            </div>
          </FitWidth>
        </Scenario>
        <Scenario title="Tela grande, contagem oculta">
          <FitWidth>
            <ComposedDataTable
              className={`w-225 ${withoutCount}`}
              header={titleOnly}
              pagination={24}
            />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena, navegação com uma página">
          <FitWidth>
            <div className="flex flex-col gap-6">
              <ComposedDataTable className="w-90" header={titleOnly} />
              <Pagination
                type="simple"
                page={1}
                pageCount={1}
                itemCount={3}
                pageSize={10}
                className="justify-center"
              />
            </div>
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena, contagem oculta">
          <FitWidth>
            <ComposedDataTable
              className={`w-90 ${withoutCount}`}
              header={titleOnly}
              pagination={24}
            />
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

// Lista vazia ----------------------------------------------------------------

export function EmptyDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários do Data Table Equipe. Lista sem itens: Nenhuma pessoa na equipe, as pessoas convidadas aparecem aqui, com o botão Convidar pessoa. Busca sem resultados: Marina no campo e Nenhum resultado encontrado, com o botão Limpar busca"
    >
      <Scenarios>
        <Scenario title="Lista sem itens">
          <TeamDataTable
            className="w-100"
            rows={[]}
            showSearch={false}
            showPagination={false}
            emptyState={<TeamEmpty />}
          />
        </Scenario>
        <Scenario title="Busca sem resultados">
          <ComposedDataTable
            header={{ searchValue: "Marina" }}
            empty={<NoResults />}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// "Tente buscar com outro termo" é o Empty State padrão do componente, também
// quando a lista não tem itens: quem usa passa o `emptyState`.
export function EmptyDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários do Data Table Equipe. Só o cabeçalho: os títulos Pessoa e E-mail e nada abaixo. Outra busca numa lista sem itens: Nenhum resultado encontrado, tente buscar com outro termo, com o campo de busca vazio"
    >
      <Scenarios>
        <Scenario title="Só o cabeçalho">
          <ComposedDataTable header={{ showSearch: false }} rows={[]} />
        </Scenario>
        <Scenario title="Outra busca numa lista sem itens">
          <TeamDataTable className="w-100" rows={[]} showPagination={false} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Responsividade -------------------------------------------------------------

const responsive = {
  rows: team,
  pageSizeOptions: [5, 10, 20],
  actions: [invite, exportList, importList] as TableAction[],
  actionsPrimary: true,
  defaultSelectedRows: twoSelected,
  bulkActions: [remove, download] as TableAction[],
}

// As duas larguras são do componente, sem ajuste: 900px, com os 896px da
// regra dentro da borda da Bulk Action Bar, e 360px.
export function ResponsiveDoExample() {
  return (
    <Example
      kind="do"
      label="O mesmo Data Table, com duas pessoas selecionadas, em duas telas. Tela grande: Convidar, Exportar e Importar no Header; Selecionar página, Selecionar lista, Excluir e Baixar na barra; e, no rodapé, Exibindo 1 a 5 de 24 itens, o campo 5 linhas por página e os botões das páginas. Tela pequena: o Header só com o menu Mais ações, a barra com Excluir e Baixar em ícones e o menu, e o rodapé só com a Pagination Simple, Página 1, 1 a 5 de 24 itens"
    >
      <div className="flex w-full max-w-max flex-col gap-10">
        <Scenario title="Tela grande">
          <FitWidth>
            <TeamDataTable {...responsive} className="w-225" />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena">
          <FitWidth>
            <TeamDataTable {...responsive} className="w-90" />
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

export function ResponsiveDontExample() {
  const wrapped =
    "[&_[data-slot=data-table-actions]]:shrink [&_[data-slot=data-table-actions]]:flex-wrap [&_[data-slot=data-table-actions]]:justify-end"
  return (
    <Example
      kind="dont"
      label="O Data Table numa tela pequena com tudo visível: no Header e na barra 2 selecionados, os botões quebram em várias linhas e empurram a Table para baixo; no rodapé, a contagem, o campo de linhas por página e a paginação ocupam três linhas"
    >
      <ComposedDataTable
        className={`w-90 ${desktopFooter}`}
        pagination={24}
        header={{
          actions: responsive.actions,
          primary: true,
          className: `${desktopHeader} ${wrapped}`,
        }}
        bar={{
          actions: responsive.bulkActions,
          pageRowCount: 3,
          rowCount: 24,
          className: `${desktopBar} ${wrapped} [&_p+div]:flex-wrap`,
        }}
        selected={twoSelected}
      />
    </Example>
  )
}
