import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import { screenScale } from "./fit"

// Peças dos exemplos: o Tooltip fixo, as anotações no roxo do Figma e os
// esqueletos em miniatura (página e modal), desenhados só com formas e
// tokens do DS, para o exemplo falar da regra e não do conteúdo.

export type TooltipSide = "top" | "bottom"
export type TooltipAlign = "start" | "center" | "end"

/** Onde o pointer fica na caixa: do lado oposto ao `side`. */
const tooltipPointer: Record<TooltipSide, string> = {
  top: "top-full",
  bottom: "bottom-full rotate-180",
}
const tooltipPointerAlign: Record<TooltipAlign, string> = {
  start: "left-3",
  center: "left-1/2 -translate-x-1/2",
  end: "right-3",
}

/**
 * A caixa do Tooltip com o pointer, sem trigger (Largura, Label concisa).
 * Copia o visual do Tooltip do DS (components/ui/tooltip.tsx): fundo
 * Background/Inverse/Primary, raio Medium, Shadow/Small, 32px de altura
 * mínima, até 240px de largura, Label/Small e o pointer de 12 × 6px.
 */
export function TooltipBox({
  side = "top",
  align = "center",
  className,
  children,
}: {
  side?: TooltipSide
  align?: TooltipAlign
  className?: string
  children: ReactNode
}) {
  return (
    <span
      data-part="tooltip"
      className={cn(
        "relative flex min-h-8 w-max max-w-60 items-center justify-center rounded-md bg-background-inverse-primary px-3 py-1 text-center text-label-small text-text-inverse-primary shadow-sm",
        className
      )}
    >
      {children}
      <span
        data-part="tooltip-pointer"
        className={cn(
          "absolute h-1.5 w-3 bg-background-inverse-primary [clip-path:polygon(0_0,100%_0,50%_100%)]",
          tooltipPointer[side],
          tooltipPointerAlign[align]
        )}
      />
    </span>
  )
}

const tooltipPlace: Record<TooltipSide, string> = {
  top: "bottom-full mb-4",
  bottom: "top-full mt-4",
}
const tooltipPlaceAlign: Record<TooltipAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
}

/**
 * Um Tooltip sempre aberto, preso ao elemento (por padrão, acima e
 * centralizado nele), para os exemplos. O Tooltip do DS é posicionado sobre a página (fora da moldura)
 * e muda de lado perto das bordas; este fica dentro da moldura e não se move.
 * A caixa é a `TooltipBox`, a 16px do elemento.
 */
export function StaticTooltip({
  label,
  side = "top",
  align = "center",
  tooltipClassName,
  className,
  children,
}: {
  label: ReactNode
  side?: TooltipSide
  align?: TooltipAlign
  /** Classes de quem recebe o Tooltip (o elemento e a caixa juntos). */
  className?: string
  /** Classes da caixa do Tooltip, por exemplo para animá-la. */
  tooltipClassName?: string
  children: ReactNode
}) {
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      <TooltipBox
        side={side}
        align={align}
        className={cn(
          "absolute",
          tooltipPlace[side],
          tooltipPlaceAlign[align],
          tooltipClassName
        )}
      >
        {label}
      </TooltipBox>
    </span>
  )
}

/**
 * O `StaticTooltip` parado sobre uma parte do componente (`selector`),
 * medida na tela (dividindo por `screenScale`): o Tooltip real, ou o do
 * navegador (`title`), não abre dentro do exemplo. O `flex` em volta do
 * Tooltip tira a linha de texto, que o empurraria para baixo: a caixa fica a
 * 16px da parte, sem contar a seta. O espaço de cima vem em `className`.
 */
