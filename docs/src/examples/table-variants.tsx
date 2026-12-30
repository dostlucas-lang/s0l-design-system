import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { File01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { IconColors } from "@/components/ui/icon-colors"
import { InputSelect, InputSelectItem } from "@/components/ui/input-select"
import { InputText } from "@/components/ui/input-text"
import { RadioGroup } from "@/components/ui/radio-button"
import {
  Table,
  type TableActionsType,
  TableBody,
  TableCell,
  TableCellAccordion,
  TableCellActions,
  TableCellSelection,
  TableCellSkeleton,
  TableActions,
  TableEmpty,
  TableHead,
  TableHeader,
  type TableOverflowMethod,
  TableRow,
} from "@/components/ui/table"

import { AnnotationNumber, Example } from "../layout/doc"
import { screenScale } from "../layout/fit"
import { useForcedStates } from "../layout/forced-states"
import { WidthMeasurement } from "../layout/schematic"
import { SwipeLoop } from "../layout/swipe-loop"
import { avatarPhoto } from "./avatar-photo"
import { Empty } from "./empty-state-content"
import {
  download,
  duplicate,
  edit,
  people,
  PeopleTable,
  remove,
  TablePanel,
} from "./table-content"

// Exemplos das propriedades da Table. Só os Tipos de célula vêm do board
// (node 1098:14460); os outros tópicos são de props que ele não cita, com os
// textos aprovados pela pessoa.

/** Itens largos numerados: o número em cima, a 24px, e 40px entre eles. */
function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <div className="flex flex-col gap-10">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-6">
          <AnnotationNumber number={index + 1} />
          {item}
        </div>
      ))}
    </div>
  )
}

// Tipos de célula ------------------------------------------------------------
// Os With Avatar, With Icon, With Image e Arrow são do componente, sem
// equivalente no board.

const tableImage = `${import.meta.env.BASE_URL}storybook/table-image.jpg`

const cellTypes: ReactNode[] = [
  <TableCell key="text">Label</TableCell>,
  <TableCell key="number" type="number">
    1.000
  </TableCell>,
  <TableCell key="desc" type="with-description" description="Description">
    Label
  </TableCell>,
  <TableCell key="status" type="status" status="success">
    Status
  </TableCell>,
  <TableCell
    key="avatar"
    type="with-avatar"
    description="Description"
    media={
      <Avatar>
        <AvatarImage src={avatarPhoto} alt="" />
      </Avatar>
    }
  >
    Label
  </TableCell>,
  <TableCell
    key="icon"
    type="with-icon"
    description="Description"
    media={<IconColors container icon={File01Icon} />}
  >
    Label
  </TableCell>,
  <TableCell
    key="image"
    type="with-image"
    description="Description"
    media={
      <img
        src={tableImage}
        alt=""
        className="size-10 rounded-md object-cover"
      />
    }
  >
    Label
  </TableCell>,
  <TableCellSelection key="checkbox" label="Selecionar" />,
  <TableCellSelection
    key="radio"
    type="radio-button"
    label="Selecionar"
    value="1"
  />,
  <TableCellActions key="actions">
    {/* "Ver", curto: as duas colunas cabem no box com 24px entre elas. */}
    <TableActions
      type="action-hidden-actions"
      actions={[{ label: "Ver" }, edit, remove]}
    />
  </TableCellActions>,
  <TableCellSkeleton key="skeleton" />,
  <TableCell key="input-text" type="input-text">
    <InputText aria-label="Texto" placeholder="Placeholder" />
  </TableCell>,
  <TableCell key="input-select" type="input-select">
    <InputSelect aria-label="Opção" placeholder="Placeholder">
      <InputSelectItem value="1">Label</InputSelectItem>
    </InputSelect>
  </TableCell>,
  <TableCellAccordion key="off" />,
  <TableCellAccordion key="on" open />,
  <TableCell key="custom" type="custom">
    <span className="flex h-10 w-16 items-center justify-center rounded-sm border border-dashed border-border-accent-strong bg-background-accent-soft text-body-small text-text-primary">
      Slot
    </span>
  </TableCell>,
  <TableCell key="arrow" type="arrow" />,
  <TableCell key="empty" type="empty" />,
]

/** As células de largura própria (seleção, ações, Arrow…) não se esticam. */
const narrow = [7, 8, 9, 13, 14, 15, 16, 17]

