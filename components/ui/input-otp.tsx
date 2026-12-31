"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusSignIcon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import {
  InputLabel,
  InputMessage,
  InputRoot,
  useInputBase,
  type InputBaseProps,
} from "@/components/ui/input-base"

// Mirrors the Figma Input OTP component: Filled × Error, with one .Input OTP
// Item per character (56px square, 16px apart). Hovering the component (not
// focused) paints the Background/Hover of the other Inputs on every item: the
// whole component is one control, and a click always types in the next empty
// item. The Active item shows the
// Focus ring 2px away from its border and the .Type Indicator caret; Error
// paints the Focus Error ring on every item. Label, Text Help and Text Error
// come from the shared Input pieces, as do the Disabled and Read Only colors.
// Read Only stays in the tab order with the Focus ring, without the caret.
type InputOTPProps = Omit<
  React.ComponentProps<typeof OTPInput>,
  "render" | "children" | "className"
> &
  Pick<
    InputBaseProps,
    "label" | "requirement" | "info" | "helpText" | "error"
  > & {
    /** Classes for the root, around the label, items and messages. */
    className?: string
    /** Custom groups and items; one group with `maxLength` items by default. */
    children?: React.ReactNode
  }

function InputOTP({
  className,
  containerClassName,
  label,
  requirement,
  info,
  helpText,
  error,
  id,
  value,
  defaultValue,
  disabled,
  readOnly,
  maxLength,
  children,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputOTPProps) {
  const base = useInputBase({
    id,
    value,
    defaultValue,
    disabled,
    readOnly,
    error,
    helpText,
    ariaInvalid,
  })

  return (
    <InputRoot
      data-slot="input-otp"
      state={base.state}
      invalid={base.invalid}
      filled={base.filled}
      className={cn("w-fit", className)}
      // On iOS and with `pasteTransformer`, input-otp handles the paste itself
      // and ignores `readonly`.
      onPasteCapture={
        readOnly
          ? (event) => {
              event.preventDefault()
              event.stopPropagation()
            }
          : undefined
      }
    >
      <InputLabel
        state={base.state}
        htmlFor={base.inputId}
        label={label}
        requirement={requirement}
        required={props.required}
        info={info}
      />
      <OTPInput
        id={base.inputId}
        data-slot="input-otp-input"
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        aria-invalid={base.invalid || undefined}
        aria-describedby={cn(ariaDescribedBy, base.messageId) || undefined}
        spellCheck={false}
        containerClassName={cn(
          "flex items-center gap-[min(1rem,2.5vw)] has-disabled:cursor-not-allowed",
          containerClassName
        )}
        className="disabled:cursor-not-allowed"
        {...props}
      >
        {children ?? (
          <InputOTPGroup>
            {Array.from({ length: maxLength }, (_, index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        )}
      </OTPInput>
      <InputMessage id={base.messageId} error={Boolean(error)}>
        {base.message}
      </InputMessage>
    </InputRoot>
  )
}

// Figma "Inputs": items 16px apart, down to 8px on narrow screens.
function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-[min(1rem,2.5vw)]", className)}
      {...props}
    />
  )
}

// Figma .Input OTP Item: State (Default / Hover / Active) × Filled × Error.
// 56px, shrinking with the screen down to 40px so six fit in 320px
// (WCAG 1.4.10).
function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, isActive } = inputOTPContext?.slots[index] ?? {}
  // The hidden input covers every item, so :hover never reaches one: the
  // hover comes from the component, as in the other Inputs (not while focused).
  const hovering = inputOTPContext?.isHovering && !inputOTPContext.isFocused

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      data-hover={hovering || undefined}
      data-filled={char != null || undefined}
      className={cn(
        "relative isolate flex aspect-square w-[clamp(2.5rem,calc((100vw-5rem)/6),3.5rem)] shrink-0 items-center justify-center rounded-md border border-border-primary bg-background-surface text-body-medium text-text-primary transition-colors after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:transition-colors group-data-[state=default]/input:data-hover:after:bg-background-hover",
        "outline-offset-2 outline-border-accent-strong group-data-invalid/input:outline-3 group-data-invalid/input:outline-border-danger-strong group-data-invalid/input:outline-solid group-data-[state=default]/input:data-[active=true]:outline-3 group-data-[state=default]/input:data-[active=true]:outline-solid group-data-[state=read-only]/input:data-[active=true]:outline-3 group-data-[state=read-only]/input:data-[active=true]:outline-solid",
        "group-data-[state=disabled]/input:border-border-disabled-soft group-data-[state=disabled]/input:text-text-disabled group-data-[state=read-only]/input:border-border-disabled-soft group-data-[state=read-only]/input:text-text-read-only",
        className
      )}
      {...props}
    >
      {char}
      {/* .Type Indicator: 1.5px × 16px, after the character when filled. */}
      {isActive && (
        <span
          aria-hidden
          data-slot="input-otp-caret"
          className="h-4 w-[1.5px] animate-caret-blink bg-icon-primary group-data-[state=read-only]/input:hidden"
        />
      )}
    </div>
  )
}

// Not in the Figma component: splits the items into groups, like 123–456.
function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center text-icon-secondary group-data-[state=disabled]/input:text-icon-disabled [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <HugeiconsIcon icon={MinusSignIcon} />
    </div>
  )
}

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  type InputOTPProps,
}
