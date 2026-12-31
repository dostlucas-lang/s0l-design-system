"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import {
  Alert02Icon,
  AlertCircleIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"

// Mirrors the Figma Toast component: Color (Neutral / Accent / Info / Success
// / Warning / Danger) × Decoration (Icon / Avatar / Image), with Show Title,
// Show Actions (1 or 2) and Dismissable.
// - Up to 380px wide (at least 280px) on Background/Inverse/Primary, Medium
//   radius, text in Text/Inverse/Primary: Title in bold, Description in Body/Medium.
// - Position: at the bottom right on large screens, 32px from the bottom and
//   24px from the side; at the bottom center on small ones, with 16px margins, or 16px above
//   the Bottom Bar when it is pinned to the bottom of the screen.
// - Color: the `type` passed to toast.add(). Neutral (no type) has a white
//   icon, the only one that can be changed (`data.icon`); the others add a 6px ribbon and tint the icon with Toast/Icon/*.
//   "loading" shows the Spinner as the icon. "error" is kept as an alias of
//   "danger".
// - Decoration: the icon by default, `data.avatar` (a 32px Avatar) or
//   `data.image` (an 80px image along the left edge).
// - Actions: `actionProps` (Action 1) and `data.secondaryAction` (Action 2),
//   as Label/Medium text buttons 16px apart.
// - Button Close: a Button Inverse (32px, 16px X), 8px from the corner.
// Toasts shown at the same time are listed, not stacked on top of each other:
// the oldest on top, the newest at the bottom.
// Accessibility defaults of toast.add(): with an action, the toast stays 10s
// instead of 5s (hovering or focusing it pauses it); danger is announced
// right away (priority "high"). Pass `timeout` or `priority` to override.
type ToastColor =
  "neutral" | "accent" | "info" | "success" | "warning" | "danger" | "loading"

type ToastData = {
  /** Neutral only: another icon. The other colors keep their own. */
  icon?: IconSvgElement
  /** Decoration=Avatar: usually an <Avatar size="sm">. */
  avatar?: React.ReactNode
  /** Decoration=Image: the image URL. */
  image?: string
  imageAlt?: string
  /** Action 2, next to `actionProps`. */
  secondaryAction?: React.ComponentPropsWithoutRef<"button">
  /** Figma "Dismissable": set to false to hide Button Close. */
  dismissable?: boolean
}

type ToastAddOptions = Parameters<
  ReturnType<typeof ToastPrimitive.createToastManager<ToastData>>["add"]
>[0]

// Accessibility defaults, kept unless the call sets its own:
// - With an action, the toast stays 10s (Base UI's 5s is too short to read
//   it and reach the action). Hovering or focusing it still pauses it.
// - Danger (and its "error" alias) is announced right away (priority high).
function withA11yDefaults<T extends ToastAddOptions>(options: T): T {
  const hasAction = Boolean(
    options.actionProps || options.data?.secondaryAction
  )
  const urgent = options.type === "danger" || options.type === "error"
  return {
    ...(hasAction && { timeout: 10000 }),
    ...(urgent && { priority: "high" as const }),
    ...options,
  }
}

function createToastManager() {
  const manager = ToastPrimitive.createToastManager<ToastData>()
  return {
    ...manager,
    add: (options: ToastAddOptions) => manager.add(withA11yDefaults(options)),
  } as typeof manager
}

const toast = createToastManager()

function toastColor(type: string | undefined): ToastColor {
  if (type === "error") return "danger"
  if (
    type === "accent" ||
    type === "info" ||
    type === "success" ||
    type === "warning" ||
    type === "danger" ||
    type === "loading"
  ) {
    return type
  }
  return "neutral"
}

const toastIcons: Record<
  Exclude<ToastColor, "loading">,
  { icon: IconSvgElement; className: string; ribbon?: string }