export function TableCellTypesExample() {
  return (
    <Example label="Os dezoito tipos de célula, em duas colunas: 1. Text; 2. Number, à direita; 3. With Description; 4. Status, com um ponto verde; 5. With Avatar, com uma foto; 6. With Icon; 7. With Image; 8. Checkbox; 9. Radio Button; 10. Actions, com o botão Ver e o menu; 11. Skeleton; 12. Input Text; 13. Input Select; 14. Accordion Off, seta para baixo; 15. Accordion On, seta para cima; 16. Custom, com um Slot; 17. Arrow, seta para a direita; 18. Empty, vazia">
      <TablePanel className="grid w-100 grid-cols-[190px_186px] gap-x-6 gap-y-6">
        {cellTypes.map((cell, index) => (
          <div key={index} className="flex items-center gap-2">
            <AnnotationNumber number={index + 1} className="w-5 shrink-0" />
            <RadioGroup
              aria-label="Seleção"
              className={narrow.includes(index) ? undefined : "min-w-0 flex-1"}
            >
              <Table>
                <TableBody>
                  <TableRow>{cell}</TableRow>
                </TableBody>
              </Table>
            </RadioGroup>
          </div>
        ))}
      </TablePanel>
    </Example>
  )
}

// Estados --------------------------------------------------------------------

function StateRow(props: ComponentProps<typeof TableRow>) {
  return (
    <TablePanel>
      <Table caption="Equipe" selectable actions="hidden-actions">
        <TableBody>
          <TableRow
            value={people[0].name}
            selectLabel={people[0].name}
            actions={[edit, remove]}
            {...props}
          >
            <TableCell type="with-description" description={people[0].area}>
              {people[0].name}
            </TableCell>
            <TableCell>{people[0].email}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TablePanel>
  )
}

const forcedHover = { "data-force-hover": "" }

export function TableStatesExample() {
  useForcedStates()
  return (
    <Example label="Cinco estados. 1. Default: a linha de Adriana Cunha, com Checkbox, e-mail e ações; 2. Hover: a mesma linha com o fundo escurecido; 3. Disabled: a linha esmaecida; 4. Loading: a Table inteira em Skeletons; 5. Empty: o cabeçalho e, no lugar das linhas, o Empty State Nenhuma pessoa na equipe">
      <Numbered
        items={[
          <StateRow key="default" />,
          <StateRow key="hover" {...forcedHover} />,
          <StateRow key="disabled" disabled />,
          <TablePanel key="loading">
            <PeopleTable loading />
          </TablePanel>,
          <TablePanel key="empty">
            <Table caption="Equipe">
              <TableHeader>
                <TableRow>
                  <TableHead>Pessoa</TableHead>
                  <TableHead>E-mail</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableEmpty colSpan={2}>
                    <Empty
                      icon={UserGroupIcon}
                      title="Nenhuma pessoa na equipe"
                      description="As pessoas convidadas aparecem aqui."
                      actions={<Button>Convidar pessoa</Button>}
                    />
                  </TableEmpty>
                </TableRow>
              </TableBody>
            </Table>
          </TablePanel>,
        ]}
      />
    </Example>
  )
}

// Tipos de seleção -----------------------------------------------------------

export function TableSelectionTypesExample() {
  return (
    <Example label="Dois tipos de seleção. 1. Multiple: um Checkbox em cada linha, com Adriana Cunha e Bruno Oliveira marcados, e o do cabeçalho indeterminado; 2. Single: um Radio Button em cada linha, com Adriana Cunha marcada, e o cabeçalho sem controle">
      <Numbered
        items={[
          <TablePanel key="multiple">
            <PeopleTable selectedRows={[people[0].name, people[1].name]} />
          </TablePanel>,
          <TablePanel key="single">
            <PeopleTable
              selectionType="single"
              selectedRows={[people[0].name]}
            />
          </TablePanel>,
        ]}
      />
    </Example>
  )
}

// Tipos de ações -------------------------------------------------------------

const actionTypes: TableActionsType[] = [
  "action",
  "action-hidden-actions",
  "hidden-actions",
  "3-icon-buttons",
  "2-icon-buttons",
  "icon-button",
]

export function TableActionTypesExample() {
  return (
    <Example label="Seis linhas do arquivo Relatório mensal, uma para cada tipo de ações. 1. Action: o botão Editar; 2. Action + Hidden Actions: o botão Editar e o menu; 3. Hidden Actions: só o menu; 4. 3 Icon Buttons: Baixar, Duplicar e Excluir; 5. 2 Icon Buttons: Duplicar e Excluir; 6. Icon Button: Excluir">
      <div className="flex flex-col gap-6">
        {actionTypes.map((type, index) => (
          <div key={type} className="flex items-center gap-4">
            <AnnotationNumber number={index + 1} />
            <TablePanel className="w-90">
              <Table caption="Arquivos" actions={type}>
                <TableBody>
                  <TableRow actions={[edit, download, duplicate, remove]}>
                    <TableCell>Relatório mensal</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TablePanel>
          </div>
        ))}
      </div>
    </Example>
  )
}

// Método de transbordo -------------------------------------------------------
// A Pasta tem 120px: com Line Break, a coluna Fill se estreitaria até quebrar
// "Marketing" no meio. No None, a coluna passa da largura da Table, que ganha a
// rolagem horizontal.