export function PartTip({
  selector,
  tip,
  className,
  children,
}: {
  selector: string
  tip: ReactNode
  /** A largura e o espaço de cima (`w-70 pt-16`). */
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [spot, setSpot] = useState<{ left: number; top: number } | null>(null)

  useLayoutEffect(() => {
    const root = ref.current
    const part = root?.querySelector(selector)
    if (!root || !part) return
    const measure = () => {
      const scale = screenScale(root)
      const a = root.getBoundingClientRect()
      const b = part.getBoundingClientRect()
      setSpot({
        left: (b.left + b.width / 2 - a.left) / scale,
        top: (b.top - a.top) / scale,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [selector])

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
      {spot && (
        <span className="absolute flex" style={spot}>
          <StaticTooltip label={tip}>
            <span />
          </StaticTooltip>
        </span>
      )}
    </div>
  )
}

/**
 * O Tooltip aberto sobre o Icon Help de um campo da família Input (o botão
 * da label do `InputLabel`, que não recebe filhos). O espaço de cima
 * (`pt-16`) é o do Tooltip de duas linhas; um de três linhas pede mais
 * (`pt-21`). Usado no Input Area e no Input Text.
 */
export function LabelTip({
  tip,
  className,
  children,
}: {
  tip: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <PartTip
      selector="[data-slot=label] button"
      tip={tip}
      className={cn("w-70 pt-16", className)}
    >
      {children}
    </PartTip>
  )
}

// Anotações -------------------------------------------------------------------
// Peças de anotação no roxo #9747FF do Figma (não é token do DS), como as
// legendas (AnnotationLabel) e os números (AnnotationNumber) em doc.tsx.

/**
 * Uma cota de largura: a linha de 8px de altura com marcas nas pontas, na
 * largura do pai, e a legenda (Body/Medium) 8px acima (.Measurements Width
 * Top, 40px de altura) ou abaixo (`labelBelow`, .Measurements Width Bottom).
 */
export function WidthMeasurement({
  label,
  labelBelow = false,
  className,
}: {
  label: string
  labelBelow?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2",
        labelBelow ? "flex-col-reverse" : "flex-col",
        className
      )}
    >
      <p className="text-body-medium leading-[1.5] whitespace-nowrap text-[#9747ff]">
        {label}
      </p>
      <span className="relative block h-2 w-full">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#9747ff]" />
        <span className="absolute inset-y-0 left-0 w-px bg-[#9747ff]" />
        <span className="absolute inset-y-0 right-0 w-px bg-[#9747ff]" />
      </span>
    </div>
  )
}

/**
 * A cota vertical, o espelho de `WidthMeasurement`: a medida à esquerda e a
 * linha com as pontas, da altura do elemento ao lado (a área de seleção do
 * Checkbox).
 */
export function HeightMeasurement({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <p className="text-body-medium leading-[1.5] whitespace-nowrap text-[#9747ff]">
        {label}
      </p>
      <span className="relative block h-full w-2 self-stretch">
        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#9747ff]" />
        <span className="absolute inset-x-0 top-0 h-px bg-[#9747ff]" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-[#9747ff]" />
      </span>
    </div>
  )
}

/**
 * A largura de um container com as margens laterais de 24px marcadas: faixas
 * roxas claras com uma linha tracejada na borda de fora. O conteúdo fica
 * centralizado na vertical, entre as margens.
 */
export function MarginFrame({
  align = "start",
  className,
  children,
}: {
  align?: "start" | "end"
  /** A altura e o alinhamento, quando o conteúdo tem mais de uma linha. */
  className?: string
  children: ReactNode
}) {
  const margin =
    "absolute inset-y-0 w-6 border-dashed border-[#9747ff] bg-[#9747ff]/20 [border-image:repeating-linear-gradient(to_bottom,#9747ff_0_4px,transparent_4px_8px)_1]"
  return (
    <div
      className={cn(
        "relative flex h-22 w-95 items-center px-6",
        align === "end" ? "justify-end" : "justify-start",
        className
      )}
    >
      <span aria-hidden className={cn(margin, "left-0 border-l")} />
      <span aria-hidden className={cn(margin, "right-0 border-r")} />
      {children}
    </div>
  )
}

/** Uma seta de anotação na horizontal: uma linha de 1px com a ponta. */
export function AnnotationArrow({
  direction,
  className,
}: {
  direction: "left" | "right"
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex items-center text-[#9747ff]",
        direction === "right" && "-scale-x-100",
        className
      )}
    >
      <svg
        viewBox="0 0 4.5 7.4"
        width={4.5}
        height={7.4}
        className="-mr-1 shrink-0"
      >
        <path
          d="M4 .5 .8 3.7 4 6.9"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px flex-1 bg-current" />
    </span>
  )
}

// Página em miniatura ---------------------------------------------------------
// O padrão dos exemplos em esqueleto, como no Figma (Screen): só formas, nos
// tokens primitivos de cinza do DS (gray-100 a gray-500) e nas cores do
// Button. A página tem 360 × 228px.

/**
 * Um botão em miniatura (58 × 20px, label de 39 × 6px): primário cheio,
 * secundário com borda, ghost só a label. Com `danger`, nas cores do Button
 * destrutivo. Em espaços estreitos, encolhe; `className` muda a largura.
 */
export function MiniButton({
  variant,
  danger = false,
  size = "md",
  className,
}: {
  variant: "primary" | "secondary" | "ghost"
  danger?: boolean
  /** `sm`: 48 × 20px com label de 28px, para o modal em miniatura. */
  size?: "md" | "sm"
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex h-5 min-w-0 items-center justify-center rounded-sm",
        size === "sm" ? "w-12" : "w-[58px]",
        variant === "primary" &&
          (danger
            ? "bg-button-primary-danger-background"
            : "bg-button-primary-standard-background"),
        variant === "secondary" &&
          (danger
            ? "border border-button-secondary-danger-border"
            : "border border-gray-300"),
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 max-w-[calc(100%-1rem)] rounded-[2px]",
          size === "sm" ? "w-7" : "w-[39px]",
          variant === "primary"
            ? "bg-white-alpha-500"
            : danger
              ? variant === "ghost"
                ? "bg-button-ghost-danger-label"
                : "bg-button-secondary-danger-label"
              : "bg-gray-300"
        )}
      />
    </span>
  )
}

