import type { ReactNode } from "react"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"
import { slug } from "@/tokens/lib"

import { AnnotationNumber, Example, Scenario } from "../layout/doc"
import { accent } from "../layout/tokens"

// Exemplos das regras de uso de Cores.

function Layer({
  number,
  collection,
  name,
  color,
}: {
  number: number
  collection: string
  name: string
  color: string
}) {
  return (
    <div className="flex items-center gap-2">
      <AnnotationNumber number={number} />
      <div className="flex w-72 items-center gap-3 rounded-md border border-border-secondary bg-background-primary p-3">
        <span
          className="size-10 shrink-0 rounded-sm"
          style={{ background: `var(${color})` }}
        />
        <span className="flex flex-col">
          <span className="text-body-small text-text-secondary">
            {collection}
          </span>
          <span className="text-label-medium">{name}</span>
        </span>
      </div>
    </div>
  )
}

/** O caminho de um token semântico até o valor. */
export function ColorLayersExample() {
  const arrow = (
    <HugeiconsIcon
      icon={ArrowDown02Icon}
      size={20}
      className="ml-5.5 text-icon-secondary"
    />
  )
  return (
    <Example label="Caminho de um token no tema claro: 1. Mode, Background/Accent/Strong, aponta para 2. Accent, Background/Strong Light, que aponta para 3. Primitives, Brand/Secondary/700">
      <div className="flex flex-col items-center gap-2">
        <Layer
          number={1}
          collection="Mode"
          name="Background/Accent/Strong"
          color="--s0l-background-accent-strong"
        />
        {arrow}
        <Layer
          number={2}
          collection="Accent"
          name="Background/Strong Light"
          color="--s0l-accent-background-strong-light"
        />
        {arrow}
        <Layer
          number={3}
          collection="Primitives"
          name="Brand/Secondary/700"
          color="--s0l-brand-secondary-700"
        />
      </div>
    </Example>
  )
}

export function ColorNameExample() {
  const parts = ["Background", "Danger", "Soft"]
  return (
    <Example label="Partes do nome Background/Danger/Soft: 1. Background, a propriedade; 2. Danger, a intenção; 3. Soft, a ênfase">
      <div className="flex items-end gap-2 text-heading-small">
        {parts.map((part, index) => (
          <div key={part} className="flex items-end gap-2">
            {index > 0 && <span className="py-2 text-text-secondary">/</span>}
            <span className="flex flex-col items-center gap-2">
              <AnnotationNumber number={index + 1} />
              <span className="rounded-md border border-border-secondary bg-background-primary px-3 py-2">
                {part}
              </span>
            </span>
          </div>
        ))}
      </div>
    </Example>
  )
}

