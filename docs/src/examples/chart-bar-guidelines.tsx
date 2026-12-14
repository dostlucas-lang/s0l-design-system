import type { ReactNode } from "react"

import { ChartBar, type ChartBarItem } from "@/components/ui/chart-bar"
import { ChartDonut } from "@/components/ui/chart-donut"

import { AnnotationLabel, Example } from "../layout/doc"
import {
  budget,
  channels,
  ChartBarByHand,
  expenses,
  legendOf,
  money,
  months,
  wrapFirstValue,
  breakable,
} from "./chart-bar-content"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Chart Bar. Figma:
// Documentações DS APP (Rascunho), nodes 2464:3222 (Quando usar), 2464:3210
// (Comportamento, aqui "Ordem, proporção e cor"), 2464:3258 (Escrita e
// transbordo), 2464:3234 (Valores, aqui "Unidade dos valores") e 2464:3246
// (Chart Bar ou Chart Donut?). Todos com 320px, a largura do board.
//
// Os Não fazer de ordem, proporção, cor, quebra do valor e unidades são
// montados à mão (`ChartBarByHand`): o `ChartBar` já impede esses erros, mas
// as regras ficam porque orientam também quem desenha (decisão da pessoa).

const width = "w-80"

/** O Chart Bar real, em reais, na largura dos exemplos. */
function Bar({ items }: { items: ChartBarItem[] }) {
  return (
    <div className={width}>
      <ChartBar items={items} valueType="currency" />
    </div>
  )
}