/** Um campo em miniatura: 16px de altura, ou a área de texto (`area`). */
function MiniField({ area = false }: { area?: boolean }) {
  return (
    <span className={cn("rounded-sm bg-gray-100", area ? "h-20" : "h-4")} />
  )
}

/** A barra do navegador, com três pontos. */
function MiniBrowserBar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-3 shrink-0 items-center gap-0.5 bg-gray-500 px-2.5",
        className
      )}
    >
      <span className="size-1 rounded-full bg-background-primary" />
      <span className="size-1 rounded-full bg-background-primary" />
      <span className="size-1 rounded-full bg-background-primary" />
    </span>
  )
}

/** A barra do navegador e a barra do topo. */
export function MiniChrome() {
  return (
    <>
      <MiniBrowserBar />
      <span className="h-5 shrink-0 bg-gray-100" />
    </>
  )
}

/**
 * Uma página inteira em miniatura (360 × 228px): a barra do navegador, a
 * barra do topo e, centralizado, um formulário de 248px com quatro campos,
 * uma área de texto e as ações (`actions`) no rodapé, a 20px dela.
 */
export function MiniPage({
  actions,
  overlay,
  top,
  beforeForm,
  floating,
  section = false,
}: {
  actions: ReactNode
  /** Um overlay sobre a página inteira, como um `MiniModal`, no centro. */
  overlay?: ReactNode
  /**
   * Logo abaixo da barra do topo, nas margens do conteúdo: na coluna de
   * 248px, como a seção e o formulário (ex.: `MiniAlert`).
   */
  top?: ReactNode
  /** Dentro do formulário, logo acima dos campos, a 10px deles. */
  beforeForm?: ReactNode
  /** Flutuando sobre a página, no canto inferior direito (ex.: `MiniToast`). */
  floating?: ReactNode
  /**
   * Uma seção de conteúdo (título e duas linhas de texto) entre o topo e o
   * formulário, para afastar o formulário do topo da página.
   */
  section?: boolean
}) {
  return (
    <div className="relative flex w-90 flex-col overflow-hidden rounded-[6px] border border-gray-200 bg-background-primary">
      <MiniChrome />
      {top && (
        <div className="mx-auto flex w-62 max-w-[calc(100%-2rem)] flex-col gap-1.5 pt-3">
          {top}
        </div>
      )}
      {section && (
        <div className="mx-auto flex w-62 max-w-[calc(100%-2rem)] flex-col gap-2 pt-3 pb-2">
          <span className="h-3 w-24 rounded-[2px] bg-gray-300" />
          <span className="h-2 rounded-[2px] bg-gray-200" />
          <span className="h-2 w-3/4 rounded-[2px] bg-gray-200" />
          <span className="mt-2 h-px bg-gray-200" />
        </div>
      )}
      <div className="mx-auto flex w-62 max-w-[calc(100%-2rem)] flex-col pt-3 pb-3">
        {beforeForm && (
          <div className="mb-2.5 flex flex-col gap-1.5">{beforeForm}</div>
        )}
        <div className="grid grid-cols-2 gap-x-2 gap-y-2.5">
          <MiniField />
          <MiniField />
          <MiniField />
          <MiniField />
          <span className="col-span-2 grid">
            <MiniField area />
          </span>
        </div>
        <div className="mt-5 flex items-center gap-2.5">{actions}</div>
      </div>
      {floating && (
        <div className="absolute right-3 bottom-3 flex">{floating}</div>
      )}
      {overlay && (
        <div className="absolute inset-0 flex items-center justify-center bg-background-overlay">
          {overlay}
        </div>
      )}
    </div>
  )
}

