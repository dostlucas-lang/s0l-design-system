import type { ReactNode } from "react"
import {
  ArrowRight02Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { HugeiconsIcon } from "@/components/ui/icon"
import {
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationRoot,
  PaginationSummary,
} from "@/components/ui/pagination"
import {
  Table,
  type TableAction,
  type TableActionsType,
  TableBody,
  TableCell,
  TableCellActions,
  TableCellSelection,
  TableHead,
  TableHeader,
  TableRow,
  type TableSort,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import {
  AnnotationLabel,
  AnnotationNumber,
  Example,
  Scenario,
} from "../layout/doc"
import { PartTip } from "../layout/schematic"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import { CommentList } from "./pagination-content"
import { PagedTableDemo } from "./pagination-selection-demo"
import { team } from "./data-table-content"
import {
  download,
  duplicate,
  edit,
  people,
  PeopleList,
  PeopleTable,
  remove,
  TablePanel,
} from "./table-content"
import { TableSortDemo } from "./table-sort-demo"
import { ScrollingTable } from "./table-variants"

// Exemplos das regras de uso da Table. Figma: Documentações DS IB (Rascunho),
// seção Doc da Table (node 1098:14394). O conteúdo está em table-content.tsx.

function Scenarios({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-10">{children}</div>
}

const noop = () => {}

const More = () => (
  <Button variant="ghost" iconOnly aria-label="Mais ações">
    <HugeiconsIcon icon={MoreHorizontalIcon} />
  </Button>
)

// Table ou Data Table? (node 1098:14295) --------------------------------------
// O Data Table é o componente real; na largura do box, ele usa a versão Mobile
// do Header e da barra de ações.

export function TableOrDataTableExample() {
  return (
    <Example label="1. Table: só as linhas e colunas da equipe, com seleção e ações. 2. Data Table: o título Equipe, a busca, a barra 2 selecionados, a mesma Table com duas linhas marcadas e a Pagination embaixo">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={1} />
          <TablePanel>
            <PeopleTable />
          </TablePanel>
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={2} />
          <TablePanel>
            <DataTable
              title="Equipe"
              // Mais de uma página: com uma só, a Pagination perde as setas.
              rows={team}
              pageSizeOptions={[3, 10, 20]}
              getRowId={(person) => person.name}
              defaultSelectedRows={[people[0].name, people[1].name]}
              moreActions={[download]}
              bulkMoreActions={[remove]}
              rowActionsType="hidden-actions"
              rowActions={() => [edit, remove]}
              columns={[
                {
                  key: "name",
                  title: "Pessoa",
                  value: (person) => person.name,
                  type: "with-description",
                  cell: (person) => ({ description: person.area }),
                },
                {
                  key: "email",
                  title: "E-mail",
                  value: (person) => person.email,
                },
              ]}
            />
          </TablePanel>
        </div>
      </div>
    </Example>
  )
}

// Ordenação (node 1098:14294) ------------------------------------------------

export function SortDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: a Table da equipe, com as colunas Pessoa e Acessos ordenáveis. A mão clica na célula Pessoa, a seta aponta para cima e a ordem dos nomes inverte; clica de novo, a seta volta para baixo e a ordem também. Depois clica em Acessos, que passa a ordenar as linhas, e volta para Pessoa"
    >
      <TableSortDemo />
    </Example>
  )
}

/** A Table com a seta de cada coluna fixa, inclusive as que o componente impede. */
function SortTable({
  name = "none",
  email = "none",
  actions,
}: {
  name?: TableSort
  email?: TableSort
  /** Ordenação na coluna de ações. */
  actions?: TableSort
}) {
  return (
    <TablePanel>
      <Table caption="Equipe" selectable>
        <TableHeader>
          <TableRow>
            <TableHead sortable sort={name}>
              Pessoa
            </TableHead>
            <TableHead sortable sort={email}>
              E-mail
            </TableHead>
            <TableHead
              width={actions ? 100 : 69}
              sortable={Boolean(actions)}
              sort={actions}
            >
              {actions ? "Ações" : <span className="sr-only">Ações</span>}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map((person) => (
            <TableRow key={person.name} value={person.name}>
              <TableCell type="with-description" description={person.area}>
                {person.name}
              </TableCell>
              <TableCell>{person.email}</TableCell>
              <TableCellActions>
                <More />
              </TableCellActions>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

const sortIcon: TapArea[] = [
  { selector: "thead th:nth-child(2) svg", cursor: { x: 0.6, y: 0.6 } },
]

export function SortDontExample() {
  return (
    <Example
      kind="dont"
      label="Quatro cenários da Table da equipe. Ordenação em coluna irrelevante: a seta ativa está na coluna Ações. Estado de ordenação oculto: as setas de Pessoa e E-mail estão apagadas. Ordenação em mais de uma coluna: as duas setas estão ativas. Área de clique reduzida: só a seta de Pessoa é clicável, com a mão sobre ela"
    >
      <Scenarios>
        <Scenario title="Ordenação em coluna irrelevante">
          <SortTable actions="ascending" />
        </Scenario>
        <Scenario title="Estado de ordenação oculto">
          <SortTable />
        </Scenario>
        <Scenario title="Ordenação em mais de uma coluna">
          <SortTable name="ascending" email="ascending" />
        </Scenario>
        <Scenario title="Área de clique reduzida">
          <TapAreas areas={sortIcon}>
            <SortTable name="ascending" />
          </TapAreas>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Seleção (node 1098:14518) --------------------------------------------------
// A animação é a da página do Pagination (Filtros e seleção), com a barra de
// ações do Data Table. Na seleção única, só a linha marcada responde, como no
// List Item; no board, há duas marcadas.

export function SelectionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: uma Table paginada, com Adriana Cunha e Bruno Oliveira marcados, o Checkbox do cabeçalho indeterminado e a barra 2 selecionados. A mão avança para a página 2, a barra e o Checkbox do cabeçalho continuam iguais, e ao voltar para a página 1 as duas pessoas seguem marcadas"
    >
      <PagedTableDemo preserve />
    </Example>
  )
}

function SingleCheckboxTable() {
  return (
    <TablePanel>
      <Table caption="Equipe" actions="hidden-actions">
        <TableHeader>
          <TableRow>
            <TableCellSelection
              title
              label="Selecionar"
              indeterminate
              disabled
            />
            <TableHead>Pessoa</TableHead>
            <TableHead>E-mail</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map((person, index) => (
            <TableRow key={person.name} actions={[edit, remove]}>
              <TableCellSelection
                label={person.name}
                checked={index === 0}
                disabled={index > 0}
              />
              <TableCell type="with-description" description={person.area}>
                {person.name}
              </TableCell>
              <TableCell>{person.email}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

export function SelectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Seleção única com Checkbox: só Adriana Cunha pode ser marcada, e os outros Checkboxes ficam desabilitados. Apagar seleção ao navegar, animado: a mão avança para a página 2, a barra 2 selecionados some e, ao voltar para a página 1, as duas pessoas aparecem desmarcadas"
    >
      <Scenarios>
        <Scenario title="Seleção única com Checkbox">
          <SingleCheckboxTable />
        </Scenario>
        <Scenario title="Apagar seleção ao navegar">
          <PagedTableDemo preserve={false} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Área de interação (node 1098:14565) ----------------------------------------
// No board, "Áreas de clique", com o clique, uma seta e o resultado numa
// etiqueta; aqui, o resultado é o título de cada cenário, como no List Item.

const selection: TapArea = { selector: "[data-slot=table-cell-selection]" }
const content: TapArea[] = [
  {
    selector: "[data-slot=table-cell]:nth-child(2)",
    cursor: { x: 0.92, y: 0.7 },
  },
  { selector: "[data-slot=table-cell]:nth-child(3)" },
]
const actionsArea: TapArea = { selector: "[data-slot=table-cell-actions]" }

const contentOnly = content
const selectionAndContent = [selection, ...content]
const actionOnly: TapArea[] = [
  {
    selector: "[data-slot=table-cell-actions] button",
    cursor: { x: 0.6, y: 0.7 },
  },
]
const actionsMenu: TapArea[] = [{ ...actionsArea, cursor: { x: 0.6, y: 0.7 } }]
const selectionCell: TapArea[] = [{ ...selection, cursor: { x: 0.65, y: 0.7 } }]

const details: TableAction = { label: "Ver detalhes", icon: ArrowRight02Icon }

function AreaRow({
  areas,
  checked = false,
  type = "hidden-actions",
  actions = [edit, remove],
}: {
  areas: TapArea[]
  checked?: boolean
  type?: TableActionsType
  actions?: TableAction[]
}) {
  const person = people[0]
  return (
    <TapAreas areas={areas}>
      <TablePanel>
        <Table
          caption="Equipe"
          selectable
          selectedRows={checked ? [person.name] : []}
          actions={type}
        >
          <TableBody>
            <TableRow value={person.name} actions={actions} onClick={noop}>
              <TableCell type="with-description" description={person.area}>
                {person.name}
              </TableCell>
              <TableCell>{person.email}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TablePanel>
    </TapAreas>
  )
}

const noAreas: TapArea[] = []
const zones = ["Checkbox", "Conteúdo", "Ações"]

/** As três áreas da linha: 56px da seleção, o conteúdo e 69px das ações. */
function RowZones() {
  const columns = "grid grid-cols-[56px_1fr_69px]"
  return (
    <div className="flex flex-col">
      <div className={columns}>
        {zones.map((zone) => (
          <div key={zone} className="flex flex-col items-center gap-1">
            <AnnotationLabel>{zone}</AnnotationLabel>
            <span className="h-6 w-px bg-[#9747ff]" />
          </div>
        ))}
      </div>
      <div className="relative">
        <AreaRow areas={noAreas} />
        <div className={cn(columns, "absolute inset-0")}>
          {zones.map((zone) => (
            <span
              key={zone}
              className="border border-[#9747ff] not-first:border-l-0"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function InteractionAreaDoExample() {
  return (
    <Example
      kind="do"
      label="A linha de Adriana Cunha, dividida em três áreas: Checkbox, Conteúdo e Ações. Embaixo, quatro cenários com a área clicável marcada e a mão sobre ela. Seleciona a linha, pelo Checkbox: só a célula do Checkbox. Navega para o item: as células de conteúdo. Seleciona a linha, pelo conteúdo: a célula do Checkbox e as de conteúdo. Abre o menu: a célula de ações"
    >
      <Scenarios>
        <RowZones />
        <Scenario title="Seleciona a linha, pelo Checkbox">
          <AreaRow areas={selectionCell} checked />
        </Scenario>
        <Scenario title="Navega para o item">
          <AreaRow areas={contentOnly} />
        </Scenario>
        <Scenario title="Seleciona a linha, pelo conteúdo">
          <AreaRow areas={selectionAndContent} checked />
        </Scenario>
        <Scenario title="Abre o menu">
          <AreaRow areas={actionsMenu} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function InteractionAreaDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários da linha de Adriana Cunha. Navega para o item e seleciona a linha: o mesmo clique no conteúdo marca o Checkbox e abre o item. Botão para mostrar detalhes: só o botão com a seta é clicável, com a mão sobre ele"
    >
      <Scenarios>
        <Scenario title="Navega para o item e seleciona a linha">
          <AreaRow areas={selectionAndContent} checked />
        </Scenario>
        <Scenario title="Botão para mostrar detalhes">
          <AreaRow areas={actionOnly} type="icon-button" actions={[details]} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Ações (node 1098:14612) ----------------------------------------------------
// "Só ícones" não está no board: é a exceção dos 3 Icon Buttons (decisão da
// pessoa). A ação desabilitada em uma linha está no texto do board, sem
// exemplo.

const files = ["Contrato", "Orçamento", "Cronograma"]
const off = (action: TableAction) => ({ ...action, disabled: true })

function FilesTable({
  type,
  actions,
  cells,
}: {
  type?: TableActionsType
  actions?: (index: number) => TableAction[]
  /** Os botões à mão, nos Não fazer. */
  cells?: (index: number) => ReactNode
}) {
  return (
    <TablePanel>
      <Table caption="Arquivos" actions={type}>
        <TableHeader>
          <TableRow>
            <TableHead>Arquivo</TableHead>
            {cells && <TableCellActions title />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file, index) => (
            <TableRow key={file} actions={actions?.(index)}>
              <TableCell>{file}</TableCell>
              {cells && (
                <TableCellActions>
                  <div className="flex items-center gap-3">{cells(index)}</div>
                </TableCellActions>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

export function ActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários com os arquivos Contrato, Orçamento e Cronograma, e as mesmas ações em todas as linhas. Com label: o botão Editar e o menu Mais ações. Só ícones: Editar, Baixar e Excluir. Nos dois, o Editar do Cronograma está desabilitado"
    >
      <Scenarios>
        <Scenario title="Com label">
          <FilesTable
            type="action-hidden-actions"
            actions={(index) => [
              index === 2 ? off(edit) : edit,
              download,
              remove,
            ]}
          />
        </Scenario>
        <Scenario title="Só ícones">
          <FilesTable
            type="3-icon-buttons"
            actions={(index) => [
              index === 2 ? off(edit) : edit,
              download,
              remove,
            ]}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

const different = [download, duplicate, edit]

export function ActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com os mesmos arquivos. Muitas ações: cada linha tem os botões Editar e Baixar e o menu Mais ações. Botões diferentes: cada linha tem um botão diferente, Baixar, Duplicar e Editar, e o menu"
    >
      <Scenarios>
        <Scenario title="Muitas ações">
          <FilesTable
            cells={() => (
              <>
                <Button variant="secondary">{edit.label}</Button>
                <Button variant="secondary">{download.label}</Button>
                <More />
              </>
            )}
          />
        </Scenario>
        <Scenario title="Botões diferentes">
          <FilesTable
            cells={(index) => (
              <>
                <Button variant="secondary">{different[index].label}</Button>
                <More />
              </>
            )}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Alinhamento e Valores ausentes (nodes 1098:14659 e 1121:21105) --------------

const orders = [
  { id: "0216548", customer: "Adriana Cunha", value: "5.200,00" },
  { id: "3242353", customer: "Bruno Oliveira", value: "4.800,00" },
  { id: "2343245", customer: "Carla Souza", value: "611,90" },
]

/** `align` troca, por classe, o alinhamento de cada coluna (e linha). */
function OrdersTable({
  align = () => undefined,
  values = orders.map(({ value }) => value),
}: {
  /** A linha 0 é a do cabeçalho. */
  align?: (column: number, row: number) => string | undefined
  values?: string[]
}) {
  return (
    <TablePanel>
      <Table caption="Pedidos">
        <TableHeader>
          <TableRow>
            <TableHead className={align(0, 0)}>Pedido</TableHead>
            <TableHead className={align(1, 0)}>Cliente</TableHead>
            <TableHead align="right" className={align(2, 0)}>
              Valor (R$)
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ id, customer }, row) => (
            <TableRow key={id}>
              <TableCell className={align(0, row + 1)}>{id}</TableCell>
              <TableCell className={align(1, row + 1)}>{customer}</TableCell>
              <TableCell type="number" className={align(2, row + 1)}>
                {values[row]}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

export function AlignmentDoExample() {
  return (
    <Example
      kind="do"
      label="Table de pedidos com três colunas: Pedido, com o número do pedido, e Cliente, alinhadas à esquerda, e Valor, alinhada à direita, com os algarismos de cada linha um embaixo do outro. Cada título segue o alinhamento da coluna"
    >
      <OrdersTable />
    </Example>
  )
}

// No board, só o primeiro cenário; os outros dois são das regras do texto.
export function AlignmentDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários da Table de pedidos. Textos à direita e números à esquerda: Pedido e Cliente à direita, e Valor à esquerda. Conteúdo centralizado: as três colunas no centro. Alinhamentos misturados: em cada coluna, cada linha tem um alinhamento diferente"
    >
      <Scenarios>
        <Scenario title="Textos à direita e números à esquerda">
          <OrdersTable
            align={(column) => (column === 2 ? "text-left" : "text-right")}
          />
        </Scenario>
        <Scenario title="Conteúdo centralizado">
          <OrdersTable align={() => "text-center"} />
        </Scenario>
        <Scenario title="Alinhamentos misturados">
          <OrdersTable
            align={(_, row) =>
              ["text-left", "text-left", "text-right", "text-center"][row]
            }
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// O zero da terceira linha não está no board: mostra a diferença do traço.
export function MissingDoExample() {
  return (
    <Example
      kind="do"
      label="Table de pedidos em que o valor de Bruno Oliveira, ausente, aparece como um traço, e o de Carla Souza, que é zero, aparece como 0,00"
    >
      <OrdersTable values={["5.200,00", "–", "0,00"]} />
    </Example>
  )
}

export function MissingDontExample() {
  return (
    <Example
      kind="dont"
      label="A mesma Table de pedidos, com a célula do valor de Bruno Oliveira em branco"
    >
      <OrdersTable values={["5.200,00", "", "0,00"]} />
    </Example>
  )
}

// Transbordo (node 1098:14706) -----------------------------------------------
// O Tooltip é uma cópia parada: no componente, é o `title` do navegador.

const documents = [
  { file: "Relatório de desempenho", folder: "Marketing e comunicação" },
  { file: "Planejamento do semestre", folder: "Projetos em andamento" },
  { file: "Ata da reunião de abertura", folder: "Reuniões" },
]

function DocumentsTable({
  lineBreak = false,
  scroll = false,
}: {
  lineBreak?: boolean
  /** A barra de rolagem dentro das células, desenhada. */
  scroll?: boolean
}) {
  const cell = (text: string) => (
    <TableCell className={scroll ? "relative" : undefined}>
      {scroll ? (
        <>
          <span className="block overflow-hidden whitespace-nowrap">
            {text}
          </span>
          <span className="absolute inset-x-0 bottom-0 h-2 bg-background-secondary p-0.5">
            <span className="block h-1 w-1/3 rounded-full bg-background-inverse-primary" />
          </span>
        </>
      ) : (
        text
      )}
    </TableCell>
  )
  return (
    <TablePanel>
      <Table
        caption="Arquivos"
        actions="hidden-actions"
        overflowMethod={lineBreak ? "line-break" : "truncate"}
      >
        <TableHeader>
          <TableRow>
            <TableHead>Arquivo</TableHead>
            <TableHead>Pasta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map(({ file, folder }) => (
            <TableRow key={file} actions={[edit, remove]}>
              {cell(file)}
              {cell(folder)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

const TRUNCATED = "tbody tr:nth-child(2) td:first-child"

/** A mão sobre o texto truncado da segunda linha. */
function HoveredTable() {
  return (
    <div className="relative">
      <DocumentsTable />
      {/* O cabeçalho e uma linha (56px cada), no meio da segunda linha. */}
      <Cursor className="absolute top-36 left-20" />
    </div>
  )
}

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários de uma Table de arquivos com nomes longos. Truncagem com Tooltip: os nomes terminam em reticências, e a mão sobre Planejamento do semestre abre um Tooltip com o nome inteiro. Quebra de linha: os nomes ocupam duas linhas, com o conteúdo das outras células alinhado ao topo"
    >
      <Scenarios>
        <Scenario title="Truncagem com Tooltip">
          <PartTip selector={TRUNCATED} tip={documents[1].file}>
            <HoveredTable />
          </PartTip>
        </Scenario>
        <Scenario title="Quebra de linha">
          <DocumentsTable lineBreak />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

const amounts = ["R$ 1.250.000,00", "R$ 845.500,00", "R$ 12.430.900,00"]

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários. Truncagem sem Tooltip: a mão está sobre um nome cortado, e nada aparece. Rolagem nas células: cada célula tem a própria barra de rolagem. Quebra de linha em números: os centavos de cada valor caem para a linha de baixo"
    >
      <Scenarios>
        <Scenario title="Truncagem sem Tooltip">
          <HoveredTable />
        </Scenario>
        <Scenario title="Rolagem nas células">
          <DocumentsTable scroll />
        </Scenario>
        <Scenario title="Quebra de linha em números">
          <TablePanel>
            <Table caption="Pedidos" actions="hidden-actions">
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead align="right" width={120}>
                    Valor
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {people.map((person, index) => (
                  <TableRow key={person.name} actions={[edit, remove]}>
                    <TableCell>{person.name}</TableCell>
                    {/* A célula Number não quebra: a quebra é posta à mão. */}
                    <TableCell type="number" width={120}>
                      {amounts[index].slice(0, -2)}
                      <br />
                      {amounts[index].slice(-2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TablePanel>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Paginação (node 1098:14800) ------------------------------------------------
// No board, a Table de até 10 linhas diz "1 a 10 de 100 itens": aqui, a
// contagem é a das linhas que ela tem. Na de mais de 10, aparecem só as três
// primeiras linhas da página, e a última some aos poucos.

function PagedTable({
  itemCount,
  arrows = true,
  summary = true,
}: {
  itemCount: number
  arrows?: boolean
  summary?: boolean
}) {
  const onePage = itemCount <= 10
  return (
    <TablePanel className="flex flex-col gap-5">
      <div
        className={
          onePage
            ? undefined
            : "mask-[linear-gradient(to_bottom,black_60%,transparent)]"
        }
      >
        <PeopleTable />
      </div>
      <PaginationRoot className="px-3">
        <PaginationContent>
          {arrows && (
            <PaginationItem>
              <PaginationPrevious disabled />
            </PaginationItem>
          )}
          {summary && (
            <PaginationItem>
              <PaginationSummary
                page={1}
                from={1}
                to={Math.min(10, itemCount)}
                itemCount={itemCount}
              />
            </PaginationItem>
          )}
          {arrows && (
            <PaginationItem>
              <PaginationNext disabled={onePage} />
            </PaginationItem>
          )}
        </PaginationContent>
      </PaginationRoot>
    </TablePanel>
  )
}

export function PaginationDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Até 10 itens: a Table com três linhas e só a contagem embaixo, Página 1, 1 a 3 de 3 itens. Mais de 10 itens: o começo de uma Table maior, com as setas de anterior e próxima em volta da contagem, Página 1, 1 a 10 de 100 itens"
    >
      <Scenarios>
        <Scenario title="Até 10 itens">
          <PagedTable itemCount={3} arrows={false} />
        </Scenario>
        <Scenario title="Mais de 10 itens">
          <PagedTable itemCount={100} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function PaginationDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Paginação com uma página: a Table com três linhas e as duas setas desabilitadas em volta da contagem, 1 a 3 de 3 itens. Contagem oculta: uma Table maior só com as setas, sem a página nem a quantidade de itens"
    >
      <Scenarios>
        <Scenario title="Paginação com uma página">
          <PagedTable itemCount={3} />
        </Scenario>
        <Scenario title="Contagem oculta">
          <PagedTable itemCount={100} summary={false} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Responsividade (node 1098:14847) -------------------------------------------
// A tela pequena tem 360px. A rolagem é uma animação (no board, a barra).

export function ResponsiveDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários numa tela pequena. Só as colunas essenciais: Pessoa e E-mail, com a seleção e as ações. Rolagem horizontal, animada: o dedo rola a Table para mostrar as colunas E-mail e Telefone. List Item no lugar da Table: cada pessoa é um item, com o nome, a área e o botão Mais ações"
    >
      <Scenarios>
        <Scenario title="Só as colunas essenciais">
          <TablePanel className="w-90">
            <PeopleTable />
          </TablePanel>
        </Scenario>
        <Scenario title="Rolagem horizontal">
          <ScrollingTable />
        </Scenario>
        <Scenario title="List Item no lugar da Table">
          <PeopleList className="w-90" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function ResponsiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Na mesma tela pequena, a Table com todas as colunas, Pessoa, E-mail e Telefone, espremidas: os nomes, os e-mails e os telefones aparecem cortados"
    >
      {/* Sem a barra de rolagem: a regra é a das colunas espremidas. */}
      <TablePanel className="w-90 [&_[data-slot=table-container]]:overflow-hidden">
        <PeopleTable phone />
      </TablePanel>
    </Example>
  )
}

// Table ou List Item? (node 1098:14894) --------------------------------------
// O Fazer do board só tem a Table; o List Item é da segunda regra do texto.

export function TableOrListDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Dados para comparar: a Table da equipe, com as colunas Pessoa e E-mail. Conteúdo para ler em sequência: três comentários em List Items, cada um com o nome da pessoa e o texto"
    >
      <Scenarios>
        <Scenario title="Dados para comparar">
          <TablePanel>
            <PeopleTable />
          </TablePanel>
        </Scenario>
        <Scenario title="Conteúdo para ler em sequência">
          <TablePanel>
            <CommentList />
          </TablePanel>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function TableOrListCautionExample() {
  return (
    <Example
      kind="caution"
      label="A equipe em List Items, numa tela pequena: cada item com o nome da pessoa, a área e o botão Mais ações"
    >
      <PeopleList className="w-90" />
    </Example>
  )
}

export function TableOrListDontExample() {
  return (
    <Example
      kind="dont"
      label="Uma Table com uma coluna só, Pessoa, além da seleção e das ações"
    >
      <TablePanel>
        <PeopleTable email={false} />
      </TablePanel>
    </Example>
  )
}
