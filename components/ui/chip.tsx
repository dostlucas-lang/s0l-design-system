"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownGroup,
  DropdownTrigger,
} from "@/components/ui/dropdown"

// Mirrors the Figma Chip component: Size (Small / Medium) × State (Default /
// Hover / Disabled) × Active × Menu, with Show Icon. The paddings are the
// Figma ones: 6px (Small) / 10px (Medium) around the content, 2px (Space/100)
// before the icon and after the chevron, 6px around the label. The Figma
// stroke sits inside the frame, so it is an inset ring that takes no space.
// High contrast (forced colors): a border, Highlight when selected, GrayText
// when disabled.
//
// Width (usage rules): hug contents; in a Chip Group, at most ¾ of the group.
// A label that doesn't fit is truncated with "…" and never wraps; the "+X"
// of a Menu chip stays visible. The chip itself is at most as wide as its
// parent (`max-w-full`); the ¾ is set by the Chip Group on each item of its
// row, whose width is known. On the chip, 75% would resolve against any
// parent that hugs its contents (w-max, absolute, an inline-flex wrapper
// such as a Tooltip trigger) and truncate even short labels. A chip outside
// a group takes a max width by class (`max-w-*`) when its space is narrow.
const chipVariants = cva(
  "group/chip relative isolate inline-flex w-fit max-w-full shrink-0 items-center rounded-full text-label-small whitespace-nowrap transition-colors select-none after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid forced-colors:border forced-colors:border-[ButtonText] data-disabled:pointer-events-none forced-colors:data-disabled:border-[GrayText] forced-colors:data-disabled:text-[GrayText] forced-colors:data-active:border-2 forced-colors:data-active:border-[Highlight] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        sm: "min-h-6 px-1.5",
        md: "min-h-8 px-2.5",
      },
      active: {
        // Active=False: Button Secondary stroke, label and icon; Hover fills
        // with Background/Hover under the stroke.
        false:
          "text-button-secondary-standard-label inset-ring inset-ring-button-secondary-standard-border [--chip-icon:var(--s0l-button-secondary-standard-icon)] hover:bg-background-hover data-disabled:inset-ring-border-disabled-soft",
        // Active=True: Background/Accent/Strong with On Color label and icons;
        // Hover is Background/Hover stacked on the fill (::after).
        true: "bg-background-accent-strong text-text-on-color [--chip-icon:var(--s0l-icon-on-color)] hover:after:bg-background-hover data-disabled:bg-background-disabled-strong",
      },
    },
    defaultVariants: {
      size: "md",
      active: false,
    },
  }
)

// Menu chips show what was picked: the labels joined by ", " up to
// `maxLength` characters, and "+X" for the ones that didn't fit. A first
// label longer than `maxLength` is cut with "…".
function formatChipValues(values: readonly string[], maxLength = 40) {
  let text = ""
  let shown = 0

  for (const value of values) {
    const next = shown === 0 ? value : `${text}, ${value}`
    if (next.length > maxLength) break
    text = next
    shown++
  }

  if (shown === 0 && values.length > 0) {
    text = `${values[0].slice(0, maxLength - 1)}…`
    shown = 1
  }

  return { text, rest: values.length - shown }
}

type ChipProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof chipVariants>, "active"> & {
    /**
     * Figma Active: the selected chip, with the Accent fill. A Menu chip is
     * Active while it has `values`, unless this is set.
     */
    active?: boolean
    /** Figma Show Icon: the 16px leading icon. */
    icon?: React.ReactNode
    /**
     * Figma Menu: shows the Chevron Down. Render the chip as the trigger of
     * a Dropdown, Popover or Bottom Sheet (`render={<Chip menu />}`), or use
     * ChipMenu for the multiple-selection Dropdown.
     */
    menu?: boolean
    /**
     * Menu: the picked options' labels. They replace the label (`children`),
     * joined by ", " up to `maxLength` characters, then "+X".
     */
    values?: readonly string[]
    /** Characters of `values` shown before "+X". */
    maxLength?: number
    /**
     * The option this chip stands for in a Chip Group with `selection`:
     * the group marks it Active and toggles it on click.
     */
    value?: string
  }

// Selection of a Chip Group with `selection`, read by its chips.
type ChipGroupSelection = {
  selection: "single" | "multiple"
  value: readonly string[]
  toggle: (value: string) => void
}

const ChipGroupContext = React.createContext<ChipGroupSelection | null>(null)

// A truncated label shows the whole text as a tooltip on hover.
function showFullTextIfTruncated(event: React.PointerEvent<HTMLElement>) {
  const label = event.currentTarget
  label.title =
    label.scrollWidth > label.clientWidth ? (label.textContent ?? "") : ""
}