/**
 * Um modal em miniatura (198 × 114px), como no Figma: o título, o X de
 * fechar, duas linhas de texto e as ações (`actions`, botões `sm`) no rodapé.
 */
export function MiniModal({
  actions,
  className,
}: {
  actions: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-[198px] max-w-[calc(100%-2rem)] flex-col rounded-[6px] bg-background-primary px-3 pt-3.5 pb-3",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="h-3 w-16 rounded-[2px] bg-gray-300" />
        <svg
          viewBox="0 0 6 6"
          className="mr-1.5 size-1.5 text-gray-400"
          aria-hidden
        >
          <path d="M0 0L6 6M6 0L0 6" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <span className="mt-2.5 h-2 rounded-[2px] bg-gray-300" />
      <span className="mt-2 h-2 rounded-[2px] bg-gray-300" />
      <div className="mt-[22px] flex items-center gap-2.5">{actions}</div>
    </div>
  )
}

/**
 * Uma tela em miniatura, para regras de posição em relação a ela: `web`
 * (360 × 228px, com a barra do navegador) ou `mobile` (180 × 320px, uma
 * tela de 360 × 640px na metade do tamanho, sem moldura de aparelho). Os
 * filhos ficam por cima da área da página, sobre um overlay mais claro que
 * o real, para as anotações em roxo aparecerem. Com `overlay={false}`, a
 * página fica sem overlay (o Toast, que não bloqueia a tela).
 */
