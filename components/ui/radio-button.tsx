"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

// Mirrors the Figma Radio Button component:
// - State: Default, Read Only (`readOnly`), Disabled (`disabled`)
// - Active (`checked`, from the group value)
// - Show Label / Label Position / Description as props
// The accent fill only applies to an interactive radio; Read Only and
// Disabled keep an outlined circle with a tinted bullet. Read Only stays in
// the tab order with Focus, so keyboard users find its value (like the
// Checkbox); Disabled leaves it. Both can come from the radio or its group.
//
// Accessibility:
// - The name is the label alone (aria-labelledby); the description is its
//   description (aria-describedby).
// - The group is named by its label and described by the help text, or by
//   the error message while there is one; without a label, pass
//   `aria-label` or `aria-labelledby` to the RadioGroup.
// - The group's `error` paints the Error ring on every radio: 3px
//   Border/Danger/Strong 2px away, like Focus, which replaces it while
//   focused.
// - In Windows high contrast (forced colors), the bullet and the ring are
//   drawn in system colors, and Disabled in GrayText.

type RadioGroupContextValue = {
  /** Disabled from the group: the radios leave the tab order. */
  disabled: boolean
  /** The group's error: every radio shows the Error ring. */
  invalid: boolean
}

const RadioGroupContext = React.createContext<RadioGroupContextValue>({
  disabled: false,
  invalid: false,
})

function joinIds(...ids: (string | undefined)[]) {
  return ids.filter(Boolean).join(" ") || undefined
}

const warned = new Set<string>()

// Dev-only warnings for missing names.
function warnOnce(key: string, message: string) {
  const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } })
    .process?.env?.NODE_ENV
  if (env === "production" || warned.has(key)) return
  warned.add(key)
  console.warn(`[S0L] ${message}`)
}

