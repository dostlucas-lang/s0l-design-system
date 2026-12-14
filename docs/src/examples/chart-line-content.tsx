import { useEffect, useRef, useState, type ComponentProps } from "react"

import { ChartLine, type ChartLineSeries } from "@/components/ui/chart-line"
import { ChartLegend, type ChartLegendItem } from "@/components/ui/chart-legend"
import { cn } from "@/lib/utils"

import { money } from "./chart-bar-content"

// Conteúdo comum dos exemplos do Chart Line, com 360px, a largura do board
// (Documentações DS APP (Rascunho), node 2465:1471). Conteúdo genérico,
// aprovado na síntese: "Conta Corrente" virou "Vendas", e os meios de
// pagamento (Pix, Boleto, Cartão, TED, DOC, Aplicações) viraram os canais de
// venda do Chart Bar. Entradas e Saídas, Receitas e Despesas e as áreas
// (Financeiro, Comercial, RH) ficaram. Os valores são em reais, com
// centavos; as curvas seguem o desenho do board.

export const width = "w-[360px]"

export const semester = [
  "Jan/26",
  "Fev/26",
  "Mar/26",
  "Abr/26",
  "Mai/26",
  "Jun/26",
]

export const year = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
]

/** Entradas e Saídas do semestre. Em fevereiro, R$ 30.000 e R$ 25.000. */
export const cashFlow: ChartLineSeries[] = [
  { label: "Entradas", values: [12000, 30000, 26000, 18000, 58000, 80000] },
  { label: "Saídas", values: [36000, 25000, 44000, 90000, 70000, 36000] },
]

/** Vendas por canal no ano, em milhares de reais. */
const channelValues = [
  [15, 38, 25, 20, 62, 85, 88, 75, 80, 65, 70, 72],
  [38, 30, 48, 92, 50, 40, 52, 30, 38, 52, 70, 60],
  [12, 10, 40, 80, 75, 68, 72, 60, 30, 48, 60, 62],
  [82, 70, 20, 72, 30, 12, 28, 18, 12, 15, 28, 12],
  [70, 55, 90, 60, 88, 82, 45, 40, 25, 35, 50, 30],
  [30, 45, 35, 50, 40, 90, 35, 92, 70, 45, 20, 40],
].map((line) => line.map((value) => value * 1000))

const channelNames = [
  "Loja física",
  "Site",
  "Aplicativo",
  "Marketplace",
  "Telefone",
  "Parceiros",
]

/** Os canais de venda, com os valores do ano. */
export const channelLines = (count: number): ChartLineSeries[] =>
  channelNames
    .slice(0, count)
    .map((label, index) => ({ label, values: channelValues[index] }))

type LineProps = Omit<ComponentProps<typeof ChartLine>, "formatValue">

/** O Chart Line real, em reais, na largura dos exemplos. */
export function Line({
  className,
  ...props
}: LineProps & { className?: string }) {
  return (
    <div className={cn(width, className)}>
      <ChartLine formatValue={money} {...props} />
    </div>
  )
}

// Node ativo ---------------------------------------------------------------
// O componente só mostra o Node ativo e o Tooltip com o ponteiro, o toque ou
// o teclado. Nos exemplos (que são `inert`), um evento de ponteiro na
// coluna do Node liga o mesmo estado, pelo próprio componente.

const pause = (ms = 60) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms))

/** Aponta o Node `node` (de `count`) no gráfico de `root`. */
export function pointAt(
  root: HTMLElement,
  node: number,
  count: number,
  type: "pointermove" | "pointerdown" = "pointermove"
) {
  const plot = root.querySelector<HTMLElement>("[data-slot=chart-line-plot]")
  if (!plot) return
  const rect = plot.getBoundingClientRect()
  const ratio = count > 1 ? node / (count - 1) : 0.5
  plot.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      clientX: rect.left + rect.width * ratio,
      clientY: rect.top + 10,
    })
  )
}