export function MiniScreen({
  device,
  overlay = true,
  beforeForm,
  children,
}: {
  device: "web" | "mobile"
  overlay?: boolean
  /** No fluxo da página, entre o título e os campos. */
  beforeForm?: ReactNode
  children?: ReactNode
}) {
  const web = device === "web"
  return (
    <div
      className={cn(
        "flex flex-col rounded-[6px] border border-gray-200 bg-background-primary",
        web ? "h-57 w-90" : "h-80 w-45"
      )}
    >
      {web && <MiniBrowserBar className="rounded-t-[5px]" />}
      <div data-part="screen" className="relative flex-1">
        <div className="flex h-full flex-col">
          <span className="h-5 shrink-0 bg-gray-100" />
          <div
            className={cn(
              "flex flex-1 flex-col gap-2.5 pt-3",
              web ? "mx-auto w-62" : "px-4"
            )}
          >
            <span className="h-3 w-24 rounded-[2px] bg-gray-300" />
            {beforeForm}
            <div className={cn("grid gap-2", web && "grid-cols-2")}>
              <MiniField />
              <MiniField />
              <MiniField />
              <MiniField />
            </div>
            <MiniField area />
          </div>
        </div>
        {overlay && (
          <span className="absolute inset-0 rounded-b-[5px] bg-background-overlay opacity-25" />
        )}
        {children}
      </div>
    </div>
  )
}

// Alert e Toast em miniatura --------------------------------------------------

const miniAlertColors = {
  info: "border-border-info-soft bg-background-info-soft [--dot:var(--color-icon-info-standard)]",
  success:
    "border-border-success-soft bg-background-success-soft [--dot:var(--color-icon-success-standard)]",
  warning:
    "border-border-warning-soft bg-background-warning-soft [--dot:var(--color-icon-warning-standard)]",
  danger:
    "border-border-danger-soft bg-background-danger-soft [--dot:var(--color-icon-danger-standard)]",
}

/**
 * Um Alert em miniatura (20px de altura): a caixa nas cores do Alert do DS
 * (Background e Border Soft), o ícone como um ponto e o texto como uma barra.
 * Ocupa a largura de onde está, como o Alert.
 */
export function MiniAlert({
  color = "danger",
  className,
}: {
  color?: keyof typeof miniAlertColors
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex h-5 w-full items-center gap-1.5 rounded-[3px] border px-2",
        miniAlertColors[color],
        className
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-(--dot)" />
      <span className="h-1.5 w-1/2 rounded-[2px] bg-(--dot) opacity-60" />
    </span>
  )
}

/**
 * Um Toast em miniatura (120 × 28px): o fundo Inverse do Toast do DS, com
 * sombra, o ícone como um ponto e o texto como uma barra.
 */
export function MiniToast({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-7 w-30 items-center gap-1.5 rounded-[3px] bg-background-inverse-primary px-2 shadow-md",
        className
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-toast-icon-success" />
      <span className="h-1.5 flex-1 rounded-[2px] bg-white-alpha-500" />
    </span>
  )
}

/**
 * O contêiner pai dos exemplos de largura: bordas tracejadas e, quando há
 * `margins`, as áreas que sobram dos lados do componente em roxo a 20%
 * (como o .Frame Width do Figma). O roxo #9747FF é a cor de anotação do
 * Figma, não um token.
 */
export function ContainerFrame({
  children,
  margins = false,
  marginsAbove = false,
  className,
}: {
  children: ReactNode
  margins?: boolean
  /**
   * Desenha as margens e as bordas tracejadas por cima do componente, como
   * no board do Input Area, em que o componente fica atrás da marcação.
   */
  marginsAbove?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex w-100 border-x border-dashed border-[#9747ff] bg-background-primary py-6",
        className
      )}
    >
      {margins && !marginsAbove && <Margins />}
      {children}
      {marginsAbove && (
        <>
          {margins && <Margins className="z-10" />}
          {/* As bordas de novo, por cima do componente (-1px: a borda do
              contêiner fica fora da área do absolute). */}
          <span className="pointer-events-none absolute -inset-x-px inset-y-0 z-10 border-x border-dashed border-[#9747ff]" />
        </>
      )}
    </div>
  )
}

function Margins({ className }: { className?: string }) {
  return (
    <>
      <span
        className={cn(
          "absolute inset-y-0 left-0 w-5 bg-[#9747ff]/20",
          className
        )}
      />
      <span
        className={cn(
          "absolute inset-y-0 right-0 w-5 bg-[#9747ff]/20",
          className
        )}
      />
    </>
  )
}
