"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

// Mirrors the Figma Slider component: one value (Property 1=False) or a range
// with two handles (Property 1=True), plus the optional Scale below.
// - Track: 8px pill. Figma points it at an unpublished "Background/Alpha
//   Color*" variable, so it uses Background/Disabled/Soft, the closest token.
// - Fill and .Slider Handle (20px): Background/Accent/Strong, Shadow/X-Small.
//   The handle is centered on the value, overflowing the 8px track, and the
//   root keeps 10px at each end so it stays inside, like the Figma frame.
//   Its touch area is 24px (::before), 2px past the drawing (WCAG 2.5.8).
// - Scale: Body/Small labels in Text/Secondary, 12px below the track.
// Disabled isn't in Figma; it swaps the accent for the disabled tokens, with a
// Surface fill under the translucent handle so the track doesn't show through.
// Horizontal only: the Figma Slider has no vertical variant.
// Usage rule from the docs: never narrower than 160px with one value, or 200px
// with a range, so the handles stay easy to place.
// Accessible name: each handle is an <input type="range"> and needs one. Pass
// `aria-label` (or `aria-labelledby`, the id of a visible label); a range
// names each handle with `getThumbLabel`, such as "Minimum" and "Maximum".
type SliderProps = Omit<
  SliderPrimitive.Root.Props,
  "orientation" | "className"
> & {
  /**
   * Classes for the root, around the track and the scale. The root keeps a
   * minimum width: 160px (`min-w-40`) with one value, 200px (`min-w-50`)
   * with a range.
   */
  className?: string
  /**
   * Figma "Scale": `true` shows 5 evenly spaced labels from min to max; an
   * array shows those values.
   */
  scale?: boolean | number[]
  /** Formats each scale label. */
  formatScaleLabel?: (value: number) => React.ReactNode
  /** What the slider sets, read by screen readers on each handle. */
  "aria-label"?: string
  /** The id of a visible label naming the slider. */
  "aria-labelledby"?: string
  /** The name of each handle of a range, by index, such as "Minimum". */
  getThumbLabel?: (index: number) => string
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  scale = false,
  formatScaleLabel = (mark) => mark,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  getThumbLabel,
  ...props
}: SliderProps) {
  const values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [value ?? defaultValue ?? min]
  const marks =
    scale === true
      ? Array.from({ length: 5 }, (_, index) => min + ((max - min) * index) / 4)
      : scale || []

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "group/slider flex w-full flex-col gap-3 px-2.5",
        values.length > 1 ? "min-w-50" : "min-w-40",
        className
      )}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation="horizontal"
      thumbAlignment="center"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex h-2 w-full touch-none items-center select-none">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-2 w-full grow rounded-full bg-background-disabled-soft select-none forced-colors:border forced-colors:border-[CanvasText]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="h-full rounded-full bg-background-accent-strong select-none forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none data-disabled:bg-background-disabled-strong forced-colors:data-disabled:bg-[GrayText]"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            getAriaLabel={getThumbLabel}
            className="block size-5 shrink-0 cursor-grab rounded-full bg-background-accent-strong shadow-xs select-none before:absolute before:-inset-0.5 before:rounded-full active:cursor-grabbing has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-border-accent-strong has-focus-visible:outline-solid forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none data-disabled:cursor-not-allowed data-disabled:bg-background-surface data-disabled:bg-linear-to-r data-disabled:from-background-disabled-strong data-disabled:to-background-disabled-strong data-disabled:shadow-none forced-colors:data-disabled:bg-[GrayText]"
          />
        ))}
      </SliderPrimitive.Control>
      {marks.length > 0 && (
        <div
          data-slot="slider-scale"
          aria-hidden
          className="relative h-[22px] text-body-small text-text-secondary group-data-disabled/slider:text-text-disabled"
        >
          {marks.map((mark) => (
            <span
              key={mark}
              className="absolute top-0 -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${((mark - min) / (max - min)) * 100}%` }}
            >
              {formatScaleLabel(mark)}
            </span>
          ))}
        </div>
      )}
    </SliderPrimitive.Root>
  )
}

export { Slider, type SliderProps }