function Chip({
  className,
  size = "md",
  active: activeProp,
  menu = false,
  icon,
  values,
  maxLength = 40,
  value,
  onClick,
  children,
  ...props
}: ChipProps) {
  const group = React.useContext(ChipGroupContext)
  // In a selection group, the group decides Active (not for Menu chips,
  // which keep their own options).
  const selectable = group && value !== undefined && !menu ? group : null
  const picked = menu && values && values.length > 0 ? values : undefined
  const active = selectable
    ? selectable.value.includes(value!)
    : (activeProp ?? !!picked)
  const { text, rest } = picked
    ? formatChipValues(picked, maxLength)
    : { text: undefined, rest: 0 }

  return (
    <ButtonPrimitive
      data-slot="chip"
      data-active={active || undefined}
      onClick={(event) => {
        onClick?.(event)
        if (selectable && !event.defaultPrevented) selectable.toggle(value!)
      }}
      // A plain chip is a toggle (filter); a Menu chip opens a menu, so its
      // trigger (Popover / Dropdown) sets aria-expanded instead.
      aria-pressed={menu ? undefined : active}
      // The full list, for the labels cut down to "+X".
      title={rest > 0 ? picked?.join(", ") : undefined}
      className={cn(
        chipVariants({ size, active }),
        // State=Disabled: Text / Icon Disabled.
        "data-disabled:text-text-disabled data-disabled:[--chip-icon:var(--s0l-icon-disabled)]",
        className
      )}
      {...props}
    >
      {icon && (
        <span data-slot="chip-icon" className="flex pl-0.5 text-(--chip-icon)">
          {icon}
        </span>
      )}
      {/* min-w-0: the label shrinks inside the chip's max width; the text
          truncates and the "+X" stays whole. */}
      <span data-slot="chip-label" className="flex min-w-0 px-1.5">
        <span
          data-slot="chip-text"
          className="truncate"
          onPointerEnter={showFullTextIfTruncated}
        >
          {picked ? text : children}
        </span>
        {rest > 0 && (
          <span data-slot="chip-rest" className="shrink-0 whitespace-pre">
            {" "}
            +{rest}
          </span>
        )}
      </span>
      {menu && (
        <span
          data-slot="chip-chevron"
          className="flex pr-0.5 text-(--chip-icon)"
        >
          <HugeiconsIcon icon={ArrowDown01Icon} />
        </span>
      )}
    </ButtonPrimitive>
  )
}

type ChipMenuOption = {
  value: string
  label: string
  disabled?: boolean
}

// A Menu chip that opens the Figma Dropdown (Selection Multiple, or the
// Bottom Sheet when `mobile`). Picking options shows them on the chip. For
// another panel (Popover, Date Picker, Bottom Sheet), render <Chip menu
// values={…} /> as that component's trigger instead.
function ChipMenu({
  options,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  mobile = false,
  open,
  onOpenChange,
  header,
  footer,
  children,
  ...props
}: Omit<ChipProps, "menu" | "values" | "value" | "defaultValue"> & {
  options: readonly ChipMenuOption[]
  /** The picked options' `value`s. */
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (value: string[]) => void
  /** Figma Mobile=True: the options open in the Bottom Sheet. */
  mobile?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Dropdown Show Header (a search field or any slot). */
  header?: React.ReactNode
  /** Dropdown Show Footer (actions or any slot). */
  footer?: React.ReactNode
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const value = valueProp ?? uncontrolled
  // Shown in the options' order, not in the order they were picked.
  const values = options
    .filter((option) => value.includes(option.value))
    .map((option) => option.label)

  const toggle = (optionValue: string, checked: boolean) => {
    const next = checked
      ? options
          .map((option) => option.value)
          .filter((item) => item === optionValue || value.includes(item))
      : value.filter((item) => item !== optionValue)
    setUncontrolled(next)
    onValueChange?.(next)
  }

  return (
    <Dropdown
      mobile={mobile}
      open={open}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      <DropdownTrigger render={<Chip {...props} menu values={values} />}>
        {children}
      </DropdownTrigger>
      <DropdownContent header={header} footer={footer}>
        <DropdownGroup>
          {options.map((option) => (
            <DropdownCheckboxItem
              key={option.value}
              disabled={option.disabled}
              checked={value.includes(option.value)}
              onCheckedChange={(checked) => toggle(option.value, checked)}
            >
              {option.label}
            </DropdownCheckboxItem>
          ))}
        </DropdownGroup>
      </DropdownContent>
    </Dropdown>
  )
}

type ChipGroupProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** Group label (Figma .Label). */
  label?: React.ReactNode
  /** Figma "Show Text Help". */
  helpText?: React.ReactNode
  /**
   * When the chips don't fit: "scroll" (default) keeps one line that
   * scrolls sideways; "wrap" breaks into rows (avoid it for long groups).
   */
  overflow?: "scroll" | "wrap"
  /**
   * The group keeps the selection of its chips (those with `value`):
   * "single" marks one at a time, "multiple" any number. Without it, each
   * chip keeps its own `active` (e.g. a bar of Menu chips).
   */
  selection?: "single" | "multiple"
  /** Selected chips' `value`s. */
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (value: string[]) => void
  /**
   * Single selection only: a first chip (usually "Todos") that is Active
   * while nothing else is, and clears the selection.
   */
  allLabel?: React.ReactNode
  /**
   * Multiple selection only: the Ghost "Limpar" button at the end of the
   * list, disabled while nothing is selected. Single selection uses
   * `allLabel` instead.
   */
  clearable?: boolean
  /** The clear button's text. */
  clearLabel?: React.ReactNode
  /**
   * Without `selection` (chips with their own state, like Menu chips):
   * shows the clear button and runs this on click.
   */
  onClear?: () => void
  /** Without `selection`: disables the clear button (nothing to clear). */
  clearDisabled?: boolean
}

