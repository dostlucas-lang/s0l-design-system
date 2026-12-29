"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { MinusSignIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

// Mirrors the Figma Checkbox component:
// - State: Default, Read Only (`readOnly`), Disabled (`disabled`)
// - Active (`checked`) and Indeterminate (`indeterminate`)
// - Error (`error`): the 3px Border/Danger/Strong ring 2px away from the box,
//   like Focus, and the message as Text Error under the label.
// - Show Label / Label Position / Description / Nested as props
// The accent fill only applies to an interactive box; Read Only and Disabled
// keep an outlined box with a tinted mark. Read Only stays in the tab order
// with Focus, so keyboard users find its value, but Space doesn't change it.
//
// Accessibility:
// - The name is the label alone (aria-labelledby); the description and the
//   error message are its description (aria-describedby).
// - Without a label, pass `aria-label` or `aria-labelledby`.
// - While focused, the Focus ring replaces the Error ring, so the focused box
//   stays visible among other boxes in error; the message still describes it.
// - Tap area: with a label, the whole field selects, 8px past it above and
//   below (40px with a one-line label), without changing the layout. That is
//   half the 16px between options, so neighbours touch but never overlap; it
//   sits behind the text, so a link in the label still works. A checkbox
//   without a label keeps the box's 24px.
// - In Windows high contrast (forced colors), Disabled is drawn in GrayText.

type CheckboxGroupContextValue = {
  /** The group's error: every checkbox in it shows the Error ring. */
  invalid: boolean
  /** The id of the parent checkbox's label, set by a `parent` Checkbox. */
  parentLabelId?: string
  setParentLabelId: (id: string | undefined) => void
}

const CheckboxGroupContext =
  React.createContext<CheckboxGroupContextValue | null>(null)

// Set inside CheckboxNestedGroup: its checkboxes render as Nested.
const CheckboxNestedContext = React.createContext(false)

// True for an aria-invalid value that means invalid.
function isInvalid(value: React.AriaAttributes["aria-invalid"]) {
  return value !== undefined && value !== false && value !== "false"
}

function joinIds(...ids: (string | undefined)[]) {
  return ids.filter(Boolean).join(" ") || undefined
}

const warned = new Set<string>()

// Dev-only: a checkbox with no label and no aria-label has no name.
function useNameWarning(
  hasName: boolean,
  ref: React.RefObject<HTMLElement | null>
) {
  React.useEffect(() => {
    const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } })
      .process?.env?.NODE_ENV
    if (hasName || env === "production" || warned.has("name")) return
    // A wrapping <label> written by the app still names it.
    if (ref.current?.closest("label")) return
    warned.add("name")
    console.warn(
      "[S0L] Checkbox: without `label`, pass `aria-label` or `aria-labelledby` so screen readers can name it."
    )
  }, [hasName, ref])
}

