import { Fragment, type ReactNode } from "react"
import {
  Calendar03Icon,
  File01Icon,
  Image01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Chip, ChipGroup, type ChipProps } from "@/components/ui/chip"
import { HugeiconsIcon } from "@/components/ui/icon"

import { Cursor } from "../layout/cursor"

// Conteúdo comum dos exemplos do Chip. Figma: Documentações DS APP
// (Rascunho), Chips (node 2247:9399). Conteúdo genérico aprovado, no lugar
// dos termos bancários do board:
// - "Tipo de operação" (PIX, TED, Boleto) → "Tipo de arquivo" (Documentos,
//   Imagens, Vídeos);
// - os filtros Concluído, Favorecido, Tipo de operação, Data, Conta, Canal,
//   Valor → Status, Responsável, Tipo de arquivo, Data, Projeto,
//   Categoria, Prioridade, Tamanho;
// - "Cobrança recorrente com renovação automática" → "Relatório trimestral
//   de desempenho da equipe";
// - "Status da cobrança" (Todas, Pendentes, Liquidadas) → "Status" (Todas,
//   Pendentes, Concluídas); as Tabs Entradas, Saídas, Agendamentos → Visão
//   geral, Arquivos, Atividades.

export const fileTypes = ["Documentos", "Imagens", "Vídeos"]

export const periods = ["Hoje", "7 dias", "30 dias"]

/** Os Chips com Menu da barra de filtros (Limpar seleção, Transbordo). */
export const filters = [
  "Status",
  "Responsável",
  "Tipo de arquivo",
  "Data",
  "Projeto",
  "Categoria",
  "Prioridade",
  "Tamanho",
]

/** As opções do Menu do Tipo de arquivo (Chip com Menu). */
export const menuOptions = [
  "Documentos",
  "Apresentações",
  "Planilhas",
  "Imagens",
  "Vídeos",
]

const icons = {
  Documentos: File01Icon,
  Imagens: Image01Icon,
  Vídeos: Video01Icon,
} as const

/** O ícone de cada tipo de arquivo, e o calendário dos períodos. */
export const iconOf = (name: string) => (
  <HugeiconsIcon
    icon={icons[name as keyof typeof icons] ?? Calendar03Icon}
    aria-hidden
  />
)

export type ChipSpec = ChipProps & {
  label?: ReactNode
  /** A mão parada sobre o Chip, na fração (x, y) dele. */
  cursor?: { x?: number; y?: number }
}

const noop = () => {}

/**
 * Um Chip Group real.
 * - Com `selection`, o grupo marca os Chips (os `active` dos specs viram o
 *   `defaultValue`), põe o "Todos" no início (`all`, só em seleção única) e
 *   o Limpar no fim (`clear`, só em seleção múltipla), como no componente.
 * - Sem `selection`, cada Chip tem o seu `active` e o Limpar vem do
 *   `onClear` (barra de Chips com Menu). É também como os Não fazer montam
 *   o que o grupo com seleção impede: o "Todos" como um Chip comum, numa
 *   seleção múltipla ou ao lado do Limpar.
 *
 * `overflow` é "wrap" nos exemplos, para o grupo aparecer inteiro; o
 * padrão do componente, a rolagem horizontal, aparece no Transbordo.
 */
export function Group({
  label,
  chips,
  selection,
  all = false,
  clear,
  overflow = "wrap",
  className,
}: {
  label?: string
  chips: ChipSpec[]
  selection?: "single" | "multiple"
  /** Seleção única: o Chip "Todos" do grupo, no início (ou outro texto). */
  all?: boolean | string
  /** O Limpar no fim: `true` habilitado, `"disabled"` sem nada marcado. */
  clear?: boolean | "disabled"
  overflow?: "scroll" | "wrap"
  className?: string
}) {
  const names = (spec: ChipSpec) => String(spec.label)
  return (
    <ChipGroup
      label={label}
      aria-label={label ? undefined : "Filtros"}
      overflow={overflow}
      className={className}
      {...(selection
        ? {
            selection,
            defaultValue: chips.filter((chip) => chip.active).map(names),
            allLabel: all === true ? "Todos" : all || undefined,
            clearable: Boolean(clear),
          }
        : {
            onClear: clear ? noop : undefined,
            clearDisabled: clear === "disabled",
          })}
    >
      {chips.map((spec, index) => {
        const { label: text, cursor, active, ...props } = spec
        const chip = selection ? (
          <Chip value={names(spec)} {...props}>
            {text}
          </Chip>
        ) : (
          <Chip active={active} {...props}>
            {text}
          </Chip>
        )
        return cursor ? (
          <WithCursor key={index} {...cursor}>
            {chip}
          </WithCursor>
        ) : (
          <Fragment key={index}>{chip}</Fragment>
        )
      })}
    </ChipGroup>
  )
}

/** Chips simples a partir dos nomes, com os `active` marcados. */
export const chipsOf = (
  names: string[],
  active: string[] = [],
  extra: (name: string) => ChipProps = () => ({})
): ChipSpec[] =>
  names.map((name) => ({
    label: name,
    active: active.includes(name),
    ...extra(name),
  }))

/** Os Chips com Menu da barra de filtros; o Status com "Concluídas". */
export const filterChips = (count: number): ChipSpec[] =>
  filters
    .slice(0, count)
    .map((name) =>
      name === "Status"
        ? { menu: true, values: ["Concluídas"], label: name }
        : { menu: true, label: name }
    )

/**
 * A mão parada sobre um elemento, com a ponta do dedo em (x, y) dele, em
 * frações da largura e da altura.
 */
export function WithCursor({
  children,
  x = 0.6,
  y = 0.6,
}: {
  children: ReactNode
  x?: number
  y?: number
}) {
  return (
    <span className="relative inline-flex">
      {children}
      <Cursor
        className="absolute z-10"
        style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
      />
    </span>
  )
}

/**
 * Uma tela de 360px com o fundo da página e as colunas do grid do board
 * (linhas tracejadas roxas a 20, 100, 180, 260 e 340px), para as regras de
 * largura. O que passa da tela é cortado, como no board.
 */
export function GridScreen({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative w-90 shrink-0 overflow-hidden bg-background-primary",
        className
      )}
    >
      {[20, 100, 180, 260, 340].map((left) => (
        <span
          key={left}
          aria-hidden
          className="absolute inset-y-0 border-l border-dashed border-[#9747ff]/60"
          style={{ left }}
        />
      ))}
      {children}
    </div>
  )
}

export const longLabel = "Relatório trimestral de desempenho da equipe"
