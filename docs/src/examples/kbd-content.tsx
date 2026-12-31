import type { ReactNode } from "react"
import { ArrowUpBigIcon, CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { ListItem } from "@/components/ui/list-item"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { TooltipBox } from "../layout/schematic"

// Conteúdo comum dos exemplos do Kbd: atalhos de um produto qualquer. Os
// exemplos ficam direto no fundo do box, sem fundo branco (pedido da pessoa).
// O Kbd usa Background/Secondary, a mesma cor do box: aparece pela borda.

export function CommandKey() {
  return (
    <Kbd label="Command">
      <HugeiconsIcon icon={CommandIcon} />
    </Kbd>
  )
}

export function ShiftKey() {
  return (
    <Kbd label="Shift">
      <HugeiconsIcon icon={ArrowUpBigIcon} />
    </Kbd>
  )
}

/** ⌘ + um caractere. */
export function CommandKeys({ children }: { children: string }) {
  return (
    <KbdGroup>
      <CommandKey />
      <Kbd>{children}</Kbd>
    </KbdGroup>
  )
}

/** Teclas escritas por extenso. O "+" entre elas é do Kbd Group. */
export function NamedKeys({ keys }: { keys: string[] }) {
  return (
    <KbdGroup>
      {keys.map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </KbdGroup>
  )
}

export type Row = { label: string; right: ReactNode }

/** Uma lista com a ação à esquerda e o atalho (ou a Tag) à direita. */
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <div className="w-80">
      {rows.map(({ label, right }) => (
        <ListItem key={label} label={label} contentCustomRight={right} />
      ))}
    </div>
  )
}

/**
 * O texto de um Tooltip parado com o Kbd. O `data-slot` é o do Tooltip real: é
 * por ele que o Kbd vira Inverse sozinho. 8px entre o texto e as teclas, com
 * os paddings do Tooltip.
 */
export function TooltipKeys({
  label,
  children,
}: {
  label?: string
  children: ReactNode
}) {
  return (
    <span data-slot="tooltip-content" className="flex items-center gap-2">
      {label}
      {children}
    </span>
  )
}

/**
 * O Tooltip parado sobre o Trigger, um Button em hover com a mão em cima, como
 * no uso real (pedido da pessoa). A caixa fica a 16px do Button.
 */
export function HoveredTooltip({
  tip,
  icon,
  label,
}: {
  tip: ReactNode
  icon: IconSvgElement
  /** O nome do Button. */
  label: string
}) {
  useForcedStates()
  return (
    <span className="flex w-max flex-col items-center gap-4">
      <TooltipBox>{tip}</TooltipBox>
      <span className="relative flex">
        <Button
          variant="secondary"
          iconOnly
          aria-label={label}
          data-force-hover
        >
          <HugeiconsIcon icon={icon} />
        </Button>
        <Cursor className="absolute top-6 left-6" />
      </span>
    </span>
  )
}
