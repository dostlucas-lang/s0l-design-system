"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Mirrors the three levels of the Figma Level Indicator:
// - Level Indicator Group: Count (1 to 10 items, 4px apart) × Color. Items are
//   16px tall with the Small radius. Active items take the Icon/*/Display color,
//   the others Background/Disabled/Soft.
// - Level Indicator: Size (item width: Small 6px, Medium 16px, Large 28px) and
//   the groups 12px apart. Groups=1, 2 and 3 are one, two or three children.
// - Level Indicator Label: Body/Small text around the indicator, 4px away on the
//   Top and Bottom positions, 12px on the Side ones.
// - Narrower than Figma, the groups and the side labels break into lines and the
//   items shrink.
const levelIndicatorItemVariants = cva(
  // High contrast: every item is outlined and the active ones are filled.
  "h-4 min-w-0 rounded-sm bg-background-disabled-soft forced-colors:border forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none forced-colors:data-active:bg-[CanvasText]",
  {
    variants: {
      size: {
        small: "w-1.5",
        medium: "w-4",
        large: "w-7",
      },
      color: {
        accent: "data-active:bg-icon-accent-display",
        info: "data-active:bg-icon-info-display",
        success: "data-active:bg-icon-success-display",
        warning: "data-active:bg-icon-warning-display",
        danger: "data-active:bg-icon-danger-display",
      },
    },
    defaultVariants: {
      size: "medium",
      color: "accent",
    },
  }
)

type LevelIndicatorItemVariants = VariantProps<
  typeof levelIndicatorItemVariants
>

type LevelIndicatorSize = NonNullable<LevelIndicatorItemVariants["size"]>

const LevelIndicatorSizeContext =
  React.createContext<LevelIndicatorSize>("medium")

type LevelIndicatorGroupProps = Omit<React.ComponentProps<"div">, "color"> &
  Pick<LevelIndicatorItemVariants, "color"> & {
    /** Figma Count: the number of items, 1 to 10. */
    count?: number
    /** How many items are active, from the first one. */
    active?: number
  }

// One group is a meter. Several groups are ranges of a single scale, so the
// LevelIndicator is the meter instead and adds them up ("4 de 6"), unless a
// group has a name of its own (`aria-label` or `aria-labelledby`): then each
// one is a separate meter.
// The meter is named by the visible labels of LevelIndicatorLabel around it,
// or by `aria-label` ("Nível" by default), and its value reads "2 de 3"
// (`getValueText`).
const LevelIndicatorLabelContext = React.createContext<string | undefined>(
  undefined
)

// True inside a LevelIndicator that is the meter of all its groups.
const LevelIndicatorScaleContext = React.createContext(false)

const DEFAULT_COUNT = 3
const DEFAULT_ACTIVE = 1

const clampActive = (active: number, count: number) =>
  Math.min(Math.max(active, 0), count)

type GetValueText = (active: number, count: number) => string

const defaultValueText: GetValueText = (active, count) =>
  `${active} de ${count}`

type MeterOptions = {
  active: number
  count: number
  getValueText: GetValueText
  labelIds?: string
  "aria-label"?: string
  "aria-labelledby"?: string
}

function getMeterProps({
  active,
  count,
  getValueText,
  labelIds,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: MeterOptions) {
  const labelledBy = ariaLabelledBy ?? (ariaLabel ? undefined : labelIds)

  return {
    role: "meter",
    "aria-label": labelledBy ? undefined : (ariaLabel ?? "Nível"),
    "aria-labelledby": labelledBy,
    "aria-valuemin": 0,
    "aria-valuemax": count,
    "aria-valuenow": active,
    "aria-valuetext": getValueText(active, count),
  } as const
}

function LevelIndicatorGroup({
  count = DEFAULT_COUNT,
  active = DEFAULT_ACTIVE,
  color = "accent",
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  getValueText = defaultValueText,
  ...props
}: LevelIndicatorGroupProps & {
  /**
   * The value for screen readers: "2 de 3" by default. With several groups,
   * set it on the `LevelIndicator`.
   */
  getValueText?: (active: number, count: number) => string
}) {
  const size = React.useContext(LevelIndicatorSizeContext)
  const labelIds = React.useContext(LevelIndicatorLabelContext)
  const inScale = React.useContext(LevelIndicatorScaleContext)
  const activeItems = clampActive(active, count)

  return (
    <div
      {...(!inScale &&
        getMeterProps({
          active: activeItems,
          count,
          getValueText,
          labelIds,
          "aria-label": ariaLabel,
          "aria-labelledby": ariaLabelledBy,
        }))}
      data-slot="level-indicator-group"
      data-color={color}
      className={cn("flex w-fit max-w-full items-center gap-1", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          data-slot="level-indicator-item"
          data-active={index < activeItems || undefined}
          className={levelIndicatorItemVariants({ size, color })}
        />
      ))}
    </div>
  )
}

