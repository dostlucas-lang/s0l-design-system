"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

// Mirrors the Figma Progress Bar and Progress Bar Label components:
// - Bar: a 10px pill track in Background/Disabled/Soft, 240px wide, with the
//   .Progress Bar Fill as wide as `value` (Figma Value=0…100).
// - Color (.Progress Bar Fill): Brand Gradient (Progress Bar/Gradient/Start →
//   End) or a Chart color, 1 to 9.
// - Label Position: Top / Bottom (labels 4px from the bar, Left and Right at
//   each end) or Side (12px on each side of the bar).
// - Show Label Left / Show Label Right: which of the two labels show.
// - Labels: Body/Small in Text/Primary.
// Usage rules applied here (documentation board, not in the Figma component):
// - Width: 120px at least and 240px by default. In Side it's the bar that takes
//   them, and it narrows before Label Left does.
// - A long Label Left truncates, 12px from Label Right, and shows the whole
//   text in a browser tooltip. Label Right, the progress value, never shrinks.
// Accessible name: Label Left names the bar (WCAG 1.3.1 and 4.1.2). Without it,
// pass `aria-label` or `aria-labelledby`; when passed, they win over the label.
const fillColors = {
  "brand-gradient":
    "bg-linear-to-r from-progress-bar-gradient-start to-progress-bar-gradient-end",
  "1": "bg-chart-1",
  "2": "bg-chart-2",
  "3": "bg-chart-3",
  "4": "bg-chart-4",
  "5": "bg-chart-5",
  "6": "bg-chart-6",
  "7": "bg-chart-7",
  "8": "bg-chart-8",
  "9": "bg-chart-9",
} as const

type ProgressBarColor = keyof typeof fillColors

type ProgressBarProps = Omit<
  ProgressPrimitive.Root.Props,
  "children" | "color"
> & {
  /** Figma "Color": Brand Gradient or Chart/1 to Chart/9. */
  color?: ProgressBarColor
  /**
   * Figma "Label Left": the label at the start of the bar. Truncated when it
   * doesn't fit, with the whole text on hover. It names the bar for screen
   * readers, unless `aria-label` or `aria-labelledby` is passed.
   */
  labelLeft?: React.ReactNode
  /**
   * Figma "Label Right": the label at the end of the bar. Use it for the
   * progress value: it never truncates.
   */
  labelRight?: React.ReactNode
  /** Figma "Label Position": above, below or beside the bar. */
  labelPosition?: "top" | "bottom" | "side"
  /** Figma "Show Label Left". */
  showLabelLeft?: boolean
  /** Figma "Show Label Right". */
  showLabelRight?: boolean
}

const labelClassName = "text-body-small whitespace-nowrap text-text-primary"
const labelLeftClassName = cn(labelClassName, "min-w-0 truncate")
const labelRightClassName = cn(labelClassName, "shrink-0")

// The whole label, only when it doesn't fit.
function showFullTextIfTruncated(event: React.PointerEvent<HTMLElement>) {
  const label = event.currentTarget
  label.title =
    label.scrollWidth > label.clientWidth ? (label.textContent ?? "") : ""
}

function ProgressBar({
  className,
  labelLeft,
  labelRight,
  labelPosition = "top",
  showLabelLeft = true,
  showLabelRight = true,
  color = "brand-gradient",
  ...props
}: ProgressBarProps) {
  const side = labelPosition === "side"
  const hasLabelLeft = showLabelLeft && labelLeft != null
  const hasLabelRight = showLabelRight && labelRight != null
  const hasLabels = hasLabelLeft || hasLabelRight

  // Base UI's Label points the bar's aria-labelledby at it, which would win over
  // an `aria-label`: with one, the label is plain text.
  const LabelLeft = props["aria-label"] ? "span" : ProgressPrimitive.Label

  const bar = (
    <ProgressPrimitive.Track
      data-slot="progress-bar-track"
      className={cn(
        "relative h-2.5 overflow-hidden rounded-full bg-background-disabled-soft",
        // High contrast: an outlined track with a Highlight fill.
        "forced-colors:border forced-colors:border-[CanvasText]",
        // Side: 240px like Figma, growing when the root is made wider and
        // narrowing before Label Left when it's made narrower.
        side ? "w-60 min-w-30 shrink-[999] grow" : "w-full"
      )}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-bar-fill"
        data-color={color}
        className={cn(
          "h-full rounded-full transition-[width] duration-300 forced-colors:bg-[Highlight] forced-colors:bg-none forced-colors:forced-color-adjust-none",
          fillColors[color]
        )}
      />
    </ProgressPrimitive.Track>
  )

  const labels = hasLabels && !side && (
    <div
      data-slot="progress-bar-labels"
      className={cn(
        "flex w-full items-center gap-3",
        hasLabelLeft ? "justify-between" : "justify-end"
      )}
    >
      {hasLabelLeft && (
        <LabelLeft
          data-slot="progress-bar-label-left"
          onPointerEnter={showFullTextIfTruncated}
          className={labelLeftClassName}
        >
          {labelLeft}
        </LabelLeft>
      )}
      {hasLabelRight && (
        <span
          data-slot="progress-bar-label-right"
          className={labelRightClassName}
        >
          {labelRight}
        </span>
      )}
    </div>
  )

  return (
    <ProgressPrimitive.Root
      data-slot="progress-bar"
      data-label-position={hasLabels ? labelPosition : undefined}
      className={cn(
        side
          ? "flex w-fit items-center gap-3"
          : "flex w-60 min-w-30 flex-col gap-1",
        className
      )}
      {...props}
    >
      {side ? (
        <>
          {hasLabelLeft && (
            <LabelLeft
              data-slot="progress-bar-label-left"
              onPointerEnter={showFullTextIfTruncated}
              className={cn(labelLeftClassName, "text-right")}
            >
              {labelLeft}
            </LabelLeft>
          )}
          {bar}
          {hasLabelRight && (
            <span
              data-slot="progress-bar-label-right"
              className={labelRightClassName}
            >
              {labelRight}
            </span>
          )}
        </>
      ) : labelPosition === "bottom" ? (
        <>
          {bar}
          {labels}
        </>
      ) : (
        <>
          {labels}
          {bar}
        </>
      )}
    </ProgressPrimitive.Root>
  )
}

export { ProgressBar, type ProgressBarColor, type ProgressBarProps }
