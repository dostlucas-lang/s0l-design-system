import type { ReactNode } from "react"
import { Stats } from "@/components/ui/stats"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"

import { slugify } from "./doc"

// Aba "Acessibilidade" de um componente: a conformidade com a WCAG 2.2, com
// os critérios agrupados pelos princípios (Perceptível, Operável...). Cada
// critério tem o número e o nome como título e uma tabela simples de duas
// colunas, nome do campo e valor, num box com cantos arredondados.
// Cada página passa só os dados; o layout é o mesmo para todos.

/** `accepted`: Design decidiu manter o comportamento, conhecendo o risco. */
export type CriterionStatus = "pass" | "review" | "accepted" | "fail"

export type Criterion = {
  /** Número do critério na WCAG, ex.: "1.1.1". */
  id: string
  name: string
  /** Página "Understanding" do critério no W3C. */
  url: string
  level: "A" | "AA" | "AAA"
  /** Como o critério se aplica ao componente. */
  application: ReactNode
  responsibility: "Componente" | "Produto" | "Compartilhada"
  validation: string
  status: CriterionStatus
}

export type Principle = {
  /** Número do princípio na WCAG, ex.: 1 para Perceptível. */
  number: number
  name: string
  url: string
  criteria: Criterion[]
}

const statuses = {
  pass: { label: "Passa", color: "success" },
  review: { label: "Necessita validação", color: "warning" },
  accepted: { label: "Risco aceito", color: "info" },
  fail: { label: "Falha", color: "danger" },
} as const satisfies Record<CriterionStatus, { label: string; color: string }>

const newTab = <span className="sr-only"> (abre em uma nova aba)</span>

/** Trecho de código no meio do texto, como `aria-label`. */
export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-background-secondary px-1 font-mono text-[0.9em] whitespace-nowrap">
      {children}
    </code>
  )
}

/**
 * Link neutro dentro de um título, com a tipografia do título: como o Link do
 * DS, sublinha no hover. Abre o W3C em uma nova aba.
 */
function HeadingLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm decoration-from-font outline-none [text-underline-position:from-font] hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid"
    >
      {children}
      {newTab}
    </a>
  )
}

/** Um critério: o número e o nome como título, e a tabela num box embaixo. */
function CriterionBlock({ criterion }: { criterion: Criterion }) {
  const id = slugify(`criterio ${criterion.id}`)
  const rows: [string, ReactNode][] = [
    ["Aplicação ao componente", criterion.application],
    ["Responsabilidade", criterion.responsibility],
    ["Método de validação", criterion.validation],
    ["Nível", criterion.level],
    [
      "Status",
      <Tag key="status" color={statuses[criterion.status].color}>
        {statuses[criterion.status].label}
      </Tag>,
    ],
  ]

  // Aparência de tabela: linhas separadas por divisores e uma linha vertical
  // entre o nome do campo e o valor. Em telas estreitas, o valor desce para
  // baixo do nome e o divisor vertical some.
  return (
    <div className="flex flex-col gap-4">
      <h3 id={id} className="text-heading-small text-text-primary">
        <HeadingLink href={criterion.url}>
          {criterion.id} {criterion.name}
        </HeadingLink>
      </h3>
      <dl
        aria-labelledby={id}
        className="overflow-hidden rounded-lg border border-border-secondary"
      >
        {rows.map(([term, value]) => (
          <div
            key={term}
            className="grid grid-cols-1 border-t border-border-secondary first:border-t-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          >
            <dt className="px-5 pt-4 text-label-medium text-text-primary sm:border-r sm:border-border-secondary sm:pb-4">
              {term}
            </dt>
            <dd className="px-5 pt-1 pb-4 text-body-medium text-text-secondary sm:pt-4">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** "Nível A", "Níveis A e AA": os níveis que aparecem nos critérios. */
function levelList(criteria: Criterion[]) {
  const levels = (["A", "AA", "AAA"] as const).filter((level) =>
    criteria.some((c) => c.level === level)
  )
  if (levels.length < 2) return `Nível ${levels.join("")}`
  return `Níveis ${levels.slice(0, -1).join(", ")} e ${levels.at(-1)}`
}

/**
 * Resumo da conformidade em Stats, calculado dos próprios critérios: total
 * avaliado e quantos passam, necessitam validação ou falham, cada um com a
 * porcentagem do total, com o valor na cor do status (Text/Success,
 * Warning e Danger Display). Os quatro aparecem sempre, mesmo com zero, para que
 * todas as páginas de componente tenham o mesmo resumo. O "Risco aceito" (Text/
 * Info Display) só entra quando algum critério tem esse status.
 */
function ComplianceStats({ criteria }: { criteria: Criterion[] }) {
  const total = criteria.length
  const count = (status: CriterionStatus) =>
    criteria.filter((c) => c.status === status).length
  const hasAccepted = count("accepted") > 0
  const share = (n: number) =>
    `${total ? Math.round((n / total) * 100) : 0}% dos critérios`

  const items = [
    {
      label: "Critérios avaliados",
      value: total,
      description: levelList(criteria),
    },
    ...(
      [
        ["pass", "Passam", "text-text-success-display"],
        ["review", "Necessitam validação", "text-text-warning-display"],
        ["accepted", "Com risco aceito", "text-text-info-display"],
        ["fail", "Falham", "text-text-danger-display"],
      ] as const
    )
      .filter(([status]) => status !== "accepted" || hasAccepted)
      .map(([status, label, color]) => ({
        label,
        // Só o valor ganha a cor do status, para reforçar o significado.
        value: <span className={color}>{count(status)}</span>,
        description: share(count(status)),
      })),
  ]

  return (
    <ul
      aria-label="Resumo dos critérios"
      className={cn(
        "grid grid-cols-2 gap-4",
        hasAccepted ? "lg:grid-cols-5" : "lg:grid-cols-4"
      )}
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="rounded-lg border border-border-secondary p-5"
        >
          <Stats size="md" {...item} />
        </li>
      ))}
    </ul>
  )
}

/**
 * Conteúdo da aba "Acessibilidade": o resumo da conformidade em Stats e os
 * critérios por princípio.
 *
 * Hierarquia: cada princípio (h2, Heading Medium) é uma seção separada da
 * anterior por um divisor, como os tópicos de "Regras de uso"; cada critério
 * tem o número e o nome como título (h3) e a tabela num box embaixo.
 */
export function AccessibilityDoc({ principles }: { principles: Principle[] }) {
  return (
    <div className="flex flex-col gap-16">
      <ComplianceStats
        criteria={principles.flatMap((principle) => principle.criteria)}
      />

      {principles.map((principle) => {
        const id = slugify(`${principle.number} ${principle.name}`)
        return (
          <section
            key={principle.number}
            aria-labelledby={id}
            className="flex scroll-mt-8 flex-col gap-8 border-t border-border-secondary pt-12"
          >
            <h2 id={id} className="text-heading-medium text-text-primary">
              {principle.number}.{" "}
              <HeadingLink href={principle.url}>{principle.name}</HeadingLink>
            </h2>
            <div className="flex flex-col gap-10">
              {principle.criteria.map((criterion) => (
                <CriterionBlock key={criterion.id} criterion={criterion} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
