"use client"

import { Search01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { InputText, type InputTextProps } from "@/components/ui/input-text"

// Mirrors the Figma Input Search component: Input Text with the Search icon,
// no label and no error state. The browser's own clear button is hidden so
// only Button Clear shows. With no visible label, the field is named by
// `aria-label`, which defaults to the placeholder. The root keeps a 140px
// minimum width, wider than the Input Text: the icon and Button Clear take 93px.
// Show Kbd is `kbd`: the shortcut that goes to the search, after the text and
// before Button Clear, in every state. It only shows the shortcut: the page
// handles the keys. With it, the minimum width is 212px (a two-key KbdGroup
// and its gap take 73px). Hidden inside a mobile Dropdown.
type InputSearchProps = Omit<
  InputTextProps,
  "type" | "icon" | "label" | "requirement" | "info" | "error" | "prefix"
> & {
  /**
   * Figma "Kbd" (Show Kbd): the shortcut that goes to the search, as a `Kbd`
   * or a `KbdGroup`.
   */
  kbd?: React.ReactNode
}

function InputSearch({
  className,
  placeholder = "Buscar",
  kbd,
  "aria-label": ariaLabel,
  ...props
}: InputSearchProps) {
  return (
    <InputText
      type="search"
      aria-label={
        ariaLabel ?? (props["aria-labelledby"] ? undefined : placeholder)
      }
      icon={Search01Icon}
      placeholder={placeholder}
      kbd={kbd}
      data-variant="search"
      className={cn(
        "min-w-35 [&_input::-webkit-search-cancel-button]:appearance-none",
        kbd && "min-w-53",
        className
      )}
      {...props}
    />
  )
}

export { InputSearch, type InputSearchProps }
