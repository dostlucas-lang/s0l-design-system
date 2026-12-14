import type { ComponentProps } from "react"

import { ChartDonut } from "@/components/ui/chart-donut"
import { ChartLegend, type ChartLegendItem } from "@/components/ui/chart-legend"
import type { ChartBarItem } from "@/components/ui/chart-bar"

import { Example } from "../layout/doc"
import {
  budget,
  channels,
  expenses,
  legendOf,
  money,
  months,
} from "./chart-bar-content"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Chart Donut. Figma:
// Documentações DS APP (Rascunho), nodes 2467:4921 (Quando usar), 2467:5037
// (Comportamento, aqui "Ordem, proporção e cor"), 2467:5441 (Escrita e
// transbordo), 2467:5169 (Valores, aqui "Unidade dos valores") e 2467:5285
// (Quantidade de categorias). "Chart Donut ou Chart Bar?" reusa os exemplos
// da página do Chart Bar.
//
// Todos com o Chart Donut Medium (pedido da pessoa; o board usa o Large), em
// 320px, e com o conteúdo genérico de chart-bar-content.tsx: o orçamento por
// área no lugar dos investimentos e os canais de venda no lugar dos meios de
// pagamento. "Total de recebimentos" virou "Total de vendas".

const width = "w-80"

type DonutProps = Omit<
  ComponentProps<typeof ChartDonut>,
  "size" | "items" | "legend"
>

/** O Chart Donut real, Medium, em reais, na largura dos exemplos. */
function Donut({ items, ...props }: DonutProps & { items: ChartBarItem[] }) {
  return (
    <div className={width}>
      <ChartDonut
        items={items}
        size="medium"
        valueType="currency"
        label="Total"
        {...props}
      />
    </div>
  )
}

/**
 * Para os Não fazer que o componente não deixa errar (a Legend sempre segue
 * o anel): o anel real, com a Legend dele escondida, e uma Legend real à
 * parte, com a ordem ou os valores que o erro pede. Os 40px entre os dois são
 * os do componente.
 */
function DonutByHand({
  items,
  legendItems,
  ...props
}: DonutProps & { items: ChartBarItem[]; legendItems: ChartLegendItem[] }) {
  return (
    <div className={`${width} flex flex-col items-center gap-10`}>
      <Donut
        items={items}
        className="[&_[data-slot=chart-legend]]:hidden"
        {...props}
      />
      <ChartLegend format="list" items={legendItems} />
    </div>
  )
}

const read = (items: ChartBarItem[]) =>
  items.map(({ label, value }) => `${label} ${money(value ?? 0)}`).join(", ")

const sum = (items: ChartBarItem[]) =>
  items.reduce((all, { value }) => all + (value ?? 0), 0)

// Quando usar ----------------------------------------------------------------

export function WhenToUseDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Donut com o orçamento por área: ${read(budget)}, e o total no centro do anel`}
    >
      <Donut items={budget} />
    </Example>
  )
}

export function WhenToUseDontExample() {
  return (
    <Example
      kind="dont"
      label={`Chart Donut com meses como categorias, uma sequência no tempo: ${read(months)}, e o total no centro`}
    >
      <Donut items={months} />
    </Example>
  )
}

// Ordem, proporção e cor ---------------------------------------------------
// As mesmas despesas do Chart Bar. No Não fazer, como no board, o anel
// começa por Tributos e só depois Folha salarial, e Marketing repete a cor
// de Infraestrutura (Chart/3). Como no Chart Bar, a fatia de Marketing tem o
// tamanho da de Infraestrutura, para mostrar a proporção errada. O centro
// mostra o total certo, das despesas.

export function OrderDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Donut com as despesas: ${read(expenses)}. O anel segue a ordem da legenda, cada fatia na proporção do valor e cada categoria com uma cor`}
    >
      <Donut items={expenses} />
    </Example>
  )
}

export function OrderDontExample() {
  const ring: ChartBarItem[] = [
    { label: "Tributos", value: 180000, color: 2 },
    { label: "Folha salarial", value: 420000, color: 1 },
    { label: "Infraestrutura", value: 130000, color: 3 },
    { label: "Tecnologia", value: 95000, color: 4 },
    { label: "Marketing", value: 130000, color: 3 },
  ]

  return (
    <Example
      kind="dont"
      label="As mesmas despesas com três erros: o anel começa por Tributos e só depois Folha salarial, a fatia de Marketing é do tamanho da de Infraestrutura, e Marketing tem a mesma cor amarela de Infraestrutura"
    >
      <DonutByHand
        items={ring}
        value={sum(expenses)}
        legendItems={legendOf(expenses, [1, 2, 3, 4, 3])}
      />
    </Example>
  )
}