/** Um cenário com título roxo: 24px do título ao cenário. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

const read = (items: ChartBarItem[]) =>
  items.map(({ label, value }) => `${label} ${money(value ?? 0)}`).join(", ")

const total = (items: ChartBarItem[]) =>
  money(items.reduce((all, { value }) => all + (value ?? 0), 0))

// Quando usar ----------------------------------------------------------------

export function WhenToUseDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Bar com o orçamento por área: ${read(budget)}, a barra dividida na mesma proporção e o total de ${total(budget)}`}
    >
      <Bar items={budget} />
    </Example>
  )
}

export function WhenToUseDontExample() {
  return (
    <Example
      kind="dont"
      label={`Chart Bar com meses como categorias, uma sequência no tempo: ${read(months)}, e o total de ${total(months)}`}
    >
      <Bar items={months} />
    </Example>
  )
}

// Ordem, proporção e cor ---------------------------------------------------
// No Não fazer, como no board, os dois primeiros segmentos trocam de lugar e
// Marketing repete a cor de Infraestrutura (Chart/3). Além do board, o
// segmento de Marketing tem a largura de Infraestrutura, para mostrar também
// a proporção diferente do valor.

export function OrderDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Bar com as despesas: ${read(expenses)}. A barra segue a ordem da legenda, cada segmento na proporção do valor e cada categoria com uma cor. Total de ${total(expenses)}`}
    >
      <Bar items={expenses} />
    </Example>
  )
}

export function OrderDontExample() {
  return (
    <Example
      kind="dont"
      label={`As mesmas despesas com três erros: a barra começa por Tributos e só depois Folha salarial, o segmento de Marketing é tão largo quanto o de Infraestrutura, e Marketing tem a mesma cor amarela de Infraestrutura. Total de ${total(expenses)}`}
    >
      <div className={width}>
        <ChartBarByHand
          legend={legendOf(expenses, [1, 2, 3, 4, 3])}
          segments={[
            { value: 180000, color: 2 },
            { value: 420000, color: 1 },
            { value: 130000, color: 3 },
            { value: 95000, color: 4 },
            { value: 130000, color: 3 },
          ]}
          total={total(expenses)}
        />
      </div>
    </Example>
  )
}

// Escrita e transbordo -----------------------------------------------------

const shortName = "Vendas pelo aplicativo com retirada na loja"
const longName =
  "Vendas pelo aplicativo com retirada na loja, entrega agendada e pagamento na entrega"

// Sem o Aplicativo, que já dá nome ao primeiro item.
const writingDo: ChartBarItem[] = [
  { label: shortName, value: 580000 },
  { label: "Loja física", value: 430000 },
  { label: "Site", value: 290000 },
  { label: "Marketplace", value: 110000 },
  { label: "Telefone", value: 60000 },
  { label: "Parceiros", value: 40000 },
]

// No Não fazer, os valores do board são o dobro dos do Fazer.
const writingDont: ChartBarItem[] = [
  { label: longName, value: 1160000 },
  ...writingDo
    .slice(1)
    .map(({ label, value }) => ({ label, value: (value ?? 0) * 2 })),
]

export function WritingDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Bar com vendas por canal: ${read(writingDo)}. O nome do primeiro canal quebra em duas linhas e todos os valores ficam numa linha só. Total de ${total(writingDo)}`}
    >
      <Bar items={writingDo} />
    </Example>
  )
}

export function WritingDontExample() {
  return (
    <Example
      kind="dont"
      label={`Chart Bar com vendas por canal, o primeiro com um nome longo que ocupa quatro linhas: ${longName}. O valor dele, ${money(1160000)}, quebra em duas linhas. Total de ${total(writingDont)}`}
    >
      <div className={width}>
        <ChartBarByHand
          legend={legendOf(writingDont).map((item, index) =>
            index === 0 ? { ...item, value: breakable(item.value) } : item
          )}
          legendClassName={wrapFirstValue}
          segments={writingDont.map(({ value }, index) => ({
            value: value ?? 0,
            color: (index + 1) as 1 | 2 | 3 | 4 | 5 | 6,
          }))}
          total={total(writingDont)}
        />
      </div>
    </Example>
  )
}

// Unidade dos valores ------------------------------------------------------
// O board escreve "120 operações"; aqui, "120 pedidos", dos canais de venda.

const units = channels.slice(0, 4)

export function UnitDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Bar com vendas por canal, todas em reais: ${read(units)}. Total de ${total(units)}`}
    >
      <Bar items={units} />
    </Example>
  )
}

export function UnitDontExample() {
  return (
    <Example
      kind="dont"
      label={`Chart Bar com três unidades diferentes: Loja física ${money(580000)}, Site 120 pedidos e Aplicativo 25%, sem total`}
    >
      <div className={width}>
        <ChartBarByHand
          legend={[
            { label: "Loja física", value: money(580000) },
            { label: "Site", value: "120 pedidos" },
            { label: "Aplicativo", value: "25%" },
          ].map((item, index) => ({
            ...legendOf(channels)[index],
            ...item,
          }))}
          segments={[
            { value: 580000, color: 1 },
            { value: 430000, color: 2 },
            { value: 290000, color: 3 },
          ]}
        />
      </div>
    </Example>
  )
}

// Chart Bar ou Chart Donut? ------------------------------------------------
// Os dois com os componentes reais, com a Legend do Chart Donut embaixo. Os
// mesmos exemplos aparecem na página do Chart Donut ("Chart Donut ou Chart
// Bar?"), lá com o Chart Donut Medium, a pedido da pessoa.

const fewChannels = channels.slice(0, 3)

/** `donutSize`: Large na página do Chart Bar, Medium na do Chart Donut. */
type DonutSize = { donutSize?: "large" | "medium" }

export function BarOrDonutDoExample({ donutSize = "large" }: DonutSize) {
  return (
    <Example
      kind="do"
      label={`Dois cenários. Chart Bar: seis canais de venda, ${read(channels)}, e o total de ${total(channels)}. Chart Donut: três canais, ${read(fewChannels)}, com o total de ${total(fewChannels)} no centro do anel`}
    >
      <div className={`${width} flex flex-col gap-10`}>
        <Scenario title="Chart Bar">
          <ChartBar items={channels} valueType="currency" />
        </Scenario>
        <Scenario title="Chart Donut">
          <ChartDonut
            items={fewChannels}
            size={donutSize}
            valueType="currency"
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function BarOrDonutCautionExample({ donutSize = "large" }: DonutSize) {
  return (
    <Example
      kind="caution"
      label={`Chart Donut com seis canais de venda: ${read(channels)}, o total de ${total(channels)} no centro e seis fatias, as menores difíceis de comparar`}
    >
      <div className={width}>
        <ChartDonut items={channels} size={donutSize} valueType="currency" />
      </div>
    </Example>
  )
}
