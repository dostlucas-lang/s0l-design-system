import type { LevelIndicatorProps } from "@/components/ui/level-indicator"
import { ProgressBar } from "@/components/ui/progress-bar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Example, Scenario } from "../layout/doc"
import { DemoLevel, type Level, priority } from "./level-indicator-content"

// Regras de uso do Level Indicator. Sem board no Figma: textos e exemplos
// escritos para esta página, com os textos aprovados pela pessoa.

// Quantidade de itens ---------------------------------------------------------

export function ItemsDoExample() {
  return (
    <Example
      kind="do"
      label="Três escalas. Três níveis: Prioridade, com dois de três itens ativos e o nível Média. Cinco níveis: Satisfação, com quatro de cinco itens ativos e o nível Boa. Escala de 0 a 10: Nota, com oito de dez itens ativos e o valor 8"
    >
      <div className="flex w-max flex-col gap-10">
        <Scenario title="Três níveis">
          <DemoLevel label="Prioridade" {...priority.medium} />
        </Scenario>
        <Scenario title="Cinco níveis">
          <DemoLevel label="Satisfação" value="Boa" count={5} active={4} />
        </Scenario>
        <Scenario title="Escala de 0 a 10">
          <DemoLevel label="Nota" value="8" count={10} active={8} />
        </Scenario>
      </div>
    </Example>
  )
}

export function ItemsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Itens demais: Nota, com doze de quinze itens ativos, difíceis de contar. Um único item: Prioridade, com um item só, ativo, e o nível Média"
    >
      <div className="flex w-max flex-col gap-10">
        <Scenario title="Itens demais">
          <DemoLevel label="Nota" value="12" count={15} active={12} />
        </Scenario>
        <Scenario title="Um único item">
          <DemoLevel
            label="Prioridade"
            {...priority.medium}
            count={1}
            active={1}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Uso de label e Uso em listas ------------------------------------------------
// As duas regras usam a mesma lista de tarefas, na Table real.

const tasks: { name: string; level: Level }[] = [
  { name: "Revisar contrato", level: priority.high },
  { name: "Atualizar cronograma", level: priority.medium },
  { name: "Organizar arquivos", level: priority.low },
]

type LevelOverride = Pick<Level, "count" | "active"> & {
  size?: LevelIndicatorProps["size"]
}

function TasksTable({
  showValue = false,
  overrides,
}: {
  /** O nível em texto, à direita do indicador. */
  showValue?: boolean
  /** Um tamanho e uma quantidade para cada linha (o Não fazer). */
  overrides?: LevelOverride[]
}) {
  return (
    <div className="w-100">
      <Table caption="Tarefas">
        <TableHeader>
          <TableRow>
            <TableHead>Tarefa</TableHead>
            <TableHead>Prioridade</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map(({ name, level }, index) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>
                <DemoLevel
                  {...level}
                  value={showValue ? level.value : undefined}
                  {...overrides?.[index]}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Level Indicator com o texto Prioridade à esquerda, os três itens ativos em vermelho e o nível Alta à direita"
    >
      <DemoLevel label="Prioridade" {...priority.high} />
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Table de tarefas com as colunas Tarefa e Prioridade. Os Level Indicators da coluna Prioridade não têm label: Revisar contrato, três de três itens ativos, em vermelho; Atualizar cronograma, dois, em laranja; Organizar arquivos, um, em verde"
    >
      <TasksTable />
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Level Indicator com o texto Prioridade à esquerda e os três itens ativos em vermelho, mas com o nível Baixa à direita"
    >
      <DemoLevel
        label="Prioridade"
        {...priority.high}
        value={priority.low.value}
      />
    </Example>
  )
}

export function ListDoExample() {
  return (
    <Example
      kind="do"
      label="Table de tarefas com as colunas Tarefa e Prioridade. Os Level Indicators têm o mesmo tamanho, três itens cada e o mesmo alinhamento: Revisar contrato, Alta, três ativos; Atualizar cronograma, Média, dois; Organizar arquivos, Baixa, um"
    >
      <TasksTable showValue />
    </Example>
  )
}

export function ListDontExample() {
  return (
    <Example
      kind="dont"
      label="A mesma Table de tarefas, com um Level Indicator diferente em cada linha: Revisar contrato, Alta, com três itens largos; Atualizar cronograma, Média, com cinco itens médios; Organizar arquivos, Baixa, com quatro itens finos"
    >
      <TasksTable
        showValue
        overrides={[
          { size: "large", count: 3, active: 3 },
          { size: "medium", count: 5, active: 3 },
          { size: "small", count: 4, active: 1 },
        ]}
      />
    </Example>
  )
}

// Significado da cor ----------------------------------------------------------

const strength: Level[] = [
  { value: "Fraca", active: 1, color: "danger" },
  { value: "Média", active: 2, color: "warning" },
  { value: "Forte", active: 3, color: "success" },
]

function StrengthLevels({ levels }: { levels: Level[] }) {
  return (
    <div className="flex w-max flex-col gap-4">
      {levels.map((level) => (
        <DemoLevel
          key={String(level.value)}
          label="Força da senha"
          {...level}
        />
      ))}
    </div>
  )
}

export function ColorDoExample() {
  return (
    <Example
      kind="do"
      label="Três níveis de Força da senha: Fraca, um de três itens ativo, em vermelho; Média, dois itens, em laranja; Forte, três itens, em verde"
    >
      <StrengthLevels levels={strength} />
    </Example>
  )
}

export function ColorDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros com a Força da senha. Significado contrário: Fraca, com um item em verde, e Forte, com três itens em vermelho. Só a cor muda: Fraca em vermelho, Média em laranja e Forte em verde, todas com os três itens ativos"
    >
      <div className="flex w-max flex-col gap-10">
        <Scenario title="Significado contrário">
          <StrengthLevels
            levels={[
              { ...strength[0], color: "success" },
              { ...strength[2], color: "danger" },
            ]}
          />
        </Scenario>
        <Scenario title="Só a cor muda">
          <StrengthLevels
            levels={strength.map((level) => ({ ...level, active: 3 }))}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Level Indicator ou Progress Bar? --------------------------------------------
// A tarefa é a da página da Progress Bar (Enviando documento). No Não fazer,
// cada componente recebe o conteúdo do outro.

const UPLOAD = { label: "Enviando documento…", value: "60%" }

export function ProgressDoExample() {
  return (
    <Example
      kind="do"
      label="Level Indicator: Prioridade, com dois de três itens ativos e o nível Média. Progress Bar: Enviando documento, com a barra preenchida até 60% e o valor 60%"
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Level Indicator">
          <DemoLevel label="Prioridade" {...priority.medium} />
        </Scenario>
        <Scenario title="Progress Bar">
          <ProgressBar
            value={60}
            labelLeft={UPLOAD.label}
            labelRight={UPLOAD.value}
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function ProgressDontExample() {
  return (
    <Example
      kind="dont"
      label="Level Indicator para uma tarefa: Enviando documento, 60%, com seis de dez itens ativos. Progress Bar para um nível: Prioridade, Média, com a barra preenchida até dois terços"
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Level Indicator para uma tarefa">
          <DemoLevel position="top" {...UPLOAD} count={10} active={6} />
        </Scenario>
        <Scenario title="Progress Bar para um nível">
          <ProgressBar
            value={66}
            labelLeft="Prioridade"
            labelRight={priority.medium.value}
          />
        </Scenario>
      </div>
    </Example>
  )
}
