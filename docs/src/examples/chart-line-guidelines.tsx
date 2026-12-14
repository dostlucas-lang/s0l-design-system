import { useEffect, useRef, useState, type ReactNode } from "react"

import { ChartBar } from "@/components/ui/chart-bar"
import { chartColor, type ChartLegendItem } from "@/components/ui/chart-legend"
import type { ChartLineSeries } from "@/components/ui/chart-line"

import { Cursor } from "../layout/cursor"
import { AnnotationLabel, Example } from "../layout/doc"
import { channels, money, months } from "./chart-bar-content"
import {
  ActiveLine,
  AllNodesLine,
  cashFlow,
  channelLines,
  Line,
  LineWithLegend,
  measureNodes,
  pointAt,
  semester,
  width,
  withoutLegend,
  year,
  type NodePoint,
} from "./chart-line-content"

// Figma: Documentações DS APP (Rascunho), Chart Line (node 2465:1471). Os
// exemplos têm 360px, a largura do board, e usam o Chart Line real. O que o
// componente não deixa errar (cores dentro de uma linha, vários Nodes em
// destaque, a ordem do Tooltip, unidades misturadas) é montado com as peças
// reais, como no Chart Bar e no Chart Donut (decisão da pessoa).

/** Um cenário com título roxo, como no board. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

function Scenarios({ children }: { children: ReactNode }) {
  return <div className={`${width} flex flex-col gap-10`}>{children}</div>
}

const sum = (values: (number | null)[]) =>
  values.reduce<number>((total, value) => total + (value ?? 0), 0)

/** A Legend de linhas, com o total de cada uma, como a do componente. */
const legendOfLines = (lines: ChartLineSeries[]): ChartLegendItem[] =>
  lines.map(({ label, values, color }, index) => ({
    label,
    value: money(sum(values)),
    color: chartColor(color, index),
  }))

// Quando usar ---------------------------------------------------------------
// No board, "Conta Corrente"; aqui, "Vendas" (conteúdo genérico aprovado). O
// Não fazer é a mesma linha com áreas no eixo X, que não têm ordem no tempo.

const sales = [12000, 38000, 27000]

export function WhenToUseDoExample() {
  return (
    <Example
      kind="do"
      label="Chart Line com uma linha, Vendas, de janeiro a março: sobe de janeiro para fevereiro e cai um pouco em março. Legenda: Vendas, R$ 77.000,00"
    >
      <Line
        lines={[{ label: "Vendas", values: sales }]}
        xLabels={["Jan/26", "Fev/26", "Mar/26"]}
      />
    </Example>
  )
}

export function WhenToUseDontExample() {
  return (
    <Example
      kind="dont"
      label="Chart Line com uma linha, Total, ligando três áreas sem relação de tempo no eixo X: Financeiro, Comercial e RH. Legenda: Total, R$ 77.000,00"
    >
      <Line
        lines={[{ label: "Total", values: sales }]}
        xLabels={["Financeiro", "Comercial", "RH"]}
      />
    </Example>
  )
}

// Cor e destaque (no board, "Comportamento") ---------------------------------
// O Fazer é o Node de fevereiro ativo, com o Tooltip. No Não fazer, a "linha
// com múltiplas cores" são trechos de uma linha só, cada um uma série de
// outra cor (sem Legend, como no board), e os "múltiplos Nodes" são os
// indicadores desenhados sobre todos os Nodes, nas posições medidas.

const segments: ChartLineSeries[] = cashFlow[0].values
  .slice(0, -1)
  .map((_, index, all) => ({
    label: `Trecho ${index + 1}`,
    values: cashFlow[0].values.map((value, node) =>
      node === index || node === index + 1 ? value : null
    ),
    color: ((index % all.length) + 1) as ChartLineSeries["color"],
  }))

export function ColorDoExample() {
  return (
    <Example
      kind="do"
      label="Chart Line com Entradas em azul e Saídas em vermelho, de janeiro a junho, com fevereiro selecionado: um ponto destacado em cada linha e o Tooltip com R$ 30.000,00 e R$ 25.000,00. A Legenda repete as cores das linhas"
    >
      <ActiveLine lines={cashFlow} xLabels={semester} node={1} />
    </Example>
  )
}

export function ColorDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Linha com múltiplas cores: uma linha só, de janeiro a junho, que muda de cor a cada mês. Múltiplos Nodes em destaque: as linhas de Entradas e Saídas com um ponto destacado em todos os meses ao mesmo tempo"
    >
      <Scenarios>
        <Scenario title="Linha com múltiplas cores">
          <Line className={withoutLegend} lines={segments} xLabels={semester} />
        </Scenario>
        <Scenario title="Múltiplos Nodes em destaque">
          <AllNodesLine lines={cashFlow} xLabels={semester} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Escrita e transbordo -------------------------------------------------------