> = {
  neutral: {
    icon: InformationCircleIcon,
    className: "text-icon-inverse-primary",
  },
  accent: {
    icon: InformationCircleIcon,
    className: "text-toast-icon-accent",
    ribbon: "bg-toast-icon-accent",
  },
  info: {
    icon: InformationCircleIcon,
    className: "text-toast-icon-info",
    ribbon: "bg-toast-icon-info",
  },
  success: {
    icon: CheckmarkCircle02Icon,
    className: "text-toast-icon-success",
    ribbon: "bg-toast-icon-success",
  },
  warning: {
    icon: AlertCircleIcon,
    className: "text-toast-icon-warning",
    ribbon: "bg-toast-icon-warning",
  },
  danger: {
    icon: Alert02Icon,
    className: "text-toast-icon-danger",
    ribbon: "bg-toast-icon-danger",
  },
}

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

// Where the toasts start on small screens when a Bottom Bar is pinned to the
// bottom of the screen: 16px above it. Bars in the middle of the content (or
// hidden) don't count. Measured when the toasts change and on resize.
function bottomBarOffset() {
  for (const bar of document.querySelectorAll<HTMLElement>(
    "[data-slot=bottom-bar]"
  )) {
    const rect = bar.getBoundingClientRect()
    if (rect.height === 0 || rect.top < window.innerHeight / 2) continue

    for (let node: HTMLElement | null = bar; node; node = node.parentElement) {
      const { position } = getComputedStyle(node)
      if (position === "fixed" || position === "sticky") {
        return window.innerHeight - rect.top + 16
      }
    }
  }
  return undefined
}

function useBottomBarOffset() {
  const { toasts } = ToastPrimitive.useToastManager<ToastData>()
  const [offset, setOffset] = React.useState<number>()
  const count = toasts.length

  React.useLayoutEffect(() => {
    if (count === 0) return
    const measure = () => setOffset(bottomBarOffset())
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [count])

  return offset
}

function ToastViewport({
  className,
  style,
  ...props
}: ToastPrimitive.Viewport.Props) {
  const offset = useBottomBarOffset()
  const offsetStyle =
    offset === undefined
      ? undefined
      : ({ "--toast-bottom-bar-offset": `${offset}px` } as React.CSSProperties)

  return (
    <ToastPrimitive.Viewport
      style={
        typeof style === "function"
          ? (state) => ({ ...offsetStyle, ...style(state) })
          : { ...offsetStyle, ...style }
      }
      data-slot="toast-viewport"
      aria-label="Notificações"
      className={cn(
        // Newest toast first in the list, so the column is reversed: the oldest
        // sits on top and the newest at the bottom, 12px apart.
        "pointer-events-none fixed inset-x-4 bottom-(--toast-bottom-bar-offset,1rem) z-50 mx-auto flex w-auto max-w-[380px] min-w-70 flex-col-reverse gap-3 outline-none sm:right-6 sm:bottom-8 sm:left-auto sm:mx-0 sm:w-[380px]",
        className
      )}
      {...props}
    />
  )
}

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "group/toast pointer-events-auto relative w-full shrink-0 overflow-hidden rounded-md bg-background-inverse-primary text-text-inverse-primary will-change-transform outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid",
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--toast-swipe-movement-y))] [transition:transform_300ms_cubic-bezier(0.22,1,0.36,1),opacity_300ms]",
        // Enters from below and fades out; a swipe throws it off that side.
        "data-ending-style:opacity-0 data-limited:hidden data-starting-style:[transform:translateY(100%)] data-starting-style:opacity-0",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        className
      )}
      {...props}
    />
  )
}

// The row behind the ribbon or image, the body and Button Close.
function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn("flex items-stretch", className)}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn(
        "text-body-medium font-(--s0l-text-font-weight-bold) text-text-inverse-primary",
        className
      )}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-body-medium text-text-inverse-primary", className)}
      {...props}
    />
  )
}

