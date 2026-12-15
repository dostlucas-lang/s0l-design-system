import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar, type CalendarProps } from "@/components/ui/calendar"
import { DatePicker, type DatePickerProps } from "@/components/ui/date-picker"

import { Cursor } from "../layout/cursor"
import { screenScale } from "../layout/fit"
import { useForcedStates } from "../layout/forced-states"

// Peças comuns dos exemplos do Date Picker.
//
// O painel real abre num portal (Popover), fora da moldura: `StaticPanel` é
// uma cópia parada com a superfície do PopoverContent (Background/Primary,
// Border/Secondary, Border/Radius/Medium, Shadow/Medium, sem padding, como o
// `panelClassName` do Date Picker), o Calendar real dentro e o footer com os
// Buttons reais (o `DatePickerFooter` não é exportado). O campo é o
// DatePicker real, fechado.
//
// As datas são as do board: 16/01/2026 selecionado e marcado como hoje (o
// `today` do Calendar), e 13/02/2026 no fim do intervalo.

export const MONTH = new Date(2026, 0, 1)
export const DAY = new Date(2026, 0, 16)
export const RANGE = { from: DAY, to: new Date(2026, 1, 13) }

/** A superfície do painel (PopoverContent com o `panelClassName`). */
export function StaticPanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="date-picker-content"
      className={cn(
        "flex w-fit flex-col gap-0 overflow-hidden rounded-md border border-border-secondary bg-background-primary p-0 text-body-medium text-text-primary shadow-md",
        className
      )}
    >
      {children}
    </div>
  )
}

/** O footer do painel no desktop: Cancelar e Aplicar, 12px entre eles. */
export function PanelFooter() {
  return (
    <div
      data-slot="date-picker-footer"
      className="flex items-center justify-end gap-3 border-t border-border-primary px-4 py-3"
    >
      <Button variant="secondary" size="sm">
        Cancelar
      </Button>
      <Button size="sm">Aplicar</Button>
    </div>
  )
}

/** O Calendar de janeiro de 2026, com o dia 16 marcado como hoje. */
export function MonthCalendar(props: CalendarProps) {
  return props.range ? (
    // Sempre os dois meses: o `Example` reduz o painel na proporção.
    <Calendar defaultMonth={MONTH} today={DAY} fitScreen={false} {...props} />
  ) : (
    <Calendar defaultMonth={MONTH} today={DAY} selected={DAY} {...props} />
  )
}

/** O painel com o Calendar de um mês e, se pedido, o footer. */
export function DayPanel({
  footer = true,
  calendar,
  className,
}: {
  footer?: boolean
  calendar?: CalendarProps
  className?: string
}) {
  return (
    <StaticPanel className={className}>
      <MonthCalendar {...calendar} />
      {footer && <PanelFooter />}
    </StaticPanel>
  )
}

/** O campo real, fechado, com a label "Data". */
export function DateField(props: Exclude<DatePickerProps, { range: true }>) {
  return <DatePicker label="Data" {...props} />
}

/**
 * O campo com o painel aberto embaixo, a 12px (o `sideOffset` do Date Picker),
 * alinhado à esquerda do campo (`align="start"`).
 */
export function FieldWithPanel({
  value = DAY,
  footer = true,
  className,
}: {
  value?: Date
  footer?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex w-max flex-col items-start gap-3", className)}>
      <DateField defaultValue={value} />
      <DayPanel footer={footer} />
    </div>
  )
}

const find =
  (selector: string) =>
  (root: HTMLElement): HTMLElement | null =>
    root.querySelector<HTMLElement>(selector)

/**
 * A mão do `Cursor` sobre uma parte real (o seletor, dentro dos filhos):
 * a ponta do dedo no centro da parte, que fica em hover
 * (`data-force-hover`). Mede de novo quando o exemplo muda de tamanho.
 */
export function PointAt({
  selector,
  hover = true,
  children,
  className,
}: {
  selector: string
  hover?: boolean
  children: ReactNode
  className?: string
}) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    // A parte é procurada de novo a cada medida: o conteúdo pode trocar
    // depois de montar (o Calendar levado à visualização de mês ou de ano).
    let target: HTMLElement | null = null
    const measure = () => {
      const next = find(selector)(root)
      if (next !== target) {
        target?.removeAttribute("data-force-hover")
        target = next
        if (hover) target?.setAttribute("data-force-hover", "")
      }
      if (!target) return
      const k = screenScale(root)
      const origin = root.getBoundingClientRect()
      const rect = target.getBoundingClientRect()
      setPoint({
        x: (rect.left + rect.width / 2 - origin.left) / k,
        y: (rect.top + rect.height / 2 - origin.top) / k,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    const mutations = new MutationObserver(measure)
    mutations.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
      target?.removeAttribute("data-force-hover")
    }
  }, [selector, hover])

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
      {point && (
        <Cursor
          className="absolute"
          style={{ left: point.x - 1, top: point.y - 1 }}
        />
      )}
    </div>
  )
}

/**
 * Um estado fixo no campo (`data-force-hover` ou
 * `data-force-focus-within`), aplicado na borda do Input Text, que o
 * DatePicker não deixa receber props.
 */
export function ForceField({
  state,
  children,
}: {
  state: "hover" | "focus-within"
  children: ReactNode
}) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const field = ref.current?.querySelector("[data-slot=input-text-field]")
    field?.setAttribute(`data-force-${state}`, "")
    return () => field?.removeAttribute(`data-force-${state}`)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
