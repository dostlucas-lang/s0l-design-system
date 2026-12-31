"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

// Lets TooltipTrigger open the tooltip on a tap: Base UI only opens it on
// hover and keyboard focus.
const TooltipHandleContext =
  React.createContext<TooltipPrimitive.Handle<unknown> | null>(null)

function Tooltip({ handle, ...props }: TooltipPrimitive.Root.Props) {
  const [ownHandle] = React.useState(() =>
    TooltipPrimitive.createHandle<unknown>()
  )
  const currentHandle = handle ?? ownHandle
  return (
    <TooltipHandleContext.Provider value={currentHandle}>
      <TooltipPrimitive.Root
        data-slot="tooltip"
        handle={currentHandle}
        {...props}
      />
    </TooltipHandleContext.Provider>
  )
}

// A tooltip is visual: screen readers don't read its content. When the
// tooltip adds information to the trigger (an Info icon), pass the same
// content as `description`: it becomes the trigger's accessible description,
// read on focus even while the tooltip is closed.
//
// On screens without a mouse there is no hover: with `openOnTouch`, a tap on
// the trigger opens the tooltip, and a tap outside (or on it again) closes it.
function TooltipTrigger({
  description,
  openOnTouch,
  children,
  id: idProp,
  onPointerDown,
  onClick,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TooltipPrimitive.Trigger.Props & {
  /** The tooltip's content, for screen readers (aria-describedby). */
  description?: React.ReactNode
  /**
   * On screens without a mouse, opens on a tap. On by default with
   * `description` (an Info icon, there only for its tooltip); off for a button
   * with an action, where a tap should only run the action.
   */
  openOnTouch?: boolean
}) {
  const descriptionId = React.useId()
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  const hasDescription = description != null && description !== false
  const opensOnTouch = openOnTouch ?? hasDescription
  const contextHandle = React.useContext(TooltipHandleContext)
  const handle = props.handle ?? contextHandle
  // The press that starts on a closed tooltip opens it; on an open one, Base
  // UI closes it.
  const willOpen = React.useRef(false)
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      id={id}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        willOpen.current =
          opensOnTouch &&
          !props.disabled &&
          event.pointerType !== "mouse" &&
          window.matchMedia("(hover: none)").matches &&
          handle?.isOpen === false
      }}
      onClick={(event) => {
        onClick?.(event)
        if (!willOpen.current) return
        willOpen.current = false
        // Otherwise the same click would close it right away.
        event.preventBaseUIHandler()
        handle?.open(id)
      }}
      aria-describedby={
        [hasDescription ? descriptionId : undefined, ariaDescribedBy]
          .filter(Boolean)
          .join(" ") || undefined
      }
      {...props}
    >
      {children}
      {hasDescription && (
        <span id={descriptionId} hidden>
          {description}
        </span>
      )}
    </TooltipPrimitive.Trigger>
  )
}

// A 24 × 24px hit area centered on a small icon trigger (WCAG 2.5.8),
// without changing the layout.
const tooltipHitAreaClassName =
  "relative before:absolute before:top-1/2 before:left-1/2 before:size-6 before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']"

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange)
  return () => window.removeEventListener("resize", onChange)
}

// Base UI also takes `collisionPadding` as a distance to keep from the trigger's
// far edge, so 24px of it stop the slide early: a small icon's tooltip ends 10px
// from the edge. Only 10px go there, enough to keep the pointer on a 16px icon
// closer to the edge than the margin; the rest comes off the area that the
// tooltip has to fit in.
const POINTER_ROOM = 10

function TooltipPositioner({
  margin,
  ...props
}: TooltipPrimitive.Positioner.Props & { margin: number }) {
  const width = React.useSyncExternalStore(
    subscribeToResize,
    () => document.documentElement.clientWidth,
    () => 0
  )
  const height = React.useSyncExternalStore(
    subscribeToResize,
    () => document.documentElement.clientHeight,
    () => 0
  )
  const padding = Math.min(margin, POINTER_ROOM)
  const inset = margin - padding
  const boundary = React.useMemo(
    () => ({
      x: inset,
      y: inset,
      width: width - inset * 2,
      height: height - inset * 2,
    }),
    [inset, width, height]
  )
  return (
    <TooltipPrimitive.Positioner
      collisionBoundary={boundary}
      collisionPadding={padding}
      {...props}
    />
  )
}

// Mirrors the Figma Tooltip component: Pointer Position (Bottom / Top / Left /
// Right) × Pointer Align (Center / Left / Right).
// - Pointer Position is the opposite of `side`: a tooltip above its trigger
//   (side="top") has the pointer at the bottom.
// - Pointer Align follows `align` (center / start / end): centered on the
//   trigger, or 12px from the start / end edge (centered on a small trigger).
// - Background/Inverse/Primary, Medium radius, Shadow/Small, 32px min height,
//   12 / 4px padding, up to 240px wide, centered Label/Small in Text/Inverse/Primary.
// - With a Kbd, the padding stays the same, and the text and the keys are 8px apart.
// - 16px between the trigger and the box (the pointer sits inside that gap).
// - At least 24px from the edges of the screen: it slides or changes sides.
//   A trigger closer than that to the edge brings the tooltip along, so the
//   pointer stays on it.
// - Pointer: a 12 × 6px triangle in the same color, 6px outside the edge.
function TooltipContent({
  className,
  side = "top",
  sideOffset = 16,
  align = "center",
  alignOffset = 0,
  collisionPadding = 24,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    /** Distance kept from the edges of the screen, in px. */
    collisionPadding?: number
  }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPositioner
        align={align}
        alignOffset={alignOffset}
        margin={collisionPadding}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 flex min-h-8 w-fit max-w-60 origin-(--transform-origin) items-center justify-center gap-2 rounded-md bg-background-inverse-primary px-3 py-1 text-center text-label-small text-text-inverse-primary shadow-sm",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow
            data-slot="tooltip-pointer"
            className={cn(
              "h-1.5 w-3 bg-background-inverse-primary [clip-path:polygon(0_0,100%_0,50%_100%)]",
              "data-[side=top]:-bottom-1.5",
              "data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-180",
              // Pointer Align=Left / Right: 12px from that edge, as in Figma.
              // Base UI centers it on the trigger (at least 5px from the box's
              // edges): the margin moves it from there to the 12px, so it
              // still follows the trigger when the box slides. On a trigger
              // narrower than 36px it stays centered.
              "data-[side=bottom]:data-[align=start]:ml-[min(0px,18px-min(var(--anchor-width)/2,100%-11px))] data-[side=top]:data-[align=start]:ml-[min(0px,18px-min(var(--anchor-width)/2,100%-11px))]",
              "data-[side=bottom]:data-[align=end]:ml-[max(0px,100%-18px-max(100%-var(--anchor-width)/2,11px))] data-[side=top]:data-[align=end]:ml-[max(0px,100%-18px-max(100%-var(--anchor-width)/2,11px))]",
              // Rotated 90°, the 12 × 6 box is centered 3px past the edge.
              "data-[side=inline-start]:-right-[9px] data-[side=inline-start]:-rotate-90 data-[side=left]:-right-[9px] data-[side=left]:-rotate-90",
              "data-[side=inline-end]:-left-[9px] data-[side=inline-end]:rotate-90 data-[side=right]:-left-[9px] data-[side=right]:rotate-90"
            )}
          />
        </TooltipPrimitive.Popup>
      </TooltipPositioner>
    </TooltipPrimitive.Portal>
  )
}

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  tooltipHitAreaClassName,
}