// Figma Action: a Label/Medium text button in Text/Inverse/Primary.
const toastActionClassName =
  "inline-flex min-h-5 shrink-0 cursor-pointer items-center rounded-xs text-label-medium text-text-inverse-primary underline-offset-4 outline-none hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid"

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn(toastActionClassName, className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="inverse" size="sm" iconOnly />,
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Fechar notificação"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    >
      {children ?? <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" />}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({
  color,
  icon,
}: {
  color: ToastColor
  icon?: IconSvgElement
}) {
  return (
    <span
      data-slot="toast-icon"
      className="flex min-h-6 shrink-0 items-center [&_svg]:pointer-events-none"
    >
      {color === "loading" ? (
        <Spinner
          size={20}
          className="text-icon-inverse-primary"
          aria-hidden="true"
        />
      ) : (
        <HugeiconsIcon
          icon={(color === "neutral" && icon) || toastIcons[color].icon}
          aria-hidden="true"
          className={cn("size-5", toastIcons[color].className)}
        />
      )}
    </span>
  )
}

const ToastCloseLabelContext = React.createContext("Fechar notificação")

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager<ToastData>()
  const closeLabel = React.useContext(ToastCloseLabelContext)

  return toasts.map((toastItem) => {
    const color = toastColor(toastItem.type)
    const data = toastItem.data ?? {}
    const ribbon = color === "loading" ? undefined : toastIcons[color].ribbon
    const hasActions = Boolean(toastItem.actionProps || data.secondaryAction)

    return (
      <Toast key={toastItem.id} toast={toastItem} data-color={color}>
        <ToastContent>
          {data.image ? (
            <img
              data-slot="toast-image"
              src={data.image}
              alt={data.imageAlt ?? ""}
              className="w-20 shrink-0 self-stretch object-cover"
            />
          ) : (
            ribbon && (
              <span
                data-slot="toast-ribbon"
                aria-hidden="true"
                className={cn("w-1.5 shrink-0 self-stretch", ribbon)}
              />
            )
          )}
          <div className="flex min-w-0 flex-1 items-start gap-3 p-4">
            {data.image ? null : data.avatar ? (
              <span data-slot="toast-avatar" className="flex shrink-0">
                {data.avatar}
              </span>
            ) : (
              <ToastIcon color={color} icon={data.icon} />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div
                className={cn(
                  "flex flex-col justify-center",
                  data.avatar && !data.image ? "min-h-8" : "min-h-6"
                )}
              >
                <ToastTitle />
                <ToastDescription />
              </div>
              {hasActions && (
                <div data-slot="toast-actions" className="flex gap-4">
                  {toastItem.actionProps && <ToastAction />}
                  {data.secondaryAction && (
                    <button
                      type="button"
                      data-slot="toast-action"
                      {...data.secondaryAction}
                      className={cn(
                        toastActionClassName,
                        data.secondaryAction.className
                      )}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
          {data.dismissable !== false && (
            <div className="flex shrink-0 items-start py-2 pr-2">
              <ToastClose aria-label={closeLabel} />
            </div>
          )}
        </ToastContent>
      </Toast>
    )
  })
}

function Toaster({
  children,
  toastManager = toast,
  label = "Notificações",
  closeLabel = "Fechar notificação",
  ...props
}: ToastPrimitive.Provider.Props & {
  /** Name of the notifications region (F6 moves focus there). */
  label?: string
  /** Accessible name of each toast's Button Close. */
  closeLabel?: string
}) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport aria-label={label}>
          <ToastCloseLabelContext.Provider value={closeLabel}>
            <ToastList />
          </ToastCloseLabelContext.Provider>
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

function useToastManager() {
  const manager = ToastPrimitive.useToastManager<ToastData>()
  return React.useMemo(
    () => ({
      ...manager,
      add: ((options: ToastAddOptions) =>
        manager.add(withA11yDefaults(options))) as typeof manager.add,
    }),
    [manager]
  )
}

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
  type ToastColor,
  type ToastData,
}