function CheckboxBox({
  className,
  invalid = false,
  ...props
}: CheckboxPrimitive.Root.Props & { invalid?: boolean }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-invalid={invalid || undefined}
      aria-invalid={invalid || undefined}
      className={cn(
        "group/checkbox relative flex size-6 shrink-0 items-center justify-center rounded-sm border-2 border-icon-secondary outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid",
        // Error ring; Focus replaces it while focused.
        "data-invalid:not-focus-visible:outline-3 data-invalid:not-focus-visible:outline-offset-2 data-invalid:not-focus-visible:outline-border-danger-strong data-invalid:not-focus-visible:outline-solid",
        "not-data-readonly:not-data-disabled:data-checked:border-transparent not-data-readonly:not-data-disabled:data-checked:bg-background-accent-strong not-data-readonly:not-data-disabled:data-checked:text-icon-on-color",
        "not-data-readonly:not-data-disabled:data-indeterminate:border-transparent not-data-readonly:not-data-disabled:data-indeterminate:bg-background-accent-strong not-data-readonly:not-data-disabled:data-indeterminate:text-icon-on-color",
        "data-readonly:border-icon-read-only data-readonly:text-icon-read-only",
        "data-disabled:cursor-not-allowed data-disabled:border-icon-disabled data-disabled:text-icon-disabled",
        "forced-colors:data-disabled:border-[GrayText] forced-colors:data-disabled:text-[GrayText]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center"
      >
        <HugeiconsIcon
          icon={Tick02Icon}
          size={16}
          strokeWidth={2.4}
          absoluteStrokeWidth
          className="group-data-indeterminate/checkbox:hidden"
        />
        <HugeiconsIcon
          icon={MinusSignIcon}
          size={16}
          strokeWidth={2.4}
          absoluteStrokeWidth
          className="hidden group-data-indeterminate/checkbox:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

type CheckboxProps = CheckboxPrimitive.Root.Props & {
  /** Figma "Label" (Show Label). Without it only the box renders. */
  label?: React.ReactNode
  /** Figma "Description" (Show Description). */
  description?: React.ReactNode
  /**
   * Figma Error=True: paints the Error ring and shows this as Text Error.
   * `true` paints the ring alone; give the message somewhere else then.
   */
  error?: React.ReactNode
  /** Figma "Label Position". */
  labelPosition?: "right" | "left"
  /** Figma "Nested": indents the checkbox under a parent one. */
  nested?: boolean
  /** Figma "Show Nest Indicator": the └ connector of a nested checkbox. */
  showNestIndicator?: boolean
}

function Checkbox({
  label,
  description,
  error,
  labelPosition = "right",
  nested: nestedProp,
  showNestIndicator = true,
  className,
  id,
  parent,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: CheckboxProps) {
  const group = React.useContext(CheckboxGroupContext)
  const inNestedGroup = React.useContext(CheckboxNestedContext)
  const nested = nestedProp ?? inNestedGroup
  const baseId = React.useId()
  const fieldId = id ?? baseId
  const labelId = `${fieldId}-label`
  const descriptionId = `${fieldId}-description`
  const errorId = `${fieldId}-error`
  const fieldRef = React.useRef<HTMLElement | null>(null)

  const hasLabel = Boolean(label)
  const hasDescription = Boolean(description)
  const hasMessage = Boolean(error) && typeof error !== "boolean"
  const invalid =
    Boolean(error) || isInvalid(ariaInvalid) || Boolean(group?.invalid)

  // A parent checkbox lends its label to the group of its children.
  const setParentLabelId = group?.setParentLabelId
  React.useEffect(() => {
    if (!parent || !hasLabel || !setParentLabelId) return
    setParentLabelId(labelId)
    return () => setParentLabelId(undefined)
  }, [parent, hasLabel, labelId, setParentLabelId])

  useNameWarning(
    hasLabel ||
      Boolean(props["aria-label"]) ||
      Boolean(props["aria-labelledby"]),
    fieldRef
  )

  const box = (
    <CheckboxBox
      ref={fieldRef}
      id={id}
      parent={parent}
      invalid={invalid}
      aria-labelledby={hasLabel ? labelId : undefined}
      aria-describedby={joinIds(
        hasDescription ? descriptionId : undefined,
        hasMessage ? errorId : undefined,
        ariaDescribedBy
      )}
      {...props}
      className={!hasLabel && !nested && !hasMessage ? className : undefined}
    />
  )

  if (!hasLabel && !nested && !hasMessage) return box

  const textColor = props.disabled
    ? "text-text-disabled forced-colors:text-[GrayText]"
    : props.readOnly
      ? "text-text-read-only"
      : undefined

  const text = (hasLabel || hasMessage) && (
    <span className="flex min-w-0 flex-col">
      {hasLabel && (
        <span
          id={labelId}
          data-slot="checkbox-label"
          className={cn("text-body-medium text-text-primary", textColor)}
        >
          {label}
        </span>
      )}
      {hasDescription && (
        <span
          id={descriptionId}
          data-slot="checkbox-description"
          className={cn("text-body-small text-text-secondary", textColor)}
        >
          {description}
        </span>
      )}
      {hasMessage && (
        <span
          id={errorId}
          data-slot="checkbox-error"
          className="text-body-small text-text-danger-standard"
        >
          {error}
        </span>
      )}
    </span>
  )

  return (
    <label
      data-slot="checkbox-field"
      className={cn(
        "relative isolate inline-flex items-start gap-3 before:absolute before:inset-x-0 before:-inset-y-2 before:-z-10",
        props.disabled ? "cursor-not-allowed" : "cursor-pointer",
        className
      )}
    >
      {nested && (
        <span
          data-slot="checkbox-nest"
          aria-hidden="true"
          className="relative w-8 shrink-0 self-stretch"
        >
          {showNestIndicator && (
            <span className="absolute top-0 left-5 h-[13px] w-2 border-b border-l border-border-primary" />
          )}
        </span>
      )}
      {labelPosition === "left" && text}
      {box}
      {labelPosition === "right" && text}
    </label>
  )
}

// Mirrors the Figma Checkbox Group: label, checkboxes (Direction) and help
// text. The group is named by its label and described by the help text, or by
// the error message while there is one. For a parent checkbox, pass
// `allValues`, a `<Checkbox parent />` and the children in a
// CheckboxNestedGroup.
function CheckboxGroup({
  label,
  helpText,
  error,
  direction = "vertical",
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: CheckboxGroupPrimitive.Props & {
  /** Group label (Figma .Label). */
  label?: React.ReactNode
  /** Figma "Show Text Help". Hidden while an error is shown. */
  helpText?: React.ReactNode
  /**
   * The group's error: every checkbox shows the Error ring and this shows as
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
  const [parentLabelId, setParentLabelId] = React.useState<string>()
  const hasError = Boolean(error) && typeof error !== "boolean"
  const message = hasError ? error : helpText

  const context = React.useMemo(
    () => ({ invalid: Boolean(error), parentLabelId, setParentLabelId }),
    [error, parentLabelId]
  )

  return (
    <CheckboxGroupContext.Provider value={context}>
      <CheckboxGroupPrimitive
        data-slot="checkbox-group"
        data-direction={direction}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={joinIds(
          message ? messageId : undefined,
          ariaDescribedBy
        )}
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
            data-slot={
              hasError ? "checkbox-group-error" : "checkbox-group-help"
            }
            className={cn(
              "text-body-small",
              hasError ? "text-text-danger-standard" : "text-text-secondary"
            )}
          >
            {message}
          </p>
        )}
      </CheckboxGroupPrimitive>
    </CheckboxGroupContext.Provider>
  )
}

// The children of a parent checkbox: a group named by the parent's label, so
// screen readers tell which options belong to it. Its checkboxes render as
// Nested. Put it right after the `<Checkbox parent />`, inside a
// CheckboxGroup with `allValues`.
function CheckboxNestedGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const group = React.useContext(CheckboxGroupContext)
  return (
    <CheckboxNestedContext.Provider value={true}>
      <div
        role="group"
        data-slot="checkbox-nested-group"
        aria-labelledby={group?.parentLabelId}
        className={cn("flex flex-col items-start gap-4", className)}
        {...props}
      />
    </CheckboxNestedContext.Provider>
  )
}

export { Checkbox, CheckboxGroup, CheckboxNestedGroup, type CheckboxProps }