export function ColorEmphasisExample() {
  return (
    <Example label="Ênfases: Soft e Strong em duas Tags Success, e Standard e Display num texto pequeno e num número grande">
      <div className="flex flex-col gap-10">
        <Scenario title="Soft e Strong → Fundos e bordas">
          <div className="flex gap-3">
            <Tag color="success">Pago</Tag>
            <Tag color="success" emphasis="strong">
              Pago
            </Tag>
          </div>
        </Scenario>
        <Scenario title="Standard e Display → Textos e ícones">
          <div className="flex flex-col">
            <span className="text-heading-x-large text-text-success-display">
              98%
            </span>
            <span className="text-body-small text-text-success-standard">
              12% acima do mês passado
            </span>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

/** Um card pequeno; as cores vêm de fora, para comparar tokens e primitivas. */
function InvoiceCard({
  surface = "border-border-secondary bg-background-surface",
  title = "text-text-primary",
  text = "text-text-secondary",
}: {
  surface?: string
  title?: string
  text?: string
}) {
  return (
    <div
      className={cn("flex w-40 flex-col gap-3 rounded-md border p-4", surface)}
    >
      <div className="flex flex-col">
        <span className={cn("text-label-medium", title)}>Fatura de março</span>
        <span className={cn("text-body-small", text)}>Vence em 5 dias</span>
      </div>
      <Button size="sm">Pagar</Button>
    </div>
  )
}

function ThemePanel({
  theme,
  children,
}: {
  theme: "light" | "dark"
  children: ReactNode
}) {
  return (
    <div className={cn(theme, "rounded-lg bg-background-primary p-3")}>
      {children}
    </div>
  )
}

export function ColorThemesDoExample() {
  return (
    <Example
      kind="do"
      label="Um card feito com tokens semânticos, legível nos temas claro e escuro"
    >
      <div className="flex gap-3">
        <ThemePanel theme="light">
          <InvoiceCard />
        </ThemePanel>
        <ThemePanel theme="dark">
          <InvoiceCard />
        </ThemePanel>
      </div>
    </Example>
  )
}

// As primitivas não mudam com o tema: no escuro, o texto some no fundo.
export function ColorThemesDontExample() {
  const raw = {
    surface: "border-(--s0l-gray-200) bg-transparent",
    title: "text-(--s0l-gray-900)",
    text: "text-(--s0l-gray-600)",
  }
  return (
    <Example
      kind="dont"
      label="O mesmo card feito com primitivas: no tema escuro, o texto continua escuro e some no fundo"
    >
      <div className="flex gap-3">
        <ThemePanel theme="light">
          <InvoiceCard {...raw} />
        </ThemePanel>
        <ThemePanel theme="dark">
          <InvoiceCard {...raw} />
        </ThemePanel>
      </div>
    </Example>
  )
}

export function ColorAccentExample() {
  return (
    <Example label="Um Button e uma Tag em cada um dos nove modos de Accent">
      <div className="grid grid-cols-3 gap-x-6 gap-y-6">
        {accent.modes.map((name) => (
          <div
            key={name}
            data-accent={slug(name)}
            className="flex flex-col items-start gap-2"
          >
            <Tag color="accent">{name}</Tag>
            <Button size="sm">Continuar</Button>
          </div>
        ))}
      </div>
    </Example>
  )
}

export function ColorStatusDoExample() {
  return (
    <Example
      kind="do"
      label="Alert Success para um pagamento aprovado e Alert Danger para um recusado"
    >
      <div className="flex w-90 flex-col gap-4">
        <Alert color="success">Pagamento aprovado.</Alert>
        <Alert color="danger">Pagamento recusado. Tente outro cartão.</Alert>
      </div>
    </Example>
  )
}

export function ColorStatusDontExample() {
  return (
    <Example
      kind="dont"
      label="Alert Danger para um pagamento aprovado, e tags de categoria com cores de status"
    >
      <div className="flex w-90 flex-col gap-4">
        <Alert color="danger">Pagamento aprovado.</Alert>
        <div className="flex gap-3">
          <Tag color="danger">Marketing</Tag>
          <Tag color="success">Produto</Tag>
          <Tag color="warning">Design</Tag>
        </div>
      </div>
    </Example>
  )
}

export function ColorPairsDoExample() {
  return (
    <Example
      kind="do"
      label="Texto On Color sobre um fundo Strong e texto Standard sobre um fundo Soft"
    >
      <div className="flex w-80 flex-col gap-4 text-label-medium">
        <p className="rounded-md bg-background-warning-strong p-4 text-text-on-color">
          Sua assinatura vence hoje
        </p>
        <p className="rounded-md bg-background-warning-soft p-4 text-text-warning-standard">
          Sua assinatura vence hoje
        </p>
      </div>
    </Example>
  )
}

export function ColorPairsDontExample() {
  return (
    <Example
      kind="dont"
      label="Texto Standard sobre um fundo Strong e texto Display pequeno sobre um fundo Soft, os dois difíceis de ler"
    >
      <div className="flex w-80 flex-col gap-4 text-label-medium">
        <p className="rounded-md bg-background-warning-strong p-4 text-text-warning-standard">
          Sua assinatura vence hoje
        </p>
        <p className="rounded-md bg-background-warning-soft p-4 text-text-warning-display">
          Sua assinatura vence hoje
        </p>
      </div>
    </Example>
  )
}
