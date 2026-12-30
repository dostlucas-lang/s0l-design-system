"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

// Mirrors the Figma Toggle Switch component:
// - State: Default, Read Only (`readOnly`), Disabled (`disabled`)
// - Active (`checked`)
// - Show Label / Label Position / Description as props
// Default is a 44 × 24px pill with a 3px inset: Background/Disabled/Strong
// off, Background/Accent/Strong on, and an 18px Icon/On Color button with the
// Shadows/X-Small shadow. Read Only and Disabled are outlined instead (2px
// Icon/Read Only or Icon/Disabled) with a 14px button in the same color.
// With a label, the clickable area goes 8px past it above and below (40px
// tall on one line), without taking space, like the Checkbox and Radio Button.
// Read Only stays in the tab order with Focus, so keyboard users find its
// value (like the Checkbox); Disabled leaves it.
//
// Accessibility:
// - The name is the label alone (aria-labelledby); the description is its
//   description (aria-describedby). Without a label, pass `aria-label`.
// - In Windows high contrast (forced colors) the pill is outlined and the
//   button is drawn in a system color (Highlight when on), so on and off
//   stay apart; Disabled uses GrayText.
function ToggleSwitchControl({
  className,
  ...props
}: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="toggle-switch"
      // Only when disabled: an explicit undefined would drop Base UI's tabIndex.
      {...(props.disabled && { tabIndex: -1 })}
      className={cn(
        "group/toggle-switch relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-background-disabled-strong p-[3px] transition-colors outline-none not-data-readonly:not-data-disabled:data-checked:bg-background-accent-strong",
        "not-data-disabled:focus-visible:outline-3 not-data-disabled:focus-visible:outline-offset-2 not-data-disabled:focus-visible:outline-border-accent-strong not-data-disabled:focus-visible:outline-solid",
        "data-readonly:border-2 data-readonly:border-icon-read-only data-readonly:bg-transparent",
        "data-disabled:cursor-not-allowed data-disabled:border-2 data-disabled:border-icon-disabled data-disabled:bg-transparent",
        "forced-colors:border-2 forced-colors:border-[CanvasText] forced-colors:data-disabled:border-[GrayText]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="toggle-switch-button"
        className={cn(
          "pointer-events-none block size-[18px] rounded-full bg-icon-on-color shadow-[0_1px_2px_0_rgb(10_13_20/0.03)] transition-transform data-checked:translate-x-5",
          "group-data-readonly/toggle-switch:size-3.5 group-data-readonly/toggle-switch:bg-icon-read-only group-data-readonly/toggle-switch:shadow-none",
          "group-data-disabled/toggle-switch:size-3.5 group-data-disabled/toggle-switch:bg-icon-disabled group-data-disabled/toggle-switch:shadow-none",
          "forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none group-data-disabled/toggle-switch:forced-colors:bg-[GrayText] forced-colors:data-checked:bg-[Highlight]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

function ToggleSwitch({
  label,
  description,
  labelPosition = "right",
  className,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SwitchPrimitive.Root.Props & {
  /** Figma "Label" (Show Label). Without it only the toggle renders. */
  label?: React.ReactNode
  /** Figma "Description" (Show Description). */
  description?: React.ReactNode
  /** Figma "Label Position". */
  labelPosition?: "right" | "left"
}) {
  const baseId = React.useId()
  const fieldId = id ?? baseId
  const labelId = `${fieldId}-label`
  const descriptionId = `${fieldId}-description`

  if (!label) {
    return (
      <ToggleSwitchControl
        id={id}
        aria-describedby={ariaDescribedBy}
        className={className}
        {...props}
      />
    )
  }

  const textColor = props.disabled
    ? "text-text-disabled forced-colors:text-[GrayText]"
    : props.readOnly
      ? "text-text-read-only"
      : undefined

  const text = (
    <span className="flex min-w-0 flex-col">
      <span
        id={labelId}
        data-slot="toggle-switch-label"
        className={cn("text-body-medium text-text-primary", textColor)}
      >
        {label}
      </span>
      {description && (
        <span
          id={descriptionId}
          data-slot="toggle-switch-description"
          className={cn("text-body-small text-text-secondary", textColor)}
        >
          {description}
        </span>
      )}
    </span>
  )

  return (
    <label
      data-slot="toggle-switch-field"
      className={cn(
        "relative isolate inline-flex items-start gap-3 before:absolute before:inset-x-0 before:-inset-y-2 before:-z-10",
        props.disabled
          ? "cursor-not-allowed"
          : props.readOnly
            ? "cursor-default"
            : "cursor-pointer",
        className
      )}
    >
      {labelPosition === "left" && text}
      <ToggleSwitchControl
        id={id}
        aria-labelledby={labelId}
        aria-describedby={
          [description ? descriptionId : undefined, ariaDescribedBy]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...props}
      />
      {labelPosition === "right" && text}
    </label>
  )
}

export { ToggleSwitch }