// No board, os meios de pagamento; aqui, os canais de venda. O nome longo
// ("Transferências via Pix agendadas" no board) é "Vendas pelo aplicativo com
// retirada". No Não fazer, o eixo X tem os meses por extenso: o componente
// esconde os rótulos que não cabem, e o eixo perde meses.

const fullMonths = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
]

export function WritingDoExample() {
  return (
    <Example
      kind="do"
      label="Chart Line com quatro linhas de janeiro a dezembro, com os meses abreviados no eixo X e nomes curtos na Legenda: Loja física, Site, Aplicativo e Marketplace, cada um com o total do ano"
    >
      <Line lines={channelLines(4)} xLabels={year} />
    </Example>
  )
}

export function WritingDontExample() {
  const [first, ...rest] = channelLines(4)
  return (
    <Example
      kind="dont"
      label="Chart Line com quatro linhas de janeiro a dezembro, com os meses por extenso no eixo X, que não cabem e aparecem só em parte, e um nome longo na Legenda: Vendas pelo aplicativo com retirada, seguido de Site, Aplicativo e Marketplace"
    >
      <Line
        lines={[
          { ...first, label: "Vendas pelo aplicativo com retirada" },
          ...rest,
        ]}
        xLabels={fullMonths}
      />
    </Example>
  )
}

// Unidade dos valores (no board, "Valores") ----------------------------------
// O componente tem um eixo Y e um formato de valor para todas as séries. O
// Não fazer mistura reais, uma quantidade e uma porcentagem numa Legend à
// parte (as séries de Clientes ativos e Crescimento no mesmo eixo dos reais).
// A regra das escalas diferentes não tem exemplo: o componente tem um eixo só.

const revenue: ChartLineSeries[] = [
  {
    label: "Receitas",
    values: [130000, 380000, 270000, 180000, 600000, 925000],
  },
  {
    label: "Despesas",
    values: [380000, 280000, 480000, 920000, 720000, 380000],
  },
]

export function UnitDoExample() {
  return (
    <Example
      kind="do"
      label="Chart Line com Receitas e Despesas de janeiro a junho, as duas em reais. Legenda: Receitas, R$ 2.485.000,00; Despesas, R$ 3.160.000,00"
    >
      <Line lines={revenue} xLabels={semester} />
    </Example>
  )
}

const mixed: ChartLineSeries[] = [
  revenue[0],
  { label: "Clientes ativos", values: revenue[1].values },
  {
    label: "Crescimento",
    values: [150000, 100000, 380000, 600000, 820000, 620000],
  },
]

export function UnitDontExample() {
  return (
    <Example
      kind="dont"
      label="Chart Line com três linhas de janeiro a junho no mesmo eixo, cada uma numa unidade. Legenda: Receitas, R$ 2.485.000,00; Clientes ativos, 1.250; Crescimento, 18%"
    >
      <LineWithLegend
        lines={mixed}
        xLabels={semester}
        legendItems={[
          { label: "Receitas", value: money(sum(revenue[0].values)) },
          { label: "Clientes ativos", value: "1.250" },
          { label: "Crescimento", value: "18%" },
        ].map((item, index) => ({
          ...item,
          color: chartColor(undefined, index),
        }))}
      />
    </Example>
  )
}

// Quantidade de séries --------------------------------------------------------
// O board escreve "Linha com múltiplas cores" no título do primeiro cenário
// do Não fazer (o nome da camada é "Mais de 4 linhas"); o título segue o
// nome da camada. Em "Cores repetidas", o Marketplace usa a cor da Loja
// física, como o TED e o Pix no board.

export function CountDoExample() {
  return (
    <Example
      kind="do"
      label="Chart Line com quatro linhas de janeiro a dezembro, cada uma de uma cor: Loja física, Site, Aplicativo e Marketplace"
    >
      <Line lines={channelLines(4)} xLabels={year} />
    </Example>
  )
}