// Escrita e transbordo -----------------------------------------------------
// Label curto no Fazer ("Total do mês", no lugar de "Total de recebimentos
// em janeiro/2026", que o componente cortaria). No Não fazer, o componente
// real corta o Label longo com reticências: ele nunca quebra o centro.

const shortName = "Vendas pelo aplicativo com retirada na loja"
const longName =
  "Vendas pelo aplicativo com retirada na loja, entrega agendada e pagamento na entrega"

const writingDo: ChartBarItem[] = [
  { label: shortName, value: 580000 },
  { label: "Loja física", value: 430000 },
  { label: "Site", value: 290000 },
  { label: "Marketplace", value: 110000 },
  { label: "Telefone", value: 60000 },
]

// No Não fazer, os valores do board são o dobro dos do Fazer.
const writingDont: ChartBarItem[] = [
  { label: longName, value: 1160000 },
  ...writingDo
    .slice(1)
    .map(({ label, value }) => ({ label, value: (value ?? 0) * 2 })),
]

const longLabel = "Vendas consolidadas do período referente às movimentações"

export function WritingDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Donut com vendas por canal e o Label Total do mês no centro: ${read(writingDo)}. Só o nome do primeiro canal quebra em duas linhas, na legenda`}
    >
      <Donut items={writingDo} label="Total do mês" />
    </Example>
  )
}

export function WritingDontExample() {
  return (
    <Example
      kind="dont"
      label={`Chart Donut com um Label longo no centro, cortado com reticências: ${longLabel}. Na legenda, o primeiro canal tem um nome longo que ocupa quatro linhas: ${longName}`}
    >
      <Donut items={writingDont} label={longLabel} />
    </Example>
  )
}

// Unidade dos valores ------------------------------------------------------
// No Não fazer, o anel real com valores sem unidade (o centro mostra 1,4 mi,
// sem R$) e a Legend à parte com três unidades e dois formatos, como no
// board.

const units = channels.slice(0, 4)

export function UnitDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Donut com vendas por canal, todas em reais: ${read(units)}, e o total abreviado em reais no centro`}
    >
      <Donut items={units} />
    </Example>
  )
}

export function UnitDontExample() {
  return (
    <Example
      kind="dont"
      label="Chart Donut com o total sem unidade no centro, 1,4 mi, e uma legenda com unidades e formatos diferentes: Loja física R$ 580.000,00, Site 430 mil, Aplicativo 25% e Marketplace US$ 18.000,00"
    >
      <DonutByHand
        items={units}
        valueType="number"
        legendItems={legendOf(units).map((item, index) => ({
          ...item,
          value: [
            money(580000),
            "430 mil",
            "25%",
            (18000).toLocaleString("pt-BR", {
              style: "currency",
              currency: "USD",
            }),
          ][index],
        }))}
      />
    </Example>
  )
}

// Quantidade de categorias -------------------------------------------------
// Os itens pouco representativos do Fazer viram "Outros". O Cuidado tem 8
// canais: Revendedores e Eventos entraram no lugar de Aplicações e
// Investimentos, com os valores do board.

const grouped: ChartBarItem[] = [
  ...channels.slice(0, 4),
  { label: "Outros", value: 60000 },
]

const eight: ChartBarItem[] = [
  { label: "Loja física", value: 580000 },
  { label: "Site", value: 430000 },
  { label: "Aplicativo", value: 290000 },
  { label: "Marketplace", value: 110000 },
  { label: "Telefone", value: 30000 },
  { label: "Parceiros", value: 10000 },
  { label: "Revendedores", value: 10000 },
  { label: "Eventos", value: 10000 },
]

export function CountDoExample() {
  return (
    <Example
      kind="do"
      label={`Chart Donut com cinco categorias, as menores agrupadas em Outros: ${read(grouped)}`}
    >
      <Donut items={grouped} />
    </Example>
  )
}

export function CountCautionExample() {
  return (
    <Example
      kind="caution"
      label={`Chart Donut com oito categorias, o limite: ${read(eight)}. As últimas fatias ficam finas`}
    >
      <Donut items={eight} />
    </Example>
  )
}