// Mirrors the Figma Chip Group: label, help text and the chips (8px between
// chips, 12px between rows when wrapping).
//
// Usage rules applied here: one horizontal line that scrolls by default
// (`overflow`), one kind of selection per group (`selection`), "Todos" only
// in single selection and "Limpar" only in multiple, never both, and
// "Limpar" disabled while nothing is selected.
function ChipGroup({
  label,
  helpText,
  overflow = "scroll",
  selection,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  allLabel,
  clearable = false,
  clearLabel = "Limpar",
  onClear,
  clearDisabled,
  className,
  children,
  ...props
}: ChipGroupProps) {
  const labelId = React.useId()
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const value = valueProp ?? uncontrolled

  const change = (next: string[]) => {
    setUncontrolled(next)
    onValueChange?.(next)
  }

  const context: ChipGroupSelection | null = selection
    ? {
        selection,
        value,
        toggle: (item) => {
          const on = value.includes(item)
          if (selection === "single") {
            // With "Todos", a chip stays picked until another one (or
            // "Todos") is clicked, like a radio.
            if (on && allLabel) return
            change(on ? [] : [item])
          } else {
            change(on ? value.filter((v) => v !== item) : [...value, item])
          }
        },
      }
    : null

  const showAll = selection === "single" && allLabel != null
  const showClear =
    selection === "multiple" ? clearable : !selection && onClear != null
  const clearIsDisabled =
    selection === "multiple" ? value.length === 0 : clearDisabled

  return (
    <div
      role="group"
      data-slot="chip-group"
      aria-labelledby={label ? labelId : undefined}
      className={cn("flex flex-col items-start gap-4", className)}
      {...props}
    >
      {label && (
        <div id={labelId} className="text-label-small text-text-primary">
          {label}
        </div>
      )}
      {helpText && (
        <p className="text-body-small text-text-secondary">{helpText}</p>
      )}
      <div
        data-slot="chip-group-chips"
        data-overflow={overflow}
        className={cn(
          // Each item (a Chip, or a wrapper around one) is at most ¾ of the row
          // and never shrinks: the Chip inside truncates its label instead.
          "flex w-full items-center gap-x-2 gap-y-3 *:max-w-[75%] *:shrink-0",
          overflow === "wrap"
            ? "flex-wrap"
            : // One line that scrolls sideways, without a scrollbar (swipe,
              // trackpad or focus moves it). The 8px of padding, taken back by
              // the negative margin, keeps focus rings and the Hover fill from
              // being clipped without changing the layout.
              "-m-2 w-[calc(100%+1rem)] [scrollbar-width:none] flex-nowrap overflow-x-auto p-2 [&::-webkit-scrollbar]:hidden"
        )}
      >
        <ChipGroupContext.Provider value={context}>
          {showAll && (
            <Chip active={value.length === 0} onClick={() => change([])}>
              {allLabel}
            </Chip>
          )}
          {children}
        </ChipGroupContext.Provider>
        {showClear && (
          <Button
            data-slot="chip-group-clear"
            variant="ghost"
            size="sm"
            className="shrink-0"
            disabled={clearIsDisabled}
            onClick={() => (selection ? change([]) : onClear?.())}
          >
            {clearLabel}
          </Button>
        )}
      </div>
    </div>
  )
}

export {
  Chip,
  ChipGroup,
  ChipMenu,
  chipVariants,
  formatChipValues,
  type ChipGroupProps,
  type ChipMenuOption,
  type ChipProps,
}
