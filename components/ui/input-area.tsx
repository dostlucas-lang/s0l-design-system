"use client"

import * as React from "react"

import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import {
  InputClearButton,
  InputLabel,
  InputMessage,
  InputRoot,
  clearControl,
  inputControlClassName,
  inputFieldClassName,
  inputIconClassName,
  useInputBase,
  type InputBaseProps,
} from "@/components/ui/input-base"

// Mirrors the Figma Input Area component: State (Default / Hover / Active /
// Disabled / Read Only) × Filled × Error, plus Resizable. It shares the label,
// field, Focus ring and messages with Input Text.
//
// The <textarea> fills the whole field so the browser's resize grip sits in the
// field corner. Its padding reserves room for the icon, Button Clear and the
// Resize Area, minus the 1px border Figma draws inside the frame. The native
// grip is hidden in WebKit/Blink and the Figma Resize Handle is drawn on top,
// tinted with the border token.
//
// The field grows with the content up to 152px and then scrolls (Transbordo
// de Value in the docs). Dragging the Resize Handle lifts that limit, so the
// user can open the field further by hand. The field is never narrower than
// 140px.
type InputAreaProps = React.ComponentProps<"textarea"> &
  InputBaseProps & {
    /** Leading 20px icon. */
    icon?: IconSvgElement
    /**
     * Lets the user resize the field vertically and shows the Resize Handle.
     * Resizing by hand lifts the 152px limit of the automatic height.
     */
    resizable?: boolean
  }

function InputArea({
  className,
  fieldClassName,
  label,
  requirement,
  info,
  helpText,
  error,
  icon,
  resizable = true,
  clearable = true,
  clearLabel,
  onClear,
  id,
  value,
  defaultValue,
  disabled,
  readOnly,
  onChange,
  onPointerDown,
  ref,
  rows = 1,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputAreaProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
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
  const showClear = clearable && base.showClear
  // Set once the user grabs the Resize Area: from then on, the height is
  // theirs and the 152px limit no longer applies.
  const [resized, setResized] = React.useState(false)

  const setRefs = (node: HTMLTextAreaElement | null) => {
    textareaRef.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }

  return (
    <InputRoot
      data-slot="input-area"
      state={base.state}
      invalid={base.invalid}
      filled={base.filled}
      className={cn("min-w-35", className)}
    >
      <InputLabel
        state={base.state}
        htmlFor={base.inputId}
        label={label}
        requirement={requirement}
        required={props.required}
        info={info}
      />
      <div
        data-slot="input-area-field"
        className={cn(inputFieldClassName, "flex", fieldClassName)}
      >
        {icon && (
          <HugeiconsIcon
            icon={icon}
            data-slot="input-area-icon"
            className={cn(
              inputIconClassName,
              "pointer-events-none absolute top-[9px] left-[11px]"
            )}
          />
        )}
        <textarea
          ref={setRefs}
          id={base.inputId}
          data-slot="input-area-control"
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={base.invalid || undefined}
          aria-describedby={cn(ariaDescribedBy, base.messageId) || undefined}
          onChange={(event) => {
            base.trackFilled(event.currentTarget.value)
            onChange?.(event)
          }}
          onPointerDown={(event) => {
            // The Resize Area is the 16px bottom-right corner of the field.
            const el = event.currentTarget
            const rect = el.getBoundingClientRect()
            if (
              resizable &&
              !resized &&
              event.clientX > rect.right - 16 &&
              event.clientY > rect.bottom - 16
            ) {
              // Pins the current height first, so lifting the limit doesn't
              // make a long text jump open before the drag.
              el.style.height = `${rect.height}px`
              setResized(true)
            }
            onPointerDown?.(event)
          }}
          className={cn(
            inputControlClassName,
            // Figma: 10px top and bottom around the text, 12px on the sides.
            "block field-sizing-content w-full min-w-0 resize-none rounded-[inherit] py-[9px] pr-[11px] pl-[11px]",
            // 152px with the field border; scrolls past it.
            !resized && "max-h-[150px]",
            icon && "pl-[43px]",
            // Button Clear: 32px + 4px inset + 12px gap to the text.
            showClear && "pr-[47px]",
            // Resize Area: 4px padding around the 12px handle.
            resizable &&
              "pb-[29px] not-disabled:resize-y [&::-webkit-resizer]:bg-transparent"
          )}
          {...props}
        />
        {showClear && (
          <InputClearButton
            label={clearLabel}
            className="absolute top-[3px] right-[3px]"
            onClick={() => {
              if (!textareaRef.current) return
              clearControl(textareaRef.current)
              onClear?.()
            }}
          />
        )}
        {resizable && (
          <span
            aria-hidden
            data-slot="input-area-resize-handle"
            className="pointer-events-none absolute right-[2.5px] bottom-[2.5px] size-[13px] bg-border-primary mask-[url(/icons/resize-handle.svg)] mask-no-repeat group-data-[state=disabled]/input:bg-border-disabled-soft group-data-[state=read-only]/input:bg-border-disabled-soft"
          />
        )}
      </div>
      <InputMessage id={base.messageId} error={Boolean(error)}>
        {base.message}
      </InputMessage>
    </InputRoot>
  )
}

export { InputArea, type InputAreaProps }
