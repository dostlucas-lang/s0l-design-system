import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Pagination } from "@/components/ui/pagination"

import { Example, Scenario } from "../layout/doc"
import { ContainerFrame } from "../layout/schematic"
import { CommentList, Pages, Panel, TeamTable } from "./pagination-content"
import { InfiniteScrollDemo } from "./pagination-infinite-scroll-demo"
import { PagedTableDemo } from "./pagination-selection-demo"

// Regras de uso do Pagination. Figma: Documentações DS IB (Rascunho), seção
// Doc Pagination (node 514:2853).

function Scenarios({ children }: { children: ReactNode }) {
  return <div className="flex w-max flex-col gap-10">{children}</div>
}

// Exibição e ellipsis (node 535:26301) -----------------------------------

export function DisplayDoExample() {
  return (
    <Example
      kind="do"
      label="Três Paginations de 10 páginas, cada um com 7 itens entre as setas. Primeira página: 1 ativo, 2, 3, 4, 5, ellipsis, 10. Página do meio: 1, ellipsis, 4, 5 ativo, 6, ellipsis, 10. Última página: 1, ellipsis, 6, 7, 8, 9, 10 ativo"
    >
      <Scenarios>
        <Scenario title="Primeira página">
          <Pages page={1} />
        </Scenario>
        <Scenario title="Página do meio">
          <Pages page={5} />
        </Scenario>
        <Scenario title="Última página">
          <Pages page={10} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// O componente impede os três: as listas de páginas são passadas à mão. No
// board, o segundo é igual ao do Fazer (a página 1 ativa); aqui, a atual é a
// 7, escondida no ellipsis, para mostrar a regra.
export function DisplayDontExample() {
  return (
    <Example
      kind="dont"
      label="Três Paginations. Mais de 7 itens: as páginas 1 a 8, com a 1 ativa. Página atual escondida: 1, 2, 3, 4, 5, ellipsis, 10, sem nenhuma página ativa. Uma página só: as setas e apenas o número 1"
    >
      <Scenarios>
        <Scenario title="Mais de 7 itens">
          <Pages page={1} entries={[1, 2, 3, 4, 5, 6, 7, 8]} />
        </Scenario>
        <Scenario title="Página atual escondida">
          <Pages page={7} entries={[1, 2, 3, 4, 5, "ellipsis", 10]} />
        </Scenario>
        <Scenario title="Uma página só">
          <Pages page={1} pageCount={1} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Largura e responsividade (node 535:26334) ------------------------------

// O Simple não está no board: é o `Pagination` do componente, no tipo
// Buttons, que muda sozinho num contêiner de 328px (o Small pede 352px).
export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Dois contêineres. Small: num de 400px, o Pagination com botões pequenos, das páginas 1 a 10, numa linha só. Simple: num contêiner mais estreito, as setas e o texto Página 1, 1 a 5 de 50 itens"
    >
      <Scenarios>
        <Scenario title="Pouco espaço: Small">
          <ContainerFrame className="justify-center">
            <Pagination size="sm" page={1} pageCount={10} />
          </ContainerFrame>
        </Scenario>
        <Scenario title="Sem espaço para os botões: Simple">
          <ContainerFrame className="w-82 justify-center">
            <Pagination
              size="sm"
              page={1}
              pageCount={10}
              itemCount={50}
              pageSize={5}
            />
          </ContainerFrame>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois contêineres estreitos. Em duas linhas: o Pagination quebra, com parte das páginas e a seta de próximo na segunda linha. Sem as setas: só os números das páginas 1 a 10, sem os botões de anterior e próximo"
    >
      <Scenarios>
        <Scenario title="Em duas linhas">
          <ContainerFrame className="w-82 px-6">
            <Pages page={1} size="md" contentClassName="flex-wrap" />
          </ContainerFrame>
        </Scenario>
        <Scenario title="Sem as setas">
          <ContainerFrame className="w-82 justify-center">
            <Pages page={1} controls={false} />
          </ContainerFrame>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Filtros e seleção (node 535:26365) -------------------------------------

export function SelectionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: numa Table de pessoas com duas marcadas e a barra 2 selecionados, a mão clica na página 2 e volta à página 1. A barra continua com 2 selecionados, o Checkbox do cabeçalho segue indeterminado, e as duas pessoas continuam marcadas"
    >
      <PagedTableDemo preserve />
    </Example>
  )
}

export function SelectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação: a mesma Table com duas pessoas marcadas. Ao clicar na página 2, a barra de seleção some, e o Checkbox do cabeçalho fica desmarcado; de volta à página 1, ninguém está marcado, e a mão precisa marcar as duas pessoas de novo"
    >
      <PagedTableDemo preserve={false} />
    </Example>
  )
}

// Pagination ou Scroll infinito? (node 535:26674) ------------------------

// Nos dois tópicos de comparação, o board só mostra a Table com o Pagination
// no Fazer; o cenário do outro padrão, com uma lista de comentários, foi
// acrescentado, para cada regra ter exemplo.
export function InfiniteScrollDoExample() {
  return (
    <Example
      kind="do"
      label="Pagination: uma Table de pessoas, com áreas e acessos, e as páginas 1 a 10 embaixo. Scroll infinito, animado: uma lista de comentários rola até o fim, um Spinner aparece, e os próximos comentários entram na lista"
    >
      <Scenarios>
        <Scenario title="Pagination">
          <Panel plain>
            <TeamTable />
            <Pages page={1} />
          </Panel>
        </Scenario>
        <Scenario title="Scroll infinito">
          <InfiniteScrollDemo>
            {(count) => <CommentList count={count} />}
          </InfiniteScrollDemo>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function InfiniteScrollDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação: a mesma Table de pessoas, sem o Pagination, rola até o fim, um Spinner aparece, e mais linhas entram na Table"
    >
      <InfiniteScrollDemo plain>
        {(count) => <TeamTable rows={count} />}
      </InfiniteScrollDemo>
    </Example>
  )
}

// Pagination ou "Load more"? (node 535:26815) ----------------------------

const loadMore = (
  <Button variant="secondary" className="w-full">
    Carregar mais
  </Button>
)

export function LoadMoreDoExample() {
  return (
    <Example
      kind="do"
      label="Pagination: uma Table de pessoas, com áreas e acessos, e as páginas 1 a 10 embaixo. Load more: uma lista de comentários, com o botão Carregar mais embaixo"
    >
      <Scenarios>
        <Scenario title="Pagination">
          <Panel plain>
            <TeamTable />
            <Pages page={1} />
          </Panel>
        </Scenario>
        <Scenario title="Load more">
          <Panel>
            <CommentList />
            {loadMore}
          </Panel>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function LoadMoreDontExample() {
  return (
    <Example
      kind="dont"
      label="As funções trocadas. Load more: a Table de pessoas com o botão Carregar mais embaixo, sem o total de páginas. Pagination: a lista de comentários com as páginas 1 a 10 embaixo"
    >
      <Scenarios>
        <Scenario title="Load more">
          <Panel plain>
            <TeamTable />
            {loadMore}
          </Panel>
        </Scenario>
        <Scenario title="Pagination">
          <Panel>
            <CommentList />
            <Pages page={1} />
          </Panel>
        </Scenario>
      </Scenarios>
    </Example>
  )
}
