import type { ReactNode } from "react"
import {
  Calendar03Icon,
  ChartHistogramIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Coffee01Icon,
  FavouriteIcon,
  Folder01Icon,
  Moon02Icon,
  Notification01Icon,
  StarIcon,
  Task01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import type { IconSvgElement } from "@/components/ui/icon"
import { ListItem } from "@/components/ui/list-item"
import { Tile } from "@/components/ui/tile"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { MiniChrome, PartTip } from "../layout/schematic"
import { SwipeLoop } from "../layout/swipe-loop"
import { TileActionDemo } from "./tile-action-demo"
import { shortcuts, Tiles } from "./tile-content"

// Regras de uso do Tile. Figma: Documentações DS IB (Rascunho), node 522:334, e
// Documentações DS APP (Rascunho), node 2230:5772.

// Ícones (nodes 518:421 e 2227:2956) ------------------------------------------

const three = shortcuts.slice(0, 3)
const [files, agenda, messages] = three

export function IconsDoExample() {
  return (
    <Example
      kind="do"
      label="Três Tiles, cada um com um ícone ligado à label: Arquivos, com um arquivo; Agenda, com um calendário; Mensagens, com um balão de conversa"
    >
      <div className="flex gap-6">
        <Tiles items={three} />
      </div>
    </Example>
  )
}

export function IconsDontExample() {
  return (
    <Example
      kind="dont"
      label="Três erros. Tile sem ícone: Arquivos, Agenda e Mensagens só com a label. Ícones sem relação com o assunto: Arquivos com um coração, Agenda com uma estrela e Mensagens com uma xícara de café. Ícones diferentes para o mesmo propósito: dois Tiles Agenda, um com um calendário e outro com um relógio"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Tile sem ícone">
          {/* O componente sempre tem ícone: aqui, escondido por classe. */}
          <div className="flex gap-6 [&_[data-slot=tile-icon]]:hidden [&_[data-slot=tile-surface]]:justify-center">
            <Tiles items={three} />
          </div>
        </Scenario>
        <Scenario title="Ícones sem relação com o assunto">
          <div className="flex gap-6">
            <Tiles
              items={[
                { ...files, icon: FavouriteIcon },
                { ...agenda, icon: StarIcon },
                { ...messages, icon: Coffee01Icon },
              ]}
            />
          </div>
        </Scenario>
        <Scenario title="Ícones diferentes para o mesmo propósito">
          <div className="flex gap-6">
            <Tiles items={[agenda, { ...agenda, icon: Clock01Icon }]} />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Label e transbordo (nodes 518:827 e 2227:4161) ------------------------------
// As 2 linhas e a truncagem são do componente, que mostra o texto inteiro no
// tooltip do navegador (`title`), desenhado aqui com um Tooltip parado. O Não
// fazer tira cada regra por classe. "Relatórios de movimentação" virou
// "Relatórios de vendas da equipe".

const LONG_LABEL = "Relatórios de vendas da equipe"
/** No Medium, "desempenho" não cabe no resto da linha: a quebra parte a palavra. */
const BROKEN_LABEL = "Relatórios de desempenho"

/** O Tile com a label longa e a mão parada sobre ele. */
function HoveredLongTile() {
  return (
    <div className="relative w-fit">
      <Tile icon={ChartHistogramIcon} label={LONG_LABEL} data-force-hover="" />
      <Cursor className="absolute top-20 left-19" />
    </div>
  )
}

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois cenários. Até 2 linhas: os Tiles Agenda, com uma linha, e Nova reunião, com duas. Truncada, com Tooltip: o Tile ${LONG_LABEL}, com a label cortada com reticências na segunda linha, o cursor sobre ele e o texto inteiro num Tooltip`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Até 2 linhas">
          <div className="flex gap-6">
            <Tile {...agenda} />
            <Tile icon={Calendar03Icon} label="Nova reunião" />
          </div>
        </Scenario>
        <Scenario title="Truncada, com Tooltip">
          {/* pt-12 e px-16: o Tooltip de uma linha, mais largo que o Tile. */}
          <PartTip
            selector="[data-slot=tile]"
            tip={LONG_LABEL}
            className="w-fit px-16 pt-12"
          >
            <HoveredLongTile />
          </PartTip>
        </Scenario>
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Três erros. Mais de 2 linhas: a label ${LONG_LABEL} em três linhas, com o Tile mais alto. Quebra no meio da palavra: em ${BROKEN_LABEL}, a palavra desempenho partida entre duas linhas. Sem Tooltip: a label ${LONG_LABEL} cortada com reticências, com o cursor sobre ela e sem o texto inteiro`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Mais de 2 linhas">
          <Tile
            icon={ChartHistogramIcon}
            label={LONG_LABEL}
            className={cn(NO_LIMIT, TALL)}
          />
        </Scenario>
        <Scenario title="Quebra no meio da palavra">
          <Tile
            icon={ChartHistogramIcon}
            label={BROKEN_LABEL}
            className={cn(
              NO_LIMIT,
              TALL,
              "[&_[data-slot=tile-label]]:break-all"
            )}
          />
        </Scenario>
        <Scenario title="Sem Tooltip">
          <HoveredLongTile />
        </Scenario>
      </div>
    </Example>
  )
}

const NO_LIMIT = "[&_[data-slot=tile-label]]:line-clamp-none"
const TALL =
  "[&_[data-slot=tile-surface]]:h-auto [&_[data-slot=tile-surface]]:min-h-24 [&_[data-slot=tile-surface]]:gap-3"

// Navegação e ação (nodes 518:917 e 2227:4210) --------------------------------

export function ActionDoExample() {
  return (
    <Example
      kind="do"
      label="Uma tela inicial com os Tiles Agenda, Arquivos e Exportar. O cursor clica em Agenda e a página Agenda abre, com dois compromissos; clica em Voltar e a tela inicial volta; depois clica em Exportar e um Toast avisa: Relatório exportado"
    >
      <TileActionDemo />
    </Example>
  )
}

/**
 * Tiles com um deles marcado como ativo. O componente não tem esse estado: a
 * borda e as cores de destaque são só do Não fazer, por classe.
 */
function ActiveTiles({
  items,
  active,
}: {
  items: { label: string; icon: IconSvgElement }[]
  active: number
}) {
  return (
    <div className="flex gap-6">
      {items.map((item, i) => (
        <Tile
          key={item.label}
          {...item}
          className={
            i === active
              ? "[&_[data-slot=tile-icon]]:text-text-accent-standard [&_[data-slot=tile-label]]:text-text-accent-standard [&_[data-slot=tile-surface]]:inset-ring-2 [&_[data-slot=tile-surface]]:inset-ring-border-accent-strong"
              : undefined
          }
        />
      ))}
    </div>
  )
}

// O board tem um cenário só (um Tile ativo entre três); aqui, um para cada
// regra. A seleção persistente aparece nos três.
export function ActionDontExample() {
  return (
    <Example
      kind="dont"
      label="Três erros, todos com um Tile marcado como ativo, com borda e texto na cor de destaque. Tile como Toggle: Modo escuro, ativo, e Alertas, inativo. Tile como Tabs: Resumo, ativo, Tarefas e Arquivos, com o conteúdo do Resumo embaixo. Tile como filtro: Pendentes, ativo, e Concluídas, com a lista de tarefas pendentes embaixo"
    >
      <div className="flex w-84 flex-col gap-10">
        <Scenario title="Tile como Toggle">
          <ActiveTiles
            active={0}
            items={[
              { label: "Modo escuro", icon: Moon02Icon },
              { label: "Alertas", icon: Notification01Icon },
            ]}
          />
        </Scenario>
        <Scenario title="Tile como Tabs">
          <div className="flex flex-col gap-4">
            <ActiveTiles
              active={0}
              items={[
                { label: "Resumo", icon: ChartHistogramIcon },
                { label: "Tarefas", icon: Task01Icon },
                { label: "Arquivos", icon: Folder01Icon },
              ]}
            />
            <p className="text-body-medium text-text-primary">
              O projeto está em andamento, com 12 tarefas abertas.
            </p>
          </div>
        </Scenario>
        <Scenario title="Tile como filtro">
          <div className="flex flex-col gap-4">
            <ActiveTiles
              active={0}
              items={[
                { label: "Pendentes", icon: Clock01Icon },
                { label: "Concluídas", icon: CheckmarkCircle02Icon },
              ]}
            />
            <div className="flex flex-col">
              <ListItem
                type="divider"
                label="Revisar contrato"
                description="Pendente"
              />
              <ListItem
                type="divider"
                label="Publicar relatório"
                description="Pendente"
              />
            </div>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Organização em tela (nodes 518:877 e 2227:4259) -----------------------------
// A posição na página é o esqueleto do board do IB, sem a barra lateral; a
// rolagem e o grid são do APP, com os Tiles reais.

/** Um Tile em miniatura (36px, como no board). */
const MiniTile = () => (
  <span className="size-9 shrink-0 rounded-sm bg-gray-300" />
)

const miniTiles = (count: number) =>
  Array.from({ length: count }, (_, i) => <MiniTile key={i} />)

/** Um título de seção em miniatura. */
const MiniTitle = ({ className }: { className?: string }) => (
  <span className={cn("block h-1 rounded-[2px] bg-gray-300", className)} />
)

/** A tabela em miniatura, à direita dos Tiles do meio da página. */
function MiniTable() {
  return (
    <div className="flex flex-col">
      {[0, 1, 2, 3, 4].map((row) => (
        <span
          key={row}
          className={cn(
            "grid h-4 grid-cols-3 items-center px-1",
            row === 0 ? "bg-gray-100" : "border-b border-gray-100"
          )}
        >
          {[0, 1, 2].map((cell) => (
            <span key={cell} className="h-1 w-6 rounded-[2px] bg-gray-200" />
          ))}
        </span>
      ))}
    </div>
  )
}

/**
 * A página inicial em miniatura (360px): os Tiles do topo (`top`) e, no meio do
 * conteúdo, um bloco de Tiles (`middle`) ao lado de uma tabela.
 */
function TilePage({ top, middle }: { top: ReactNode; middle: ReactNode }) {
  return (
    <div className="flex w-90 flex-col overflow-hidden rounded-[6px] border border-gray-200 bg-background-primary">
      <MiniChrome />
      <div className="flex flex-col gap-4 px-5 pt-3 pb-5">
        <div className="flex flex-col gap-2.5">
          <span className="h-1.5 w-14 rounded-[2px] bg-gray-300" />
          {top}
        </div>
        <div className="grid grid-cols-[120px_1fr] gap-6">
          <div className="flex min-w-0 flex-col gap-2">
            <MiniTitle className="w-11" />
            {middle}
          </div>
          <div className="flex flex-col gap-2">
            <MiniTitle className="w-10" />
            <MiniTable />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Os Tiles do topo numa linha só, que rola: o último aparece cortado. */
const topRow = (
  <div data-part="top" className="flex gap-1.5 overflow-hidden">
    {miniTiles(9)}
  </div>
)

/** O contorno roxo de um grupo de Tiles (cor de anotação, não é token). */
const MARKED =
  "[&_[data-part]]:outline [&_[data-part]]:outline-[#9747ff] [&_[data-part]]:outline-offset-2"

/** Uma legenda com a linha até o grupo de Tiles. */
function AreaLabel({
  children,
  length,
  below = false,
  className,
}: {
  children: ReactNode
  /** O comprimento da linha, da legenda até o contorno do grupo. */
  length: number
  below?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        "absolute flex -translate-x-1/2 items-center gap-1 text-body-medium whitespace-nowrap text-[#9747ff]",
        below ? "bottom-0 flex-col-reverse" : "top-0 flex-col",
        className
      )}
    >
      {children}
      <span className="w-px bg-[#9747ff]" style={{ height: length }} />
    </span>
  )
}

const SCROLLER =
  "-mx-5 flex gap-6 overflow-x-auto px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"

export function LayoutDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários. Posição na página: um esqueleto de página com uma linha de Tiles no topo da página e um bloco de Tiles, em duas linhas de três, em meio ao conteúdo, ao lado de uma tabela. Rolagem horizontal: cinco Tiles numa tela de celular, Arquivos, Agenda, Mensagens, Relatórios e Equipe, que o dedo arrasta até o último e de volta. Grid: a seção Biblioteca com os Tiles Imagens e Projetos lado a lado"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Posição na página">
          <div className={cn("relative py-10", MARKED)}>
            <TilePage
              top={topRow}
              middle={
                <div data-part="middle" className="grid grid-cols-3 gap-1.5">
                  {miniTiles(6)}
                </div>
              }
            />
            {/* As linhas passam pela página até o contorno de cada grupo. */}
            <AreaLabel length={71} className="left-1/2">
              Tiles no topo da página
            </AreaLabel>
            <AreaLabel
              below
              length={30}
              className="left-0 translate-x-0 items-start [&>span]:ml-20"
            >
              Tiles em meio ao conteúdo
            </AreaLabel>
          </div>
        </Scenario>
        <Scenario title="Rolagem horizontal">
          <SwipeLoop row="[data-row]">
            <div data-row="" className={SCROLLER}>
              <Tiles items={shortcuts.slice(0, 5)} />
            </div>
          </SwipeLoop>
        </Scenario>
        <Scenario title="Grid">
          <div className="flex flex-col gap-4 bg-background-primary p-5">
            <p className="text-heading-small text-text-primary">Biblioteca</p>
            <LargeGrid items={shortcuts.slice(5, 7)} />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

/** Tiles Large em duas colunas de 144px, a largura máxima deles. */
function LargeGrid({ items }: { items: typeof shortcuts }) {
  return (
    <div className="grid grid-cols-[repeat(2,144px)] gap-6">
      <Tiles items={items} size="lg" className="w-full" />
    </div>
  )
}

export function LayoutDontExample() {
  return (
    <Example
      kind="dont"
      label="Três erros. Quebra de linha no topo: o esqueleto da página com os Tiles do topo em duas linhas. Rolagem em meio ao conteúdo: o bloco de Tiles do meio da página numa linha só, cortada, com uma barra de rolagem. Grid com muitos Tiles: oito Tiles em quatro linhas de dois, ocupando a tela de celular inteira"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Quebra de linha no topo">
          <TilePage
            top={<div className="flex flex-wrap gap-1.5">{miniTiles(11)}</div>}
            middle={
              <div className="grid grid-cols-3 gap-1.5">{miniTiles(6)}</div>
            }
          />
        </Scenario>
        <Scenario title="Rolagem em meio ao conteúdo">
          <TilePage
            top={topRow}
            middle={
              <div className="flex flex-col gap-1.5">
                {/* O deslocamento corta o primeiro e o último, como no meio
                    da rolagem. */}
                <div className="flex gap-1.5 overflow-hidden *:-translate-x-5">
                  {miniTiles(5)}
                </div>
                <span className="flex h-1 rounded-full bg-gray-100">
                  <span className="ml-3 w-14 rounded-full bg-gray-400" />
                </span>
              </div>
            }
          />
        </Scenario>
        <Scenario title="Grid com muitos Tiles">
          <div className="bg-background-primary p-5">
            <LargeGrid items={shortcuts} />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}