/** Desliga o Node ativo. */
export function leave(root: HTMLElement) {
  root
    .querySelector("[data-slot=chart-line-plot]")
    ?.dispatchEvent(new PointerEvent("pointerout", { bubbles: true }))
}

/** Um Node de uma linha, em coordenadas do gráfico (sem a redução do box). */
export type NodePoint = { left: number; top: number; color: string }

/**
 * Mede os Nodes de todas as linhas, ligando um por um: o componente põe o
 * indicador de cada linha no lugar do valor. Devolve, por Node, os pontos
 * na ordem das linhas.
 */
export async function measureNodes(
  root: HTMLElement,
  count: number,
  isActive: () => boolean
) {
  const plot = root.querySelector<HTMLElement>("[data-slot=chart-line-plot]")
  if (!plot) return []
  const nodes: NodePoint[][] = []
  for (let node = 0; node < count; node++) {
    pointAt(root, node, count)
    await pause()
    if (!isActive()) return []
    const indicators = [
      ...plot.querySelectorAll<HTMLElement>("[data-slot=chart-line-indicator]"),
    ]
    nodes.push(
      // O componente desenha a primeira linha por último (por cima).
      indicators.reverse().map((indicator) => ({
        left:
          plot.offsetLeft +
          (parseFloat(indicator.style.left) / 100) * plot.offsetWidth,
        top: plot.offsetTop + parseFloat(indicator.style.top),
        color: indicator.style.backgroundColor,
      }))
    )
  }
  leave(root)
  return nodes
}

/** O Chart Line com um Node ativo e o Tooltip dele, parado. */
export function ActiveLine({
  node,
  ...props
}: LineProps & { node: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const count = props.xLabels?.length ?? 0

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const activate = () => pointAt(root, node, count)
    const frame = window.setTimeout(activate, 0)
    // Ao mudar de tamanho, aponta de novo (a coluna muda de lugar).
    const observer = new ResizeObserver(activate)
    observer.observe(root)
    return () => {
      window.clearTimeout(frame)
      observer.disconnect()
    }
  }, [node, count])

  return (
    <div ref={ref}>
      <Line {...props} />
    </div>
  )
}

/**
 * Os Nodes de todas as linhas em destaque ao mesmo tempo (o Não fazer de
 * "Cor e destaque"): o componente só destaca um Node por vez, então os
 * indicadores são desenhados à mão, nas posições medidas no próprio
 * gráfico, com as mesmas medidas e borda do indicador do componente.
 */
export function AllNodesLine(props: LineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [nodes, setNodes] = useState<NodePoint[][]>([])
  const count = props.xLabels?.length ?? 0

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let active = true
    measureNodes(root, count, () => active).then(
      (measured) => active && setNodes(measured)
    )
    return () => {
      active = false
    }
  }, [count])

  return (
    <div ref={ref} className="relative">
      <Line {...props} />
      {nodes.flat().map(({ left, top, color }, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="pointer-events-none absolute box-content size-4 -translate-1/2 rounded-full border-2 border-border-inverse-strong"
          style={{ left, top, backgroundColor: color }}
        />
      ))}
    </div>
  )
}

/** Esconde a Legend do componente, para uma Legend à parte. */
export const withoutLegend = "[&_[data-slot=chart-legend]]:hidden"

/**
 * O Chart Line com a Legend dele escondida e uma Legend real à parte, para
 * os Não fazer que o componente não deixa errar (a Legend sempre segue as
 * linhas). Os 16px entre os dois são os do componente.
 */
export function LineWithLegend({
  legendItems,
  node,
  ...props
}: LineProps & { legendItems: ChartLegendItem[]; node?: number }) {
  return (
    <div className={cn(width, "flex flex-col gap-4")}>
      {node === undefined ? (
        <Line className={cn("w-full", withoutLegend)} {...props} />
      ) : (
        <ActiveLine
          node={node}
          className={cn("w-full", withoutLegend)}
          {...props}
        />
      )}
      <ChartLegend items={legendItems} />
    </div>
  )
}