type LevelIndicatorProps = React.ComponentProps<"div"> & {
  /** The item width of every group. */
  size?: LevelIndicatorSize
  /**
   * With several groups, the value of the whole scale for screen readers:
   * "4 de 6" by default.
   */
  getValueText?: (active: number, count: number) => string
}

const flattenChildren = (children: React.ReactNode): React.ReactNode[] =>
  React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<React.PropsWithChildren>(child) &&
    child.type === React.Fragment
      ? flattenChildren(child.props.children)
      : [child]
  )

const isUnnamedGroup = (
  child: React.ReactNode
): child is React.ReactElement<LevelIndicatorGroupProps> =>
  React.isValidElement<LevelIndicatorGroupProps>(child) &&
  child.type === LevelIndicatorGroup &&
  !child.props["aria-label"] &&
  !child.props["aria-labelledby"]

// The total of the groups when they form one scale: two or more, none of them
// named. Otherwise null, and each group is its own meter.
function getScale(children: React.ReactNode) {
  const groups = flattenChildren(children)
  if (groups.length < 2 || !groups.every(isUnnamedGroup)) return null

  return groups.reduce(
    (total, { props }) => {
      const { count = DEFAULT_COUNT, active = DEFAULT_ACTIVE } = props
      return {
        count: total.count + count,
        active: total.active + clampActive(active, count),
      }
    },
    { count: 0, active: 0 }
  )
}

function LevelIndicator({
  size = "medium",
  getValueText = defaultValueText,
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: LevelIndicatorProps) {
  const labelIds = React.useContext(LevelIndicatorLabelContext)
  const scale = getScale(children)
  const names = { "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy }

  return (
    <LevelIndicatorSizeContext.Provider value={size}>
      <div
        {...(scale
          ? getMeterProps({ ...scale, getValueText, labelIds, ...names })
          : names)}
        data-slot="level-indicator"
        data-size={size}
        className={cn(
          "flex w-fit max-w-full flex-wrap items-center gap-3",
          className
        )}
        {...props}
      >
        <LevelIndicatorScaleContext.Provider value={scale !== null}>
          {children}
        </LevelIndicatorScaleContext.Provider>
      </div>
    </LevelIndicatorSizeContext.Provider>
  )
}

type LevelIndicatorLabelPosition = "top" | "bottom" | "side"

type LevelIndicatorLabelProps = React.ComponentProps<"div"> & {
  /** Figma Label Position: where the labels sit around the indicator. */
  labelPosition?: LevelIndicatorLabelPosition
  /** Figma Show Label Left. */
  showLabelLeft?: boolean
  /** Figma Show Label Right. */
  showLabelRight?: boolean
  /** The text on the left of the indicator. */
  labelLeft?: React.ReactNode
  /** The text on the right of the indicator. */
  labelRight?: React.ReactNode
  /** The `LevelIndicator`. */
  children: React.ReactNode
}

function LevelIndicatorLabel({
  labelPosition = "top",
  showLabelLeft = true,
  showLabelRight = true,
  labelLeft,
  labelRight,
  children,
  className,
  ...props
}: LevelIndicatorLabelProps) {
  const id = React.useId()

  const left = showLabelLeft && labelLeft != null && (
    <p
      id={`${id}-left`}
      data-slot="level-indicator-label-left"
      className="min-w-0 text-body-small text-text-primary"
    >
      {labelLeft}
    </p>
  )
  const right = showLabelRight && labelRight != null && (
    <p
      id={`${id}-right`}
      data-slot="level-indicator-label-right"
      className="ml-auto min-w-0 text-body-small text-text-primary"
    >
      {labelRight}
    </p>
  )
  const labels = (left || right) && (
    <div className="flex w-full gap-3">
      {left}
      {right}
    </div>
  )
  const labelIds = [left && `${id}-left`, right && `${id}-right`]
    .filter(Boolean)
    .join(" ")

  return (
    <LevelIndicatorLabelContext.Provider value={labelIds || undefined}>
      <div
        role={labelIds ? "group" : undefined}
        aria-labelledby={labelIds || undefined}
        data-slot="level-indicator-label"
        data-position={labelPosition}
        className={cn(
          "flex w-fit max-w-full",
          labelPosition === "side"
            ? "flex-wrap items-center gap-x-3 gap-y-1"
            : "flex-col gap-1",
          className
        )}
        {...props}
      >
        {labelPosition === "side" ? (
          <>
            {left}
            {children}
            {right}
          </>
        ) : labelPosition === "top" ? (
          <>
            {labels}
            {children}
          </>
        ) : (
          <>
            {children}
            {labels}
          </>
        )}
      </div>
    </LevelIndicatorLabelContext.Provider>
  )
}

export {
  LevelIndicator,
  LevelIndicatorGroup,
  LevelIndicatorLabel,
  type LevelIndicatorGroupProps,
  type LevelIndicatorLabelPosition,
  type LevelIndicatorLabelProps,
  type LevelIndicatorProps,
}