const notes = [
  {
    file: "Relatório de desempenho da equipe no semestre",
    folder: "Marketing",
  },
  { file: "Ata da reunião", folder: "Projetos" },
]

function NotesTable({ method }: { method: TableOverflowMethod }) {
  return (
    <TablePanel className="w-80">
      <Table caption="Arquivos" overflowMethod={method}>
        <TableHeader>
          <TableRow>
            <TableHead>Arquivo</TableHead>
            <TableHead width={method === "none" ? undefined : 120}>
              Pasta
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notes.map(({ file, folder }) => (
            <TableRow key={file}>
              <TableCell>{file}</TableCell>
              <TableCell width={method === "none" ? undefined : 120}>
                {folder}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TablePanel>
  )
}

export function TableOverflowExample() {
  return (
    <Example label="A mesma Table de arquivos com três métodos de transbordo. 1. Truncate: o nome longo termina em reticências; 2. Line Break: o nome quebra em mais linhas, e a linha da Table cresce; 3. None: o nome fica inteiro em uma linha, a coluna alarga e a Table ganha rolagem horizontal">
      <Numbered
        items={(["truncate", "line-break", "none"] as const).map((method) => (
          <NotesTable key={method} method={method} />
        ))}
      />
    </Example>
  )
}

// Largura das colunas --------------------------------------------------------

/** A Table com uma cota sobre cada coluna, medida na célula de título. */
function MeasuredColumns({
  labels,
  children,
}: {
  labels: string[]
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [widths, setWidths] = useState<number[]>([])
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const measure = () => {
      const k = screenScale(root)
      setWidths(
        [...root.querySelectorAll("th")].map(
          (cell) => cell.getBoundingClientRect().width / k
        )
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    root.querySelectorAll("th").forEach((cell) => observer.observe(cell))
    return () => observer.disconnect()
  }, [])
  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-10">
        {labels.map((label, index) => (
          <div key={index} style={{ width: widths[index] }}>
            <WidthMeasurement label={label} />
          </div>
        ))}
      </div>
      <TablePanel>
        <div ref={ref}>{children}</div>
      </TablePanel>
    </div>
  )
}

function WidthTable({ width }: { width: "fill" | "hug" | number }) {
  return (
    <Table caption="Equipe">
      <TableHeader>
        <TableRow>
          <TableHead>Pessoa</TableHead>
          <TableHead width={width}>Área</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.slice(0, 2).map((person) => (
          <TableRow key={person.name}>
            <TableCell>{person.name}</TableCell>
            <TableCell width={width}>{person.area}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function TableWidthExample() {
  return (
    <Example label="Três Tables com as colunas Pessoa e Área, e uma cota sobre cada coluna. 1. Fill: as duas dividem o espaço por igual; 2. Hug: Área tem a largura do conteúdo, e Pessoa fica com o resto; 3. Fixed: Área tem 160px, e Pessoa fica com o resto">
      <Numbered
        items={[
          <MeasuredColumns key="fill" labels={["Fill", "Fill"]}>
            <WidthTable width="fill" />
          </MeasuredColumns>,
          <MeasuredColumns key="hug" labels={["Fill", "Hug"]}>
            <WidthTable width="hug" />
          </MeasuredColumns>,
          <MeasuredColumns key="fixed" labels={["Fill", "160px"]}>
            <WidthTable width={160} />
          </MeasuredColumns>,
        ]}
      />
    </Example>
  )
}

// Colunas fixas --------------------------------------------------------------

/**
 * A equipe com todas as colunas, mais larga que a tela, e a rolagem animada.
 */
export function ScrollingTable({ fixedColumns }: { fixedColumns?: boolean }) {
  return (
    <SwipeLoop row="[data-slot=table-container]" plain>
      {/* `isolate`: as células fixas ficam embaixo do ponto de toque. */}
      <div className="isolate">
        <Table
          caption="Equipe"
          selectable
          actions="hidden-actions"
          fixedColumns={fixedColumns}
        >
          <TableHeader>
            <TableRow>
              <TableHead width={140}>Pessoa</TableHead>
              <TableHead width={220}>E-mail</TableHead>
              <TableHead width={150}>Telefone</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {people.map((person) => (
              <TableRow
                key={person.name}
                value={person.name}
                selectLabel={person.name}
                actions={[edit, remove]}
              >
                <TableCell
                  type="with-description"
                  description={person.area}
                  width={140}
                >
                  {person.name}
                </TableCell>
                <TableCell width={220}>{person.email}</TableCell>
                <TableCell width={150}>{person.phone}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </SwipeLoop>
  )
}

export function TableFixedColumnsExample() {
  return (
    <Example label="Animação: numa tela pequena, o dedo rola a Table da equipe para o lado. As colunas Pessoa, E-mail e Telefone passam por baixo da coluna de seleção, presa à esquerda, e da de ações, presa à direita">
      <ScrollingTable fixedColumns />
    </Example>
  )
}