function RadioButtonCircle({ className, ...props }: RadioPrimitive.Root.Props) {
  const group = React.useContext(RadioGroupContext)
  return (
    <RadioPrimitive.Root
      data-slot="radio-button"
      data-invalid={group.invalid || undefined}
      // Only when disabled: an explicit undefined would drop Base UI's
      // tabIndex (roving focus inside the group).
      {...((props.disabled || group.disabled) && { tabIndex: -1 })}
      className={cn(
        "group/radio-button relative flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-icon-secondary outline-none not-data-disabled:focus-visible:outline-3 not-data-disabled:focus-visible:outline-offset-2 not-data-disabled:focus-visible:outline-border-accent-strong not-data-disabled:focus-visible:outline-solid",
        // Error ring; Focus replaces it while focused.
        "data-invalid:not-focus-visible:outline-3 data-invalid:not-focus-visible:outline-offset-2 data-invalid:not-focus-visible:outline-border-danger-strong data-invalid:not-focus-visible:outline-solid",
        "not-data-readonly:not-data-disabled:data-checked:border-transparent not-data-readonly:not-data-disabled:data-checked:bg-background-accent-strong not-data-readonly:not-data-disabled:data-checked:text-icon-on-color",
        "data-readonly:border-icon-read-only data-readonly:text-icon-read-only",
        "data-disabled:cursor-not-allowed data-disabled:border-icon-disabled data-disabled:text-icon-disabled",
        // High contrast: the fill is dropped, so the ring and the bullet
        // carry the state.
        "forced-colors:border-[CanvasText] forced-colors:data-checked:border-[Highlight] forced-colors:data-disabled:border-[GrayText]",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-button-indicator"
        className="size-2 rounded-full bg-current forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none group-data-disabled/radio-button:forced-colors:bg-[GrayText]"
      />
    </RadioPrimitive.Root>
  )
}

function RadioButton({
  label,
  description,
  labelPosition = "right",
  className,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioPrimitive.Root.Props & {
  /** Figma "Label" (Show Label). Without it only the circle renders. */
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

  const unnamed = !label && !props["aria-label"] && !props["aria-labelledby"]
  React.useEffect(() => {
    if (unnamed)
      warnOnce(
        "radio-name",
        "RadioButton: without `label`, pass `aria-label` or `aria-labelledby`."
      )
  }, [unnamed])

  if (!label) {
    return (
      <RadioButtonCircle
        id={id}
        aria-describedby={ariaDescribedBy}
        className={className}
        {...props}
      />
    )
  }

  // Read Only and Disabled also come from the group, so the text follows the
  // radio's data attributes instead of its props.
  const text = (
    <span className="flex min-w-0 flex-col">
      <span
        id={labelId}
        data-slot="radio-button-label"
        className="text-body-medium text-text-primary group-has-data-readonly/radio-button-field:text-text-read-only group-has-data-disabled/radio-button-field:text-text-disabled group-has-data-disabled/radio-button-field:forced-colors:text-[GrayText]"
      >
        {label}
      </span>
      {description && (
        <span
          id={descriptionId}
          data-slot="radio-button-description"
          className="text-body-small text-text-secondary group-has-data-readonly/radio-button-field:text-text-read-only group-has-data-disabled/radio-button-field:text-text-disabled group-has-data-disabled/radio-button-field:forced-colors:text-[GrayText]"
        >
          {description}
        </span>
      )}
    </span>
  )

  return (
    <label
      data-slot="radio-button-field"
      className={cn(
        "group/radio-button-field inline-flex cursor-pointer items-start gap-3 has-data-readonly:cursor-default has-data-disabled:cursor-not-allowed",
        className
      )}
    >
      {labelPosition === "left" && text}
      <RadioButtonCircle
        id={id}
        aria-labelledby={labelId}
        aria-describedby={joinIds(
          description ? descriptionId : undefined,
          ariaDescribedBy
        )}
        {...props}
      />
      {labelPosition === "right" && text}
    </label>
  )
}

// Mirrors the Figma Radio Group: label, radio buttons (Direction) and help
// text, 16px apart. `error` is the group's Error state (Text Error in place
// of the help text).
function RadioGroup({
  label,
  helpText,
  error,
  direction = "vertical",
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioGroupPrimitive.Props & {
  /** Group label (Figma .Label). */
  label?: React.ReactNode
  /** Figma "Show Text Help". Hidden while an error is shown. */
  helpText?: React.ReactNode
  /**
   * The group's error: every radio shows the Error ring and this shows as
   * Text Error under them. `true` paints the rings alone.
   */
  error?: React.ReactNode
  /** Figma "Direction". */
  direction?: "vertical" | "horizontal"
  "aria-describedby"?: string
}) {
  const id = React.useId()
  const labelId = `${id}-label`
  const messageId = `${id}-message`
  const hasError = Boolean(error) && typeof error !== "boolean"
  const message = hasError ? error : helpText
  const invalid = Boolean(error)

  const unnamed = !label && !props["aria-label"] && !props["aria-labelledby"]
  React.useEffect(() => {
    if (unnamed)
      warnOnce(
        "radio-group-name",
        "RadioGroup: without `label`, pass `aria-label` or `aria-labelledby` so screen readers say what the options answer."
      )
  }, [unnamed])

  const context = React.useMemo(
    () => ({ disabled: Boolean(props.disabled), invalid }),
    [props.disabled, invalid]
  )

  return (
    <RadioGroupContext.Provider value={context}>
      <RadioGroupPrimitive
        data-slot="radio-group"
        data-direction={direction}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={joinIds(
          message ? messageId : undefined,
          ariaDescribedBy
        )}
        aria-invalid={invalid || undefined}
        className={cn("flex flex-col gap-4", className)}
        {...props}
      >
        {label && (
          <div id={labelId} className="text-label-small text-text-primary">
            {label}
          </div>
        )}
        <div
          className={cn(
            "flex gap-4",
            direction === "vertical" ? "flex-col items-start" : "flex-wrap"
          )}
        >
          {children}
        </div>
        {message && (
          <p
            id={messageId}
            data-slot={hasError ? "radio-group-error" : "radio-group-help"}
            className={cn(
              "text-label-small",
              hasError ? "text-text-danger-standard" : "text-text-secondary"
            )}
          >
            {message}
          </p>
        )}
      </RadioGroupPrimitive>
    </RadioGroupContext.Provider>
  )
}

export { RadioButton, RadioGroup }
