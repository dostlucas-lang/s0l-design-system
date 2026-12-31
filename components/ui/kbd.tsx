import * as React from "react"

import { cn } from "@/lib/utils"

// Mirrors the Figma Kbd. Each key (.Kbd Key) is 20px high, with a 1px
// Border/Secondary on Background/Secondary, and shows a Label/Small text in
// Text/Secondary or a 16px icon in Icon/Secondary.
// Inverse=True (.Kbd Key Inverse) is for dark surfaces: Background, Border,
// Text and Icon / Inverse / Secondary. Inside a Tooltip it applies on its own;
// anywhere else, use `inverse`.
// KbdGroup is the combination (Keys=2 / 3): keys 4px apart with a "+" between
// them (Show Plus), in Text/Secondary or, on Inverse, Text/Inverse/Primary.
// `inverse` on the group applies to its keys.
// The icon classes are `!important`: inside a Button, the Button sizes and
// colors every svg, and the key would take a 20px icon.
//
// A key drawn as an icon (⌘, ⇧) needs its name for screen readers: pass it
// as `label` ("Command", "Shift"). The icon itself is decorative.

const KbdInverseContext = React.createContext(false)

function Kbd({
  className,
  label,
  inverse: inverseProp,
  children,
  ...props
}: React.ComponentProps<"kbd"> & {
  /** The key's name for screen readers, when it shows an icon. */
  label?: string
  /** Figma Inverse: for dark surfaces. Automatic inside a Tooltip. */
  inverse?: boolean
}) {
  const groupInverse = React.useContext(KbdInverseContext)
  const inverse = inverseProp ?? groupInverse

  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm border px-1 font-primary text-label-small select-none [&_svg:not([class*='size-'])]:size-4!",
        inverse
          ? "border-border-inverse-secondary bg-background-inverse-secondary text-text-inverse-secondary [&_svg]:text-icon-inverse-secondary!"
          : "border-border-secondary bg-background-secondary text-text-secondary in-data-[slot=tooltip-content]:border-border-inverse-secondary in-data-[slot=tooltip-content]:bg-background-inverse-secondary in-data-[slot=tooltip-content]:text-text-inverse-secondary [&_svg]:text-icon-secondary! in-data-[slot=tooltip-content]:[&_svg]:text-icon-inverse-secondary!",
        className
      )}
      {...props}
    >
      {children}
      {label && <span className="sr-only">{label}</span>}
    </kbd>
  )
}

function KbdGroup({
  className,
  showPlus = true,
  inverse = false,
  children,
  ...props
}: React.ComponentProps<"kbd"> & {
  /** Figma Show Plus: the "+" between the keys. */
  showPlus?: boolean
  /** Figma Inverse, for every key of the group. Automatic inside a Tooltip. */
  inverse?: boolean
}) {
  return (
    <KbdInverseContext.Provider value={inverse}>
      <kbd
        data-slot="kbd-group"
        className={cn("inline-flex items-center gap-1", className)}
        {...props}
      >
        {React.Children.toArray(children).map((key, index) => (
          <React.Fragment key={index}>
            {showPlus && index > 0 && (
              // leading-5: as high as the keys, so they stay on whole pixels.
              <span
                data-slot="kbd-plus"
                className={cn(
                  "font-primary text-label-small leading-5",
                  inverse
                    ? "text-text-inverse-primary"
                    : "text-text-secondary in-data-[slot=tooltip-content]:text-text-inverse-primary"
                )}
              >
                +
              </span>
            )}
            {key}
          </React.Fragment>
        ))}
      </kbd>
    </KbdInverseContext.Provider>
  )
}

export { Kbd, KbdGroup }