export function CountDontExample() {
  const repeated = channelLines(4).map((line, index) =>
    index === 3 ? { ...line, color: 1 as const } : line
  )
  return (
    <Example
      kind="dont"
      label="Dois cenários. Mais de 4 linhas: seis linhas cruzadas de janeiro a dezembro, Loja física, Site, Aplicativo, Marketplace, Telefone e Parceiros. Cores repetidas: quatro linhas em que Loja física e Marketplace têm o mesmo azul"
    >
      <Scenarios>
        <Scenario title="Mais de 4 linhas">
          <Line lines={channelLines(6)} xLabels={year} />
        </Scenario>
        <Scenario title="Cores repetidas">
          <Line lines={repeated} xLabels={year} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Tooltip ---------------------------------------------------------------------
// O Fazer é uma animação (decisão da pessoa): a mão toca os Nodes um a um, e
// o Tooltip acompanha. O toque liga o Node pelo próprio componente (um
// evento de ponteiro na coluna), e a mão fica sobre o ponto de Entradas.
// Com movimento reduzido, fevereiro fica selecionado, sem a mão. No Não
// fazer, as séries entram ao contrário no gráfico (o Tooltip lista Saídas
// antes de Entradas), com as cores de sempre e a Legend à parte, na ordem
// certa.

const wait = (ms: number, timers: number[]) =>
  new Promise<void>((resolve) => {
    timers.push(window.setTimeout(resolve, ms))
  })

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return reduced
}

/** Os Nodes tocados em cada ciclo; o ciclo volta ao primeiro sem saltos. */
const touches = [1, 3, 5, 3]

function TooltipDemo() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    const count = semester.length

    async function loop() {
      const nodes: NodePoint[][] = await measureNodes(
        root!,
        count,
        () => !cancelled
      )
      if (cancelled || !nodes.length) return
      // A ponta do dedo toca o ponto de Entradas.
      const at = (node: number) => nodes[node][0]
      let current = touches[0]
      setCursor({ x: at(current).left, y: at(current).top, pressed: false })
      if (!(await step(400))) return
      setShown(true)
      while (!cancelled) {
        for (const node of touches) {
          const { left, top } = at(node)
          if (node !== current) {
            setCursor({ x: left, y: top, pressed: false })
            current = node
            if (!(await step(950))) return
          } else if (!(await step(500))) return
          setCursor({ x: left, y: top, pressed: true })
          if (!(await step(150))) return
          setCursor({ x: left, y: top, pressed: false })
          pointAt(root!, node, count, "pointerdown")
          if (!(await step(1400))) return
        }
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [reduced])

  if (reduced)
    return <ActiveLine lines={cashFlow} xLabels={semester} node={1} />

  return (
    <div ref={ref} className="relative">
      <Line lines={cashFlow} xLabels={semester} />
      {shown && (
        <Cursor
          className="absolute top-0 left-0 z-20 transition-transform duration-500 ease-in-out"
          style={{
            // A ponta do dedo fica em (1, 1) do Cursor.
            transform: `translate(${cursor.x - 1}px, ${cursor.y - 1}px) scale(${cursor.pressed ? 0.85 : 1})`,
            transitionDuration: cursor.pressed ? "100ms" : undefined,
          }}
        />
      )}
    </div>
  )
}

export function TooltipDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Chart Line com Entradas e Saídas de janeiro a junho: a mão toca os pontos de fevereiro, abril, junho e abril de novo, e a cada toque o Tooltip mostra os valores do mês, na ordem da Legenda: Entradas e Saídas"
    >
      <TooltipDemo />
    </Example>
  )
}

export function TooltipDontExample() {
  return (
    <Example
      kind="dont"
      label="Chart Line com Entradas e Saídas de janeiro a junho, com fevereiro selecionado: o Tooltip mostra Saídas, R$ 25.000,00, antes de Entradas, R$ 30.000,00, ao contrário da Legenda"
    >
      <LineWithLegend
        lines={cashFlow
          .map((line, index) => ({
            ...line,
            color: (index + 1) as ChartLineSeries["color"],
          }))
          .reverse()}
        xLabels={semester}
        node={1}
        legendItems={legendOfLines(cashFlow)}
      />
    </Example>
  )
}

// Chart Line ou Chart Bar? ----------------------------------------------------
// O Fazer mostra os dois com os canais de venda: as linhas ao longo do ano e
// o Chart Bar com o total de cada canal. O Não fazer tem os dois cenários
// (o segundo foi proposto e aprovado; no board, só o do Chart Line): a linha
// entre áreas e o Chart Bar com os meses, que têm continuidade, como
// categorias.

export function LineOrBarDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Chart Line: as vendas de Loja física, Site, Aplicativo e Marketplace de janeiro a dezembro. Chart Bar: o total de cada canal de venda, de Loja física a Parceiros, numa barra só, com o total geral"
    >
      <Scenarios>
        <Scenario title="Chart Line">
          <Line lines={channelLines(4)} xLabels={year} />
        </Scenario>
        <Scenario title="Chart Bar">
          <ChartBar items={channels} valueType="currency" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function LineOrBarDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Chart Line: uma linha ligando três áreas sem relação de tempo, Financeiro, Comercial e RH. Chart Bar: os meses de janeiro a abril como partes de uma barra, perdendo a sequência no tempo"
    >
      <Scenarios>
        <Scenario title="Chart Line">
          <Line
            lines={[{ label: "Total", values: sales }]}
            xLabels={["Financeiro", "Comercial", "RH"]}
          />
        </Scenario>
        <Scenario title="Chart Bar">
          <ChartBar items={months} valueType="currency" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}
