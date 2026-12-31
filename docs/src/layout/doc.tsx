import { useLayoutEffect, useRef, type ReactNode } from "react"
import {
  AlertCircleIcon,
  Cancel01Icon,
  LinkSquare02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { Link } from "@/components/ui/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

import { storybookDocsUrl } from "../storybook"
import { StorybookIcon } from "./storybook-icon"

// Peças de uma página de documentação. Uma página é:
//
//   <DocPage title description>
//     <DocTopic title>
//       <DocRow example={…}>texto</DocRow>   ← metade texto, metade exemplo
//     </DocTopic>
//   </DocPage>
//
// Um tópico de "Fazer / Não fazer" tem uma DocRow por bloco, para que cada
// texto fique alinhado ao seu exemplo.

/**
 * Página de um componente: cabeçalho, link para o Storybook e as abas
 * "Regras de uso" (`children`) e "Acessibilidade" (`accessibility`).
 */
export function DocPage({
  title,
  description,
  storyTitle,
  children,
  extraTabs = [],
  accessibility,
}: {
  title: string
  description: string
  /** `title` da story do componente (ex.: "Components/Button"). */
  storyTitle?: string
  /** Conteúdo da aba "Regras de uso". */
  children: ReactNode
  /** Abas entre as duas (as listas de tokens das páginas de Foundations). */
  extraTabs?: { value: string; label: string; content: ReactNode }[]
  /** Conteúdo da aba "Acessibilidade". */
  accessibility?: ReactNode
}) {
  return (
    <article className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-6 py-12 md:px-12">
      {/* Título e descrição à esquerda, link do Storybook à direita (alinhado
          ao título). Em telas estreitas, o link desce para baixo do texto. */}
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="flex flex-col gap-3">
          <h1 className="text-heading-x-large text-text-primary">{title}</h1>
          <p className="max-w-[640px] text-body-large text-text-secondary">
            {description}
          </p>
        </div>
        {storyTitle && (
          <Link
            href={storybookDocsUrl(storyTitle)}
            target="_blank"
            rel="noreferrer"
            color="neutral"
            size="sm"
            iconLeft={<StorybookIcon />}
            iconRight={<HugeiconsIcon icon={LinkSquare02Icon} aria-hidden />}
            className="shrink-0 self-start md:mt-3"
          >
            Ver no Storybook
            <span className="sr-only"> (abre em uma nova aba)</span>
          </Link>
        )}
      </header>

      <Tabs defaultValue="rules" className="gap-0">
        {/* A linha de baixo das Tabs ocupa toda a largura da página. */}
        <TabsList className="w-full">
          <TabsTrigger value="rules">Regras de uso</TabsTrigger>
          {extraTabs.map(({ value, label }) => (
            <TabsTrigger key={value} value={value}>
              {label}
            </TabsTrigger>
          ))}
          <TabsTrigger value="accessibility">Acessibilidade</TabsTrigger>
        </TabsList>
        <TabsContent value="rules" className="flex flex-col gap-16 pt-12">
          {children}
        </TabsContent>
        {extraTabs.map(({ value, content }) => (
          <TabsContent
            key={value}
            value={value}
            className="flex flex-col gap-16 pt-12"
          >
            {content}
          </TabsContent>
        ))}
        <TabsContent
          value="accessibility"
          className="flex flex-col gap-16 pt-12"
        >
          {accessibility ?? (
            <p className="text-body-large text-text-secondary">
              Documentação de acessibilidade em construção.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </article>
  )
}

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function DocTopic({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const id = slugify(title)
  return (
    <section
      aria-labelledby={id}
      className="flex scroll-mt-8 flex-col gap-8 border-t border-border-secondary pt-12 first:border-t-0 first:pt-0"
    >
      <h2 id={id} className="text-heading-medium text-text-primary">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** Uma linha do tópico: texto à esquerda, exemplo à direita. */
export function DocRow({
  children,
  example,
}: {
  children: ReactNode
  example: ReactNode
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col gap-3 text-body-medium text-text-primary">
        {children}
      </div>
      {example}
    </div>
  )
}

export type Guidance = "do" | "dont" | "caution"

// .Example Do / Don't / Caution no Figma: faixa de 4px à esquerda na cor
// Icon/*/Display e um selo redondo (.Doc Icon) Background/*/Strong com o
// ícone do DS: tick-02, cancel-01 e alert-circle, os mesmos Hugeicons que os
// componentes usam (Alert, Toast, Checkbox...).
const guidance = {
  do: {
    label: "Fazer",
    icon: Tick02Icon,
    stripe: "border-icon-success-display",
    badge: "bg-background-success-strong",
  },
  dont: {
    label: "Não fazer",
    icon: Cancel01Icon,
    stripe: "border-icon-danger-display",
    badge: "bg-background-danger-strong",
  },
  caution: {
    label: "Cuidado",
    icon: AlertCircleIcon,
    stripe: "border-icon-warning-display",
    badge: "bg-background-warning-strong",
  },
} as const

/** Título de um bloco de texto à esquerda do exemplo (ex.: "Content Left"). */
export function RowLabel({ children }: { children: ReactNode }) {
  return <p className="text-label-medium text-text-primary">{children}</p>
}

/** Título "Fazer" / "Não fazer" / "Cuidado" de um bloco de orientações. */
export function GuidanceLabel({ kind }: { kind: Guidance }) {
  return <RowLabel>{guidance[kind].label}</RowLabel>
}

/**
 * Moldura de um exemplo (.Example no Figma): fundo Background/Secondary, cantos
 * retos e 40px de respiro, com o conteúdo centralizado.
 *
 * Com `kind`, vira o exemplo de "Fazer", "Não fazer" ou "Cuidado": ganha a
 * faixa colorida à esquerda e o selo com o ícone no canto, e 72px no topo para
 * o selo.
 *
 * O exemplo é só ilustração: `inert` tira os componentes do foco e da leitura
 * de tela, e `label` descreve a imagem.
 *
 * Regra de todos os boxes: quando o conteúdo não cabe na largura (dentro do
 * padding), ele encolhe por inteiro, na proporção, em vez de rolar ou de
 * ser cortado. Ver `FitContent`. O conteúdo é um bloco só, centralizado.
 */
export function Example({
  label,
  kind,
  children,
  className,
}: {
  label: string
  kind?: Guidance
  children: ReactNode
  className?: string
}) {
  const style = kind && guidance[kind]
  return (
    <figure
      role="img"
      aria-label={style ? `${style.label}: ${label}` : label}
      className={cn(
        "relative flex min-h-60 items-center justify-center overflow-x-auto bg-background-secondary p-10",
        style && ["flex-col border-l-4 pt-18", style.stripe],
        className
      )}
    >
      {style && (
        <span
          className={cn(
            "absolute top-4 left-3 z-10 flex size-8 items-center justify-center rounded-full text-icon-on-color",
            style.badge
          )}
        >
          <HugeiconsIcon icon={style.icon} size={20} aria-hidden />
        </span>
      )}
      <FitContent column={Boolean(style)}>{children}</FitContent>
    </figure>
  )
}

/**
 * Centraliza o conteúdo do exemplo e, quando ele é mais largo que o espaço,
 * reduz tudo na proporção (`scale`). Nunca aumenta. A largura natural é a
 * do conteúdo sem caber: com o espaço disponível, o que passar dele conta.
 * Para isso, os exemplos usam larguras fixas (`w-80`), sem `max-w-full`.
 *
 * Mede de novo quando o box ou o conteúdo muda de tamanho. As medidas são
 * feitas e aplicadas direto no DOM, sem render, para não piscar.
 */
function FitContent({
  column,
  children,
}: {
  column: boolean
  children: ReactNode
}) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const fit = () => {
      const available = o.clientWidth
      i.style.width = `${available}px`
      i.style.transform = ""
      o.style.height = ""
      // "safe center" alinha ao começo quando passa: scrollWidth conta tudo.
      const natural = i.scrollWidth
      if (natural <= available + 0.5) return
      const k = available / natural
      i.style.width = `${natural}px`
      i.style.transform = `scale(${k})`
      o.style.height = `${i.offsetHeight * k}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(o)
    Array.from(i.children).forEach((child) => observer.observe(child))
    let active = true
    document.fonts?.ready.then(() => active && fit())
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={outer} inert className="w-full min-w-0">
      <div
        ref={inner}
        className={cn(
          // shrink-0: o bloco não se espreme na linha flex; passa e encolhe.
          "flex origin-top-left *:shrink-0",
          column
            ? "flex-col items-center-safe"
            : "items-center justify-center-safe"
        )}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * Número de anotação dos exemplos ("1.", "2."...), ligado à lista numerada do
 * texto. O roxo #9747FF é a cor de anotação do Figma, não um token do DS.
 */
export function AnnotationNumber({
  number,
  className,
}: {
  number: number
  className?: string
}) {
  return (
    <span
      className={cn(
        "w-3.5 text-body-medium leading-[1.5] whitespace-nowrap text-[#9747ff]",
        className
      )}
    >
      {number}.
    </span>
  )
}

/**
 * Legenda de anotação dentro de um exemplo, como "Confirmação → Botão
 * destrutivo primário": nomeia o cenário que vem logo abaixo. Usa o mesmo
 * roxo de anotação do Figma do AnnotationNumber.
 */
export function AnnotationLabel({ children }: { children: ReactNode }) {
  return <p className="text-body-small text-[#9747ff]">{children}</p>
}

/**
 * Um cenário com título roxo (`AnnotationLabel`): 24px do título ao
 * cenário. Vários cenários no mesmo box ficam numa coluna com `gap-10`.
 */
export function Scenario({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

/** Caixa de um exemplo que ainda não foi feito: a moldura com "Exemplo". */
export function ExamplePlaceholder({
  kind,
  className,
}: {
  kind?: Guidance
  className?: string
}) {
  return (
    <Example label="Exemplo em breve" kind={kind} className={className}>
      <span className="text-label-small text-text-secondary">Exemplo</span>
    </Example>
  )
}

/** Lista com bullets do texto de um tópico. */
export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

/**
 * Lista numerada com termo em destaque (ex.: "Label: descrição"). `start`
 * continua a numeração de uma lista anterior.
 */
export function TermList({
  items,
  start,
}: {
  /** Sem `description`, o item é só o termo, sem os dois-pontos. */
  items: { term: string; description?: ReactNode }[]
  start?: number
}) {
  return (
    <ol start={start} className="flex list-decimal flex-col gap-1 pl-5">
      {items.map(({ term, description }) => (
        <li key={term}>
          {description === undefined ? (
            <strong className="font-semibold">{term}</strong>
          ) : (
            <>
              <strong className="font-semibold">{term}:</strong> {description}
            </>
          )}
        </li>
      ))}
    </ol>
  )
}
