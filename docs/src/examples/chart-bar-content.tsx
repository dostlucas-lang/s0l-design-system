import {
  ChartLegend,
  chartColor,
  formatChartTypedValue,
  type ChartColor,
  type ChartLegendItem,
} from "@/components/ui/chart-legend"
import type { ChartBarItem } from "@/components/ui/chart-bar"
import { cn } from "@/lib/utils"

// Conteúdo comum dos exemplos do Chart Bar. Conteúdo genérico no lugar dos
// termos de banco do board (Documentações DS APP (Rascunho), node
// 2444:33637), aprovado na síntese:
// - Investimentos (Tesouro Direto, CDB, Fundos, Ações) viraram áreas de um
//   orçamento (Pessoal, Operações, Tecnologia, Marketing).
// - Meios de pagamento (Pix, Boleto, Cartão, TED, DOC, Aplicações) viraram
//   canais de venda (Loja física, Site, Aplicativo, Marketplace, Telefone,
//   Parceiros). Os valores são os do board.
// - As categorias de "Comportamento" (Folha salarial, Tributos…) já eram
//   genéricas e ficaram.
// Os valores aparecem com centavos, como o componente formata em reais
// (decisão da pessoa); o board mostra sem.

export const money = (value: number) =>
  formatChartTypedValue(value, "currency", "BRL")

/** Despesas de "Ordem, proporção e cor" (no board, "Comportamento"). */
export const expenses: ChartBarItem[] = [
  { label: "Folha salarial", value: 420000 },
  { label: "Tributos", value: 180000 },
  { label: "Infraestrutura", value: 130000 },
  { label: "Tecnologia", value: 95000 },
  { label: "Marketing", value: 55000 },
]

/** Orçamento por área de "Quando usar". */
export const budget: ChartBarItem[] = [
  { label: "Pessoal", value: 180000 },
  { label: "Operações", value: 95000 },
  { label: "Tecnologia", value: 62000 },
  { label: "Marketing", value: 48000 },
]

/** O mesmo orçamento mês a mês: uma sequência temporal. */
export const months: ChartBarItem[] = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
].map((label, index) => ({ label, value: budget[index].value }))

/** Vendas por canal, dos maiores para os menores. */
export const channels: ChartBarItem[] = [
  { label: "Loja física", value: 580000 },
  { label: "Site", value: 430000 },
  { label: "Aplicativo", value: 290000 },
  { label: "Marketplace", value: 110000 },
  { label: "Telefone", value: 60000 },
  { label: "Parceiros", value: 40000 },
]

type Segment = { value: number; color: ChartColor }

/**
 * Um Chart Bar montado à mão, para os Não fazer que o componente não deixa
 * errar: a ordem e a largura dos segmentos sempre seguem os itens, e as
 * cores, a posição deles. A Legend é a real (`ChartLegend`), com os mesmos
 * espaços do `ChartBar`; só a barra é desenhada, com `segments` na ordem e
 * nas cores que o erro pede.
 */
export function ChartBarByHand({
  legend,
  segments,
  total,
  legendClassName,
}: {
  legend: ChartLegendItem[]
  segments: Segment[]
  /** O valor da linha de total. Sem ele, não há linha de total. */
  total?: string
  legendClassName?: string
}) {
  const sum = segments.reduce((all, { value }) => all + value, 0)

  return (
    <div className="flex w-full flex-col justify-center gap-4">
      <ChartLegend format="list" items={legend} className={legendClassName} />
      <div className="flex h-4 w-full overflow-hidden rounded-sm bg-background-disabled-soft">
        {segments.map(({ value, color }, index) => (
          <span
            key={index}
            className="h-full shrink-0"
            style={{
              width: `${(value / sum) * 100}%`,
              backgroundColor: chartColor(color, index),
            }}
          />
        ))}
      </div>
      {total !== undefined && (
        <ChartLegend format="list" items={[{ label: "Total", value: total }]} />
      )}
    </div>
  )
}

/** A Legend de `items` com as cores de `colors` (Chart/1… por padrão). */
export function legendOf(
  items: ChartBarItem[],
  colors: ChartColor[] = [],
  format: (value: number) => string = money
): ChartLegendItem[] {
  return items.map(({ label, value }, index) => ({
    label,
    value: format(value ?? 0),
    color: chartColor(colors[index], index),
  }))
}

/**
 * Classes que só servem para quebrar o valor do primeiro item da Legend. O
 * valor precisa vir de `breakable`: o real formatado separa "R$" do número
 * com um espaço que não quebra.
 */
export const wrapFirstValue = cn(
  "[&>li:first-child>p>span:last-child]:w-min",
  "[&>li:first-child>p>span:last-child]:whitespace-normal"
)

/** O valor com espaços comuns, que podem quebrar a linha. */
export const breakable = (value: string) => value.replace(/\u00a0/g, " ")
