"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import {
  ArrowRight02Icon,
  DragDropVerticalIcon,
  TradeDownIcon,
  TradeUpIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import {
  HugeiconsIcon,
  type HugeiconsIconProps,
  type IconSvgElement,
} from "@/components/ui/icon"
import { IconColors, iconColorsVariants } from "@/components/ui/icon-colors"
import { Tag, type TagProps } from "@/components/ui/tag"

// Mirrors the Figma List Item: Type (Discreet / Divider / Container) × State
// (Default / Hover / Pressed / Disabled) + Focus, with the .List Item Content
// Left and .List Item Content Right partials as props.
// - Hover is Background/Hover and Pressed is Background/Pressed: a fill on
//   Divider, an overlay painted by ::after on top of the surface on Container
//   (like the stacked Figma fills). Figma has no Hover or Pressed Discreet.
//   They show only when the item is clickable; `data-pressed` forces Pressed.
// - The Divider and Container strokes are Inside in Figma: painted by ::before
//   over the content, so they take no room. The ribbon sits flush against the
//   edge under the stroke, and the content starts 16px after the ribbon (or
//   after the edge when the ribbon is hidden).
// - Disabled is the whole item at 50% opacity (Container also drops its
//   shadow).
// - Focus is the 3px Border/Accent/Strong ring, 2px away from the item, with
//   the Border/Radius/Focus corners on the square types. It shows on the item
//   when its action (see `clickable`) has keyboard focus.
// - A clickable item isn't a button itself, so its checkbox and action Buttons
//   aren't nested inside one: a transparent <button> covers the item, under
//   the content, and the content lets clicks through to it except on its own
//   controls.
const listItemVariants = cva(
  "group/list-item relative isolate flex w-full items-center text-left outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid has-[>[data-slot=list-item-action]:focus-visible]:outline-3 has-[>[data-slot=list-item-action]:focus-visible]:outline-offset-2 has-[>[data-slot=list-item-action]:focus-visible]:outline-border-accent-strong has-[>[data-slot=list-item-action]:focus-visible]:outline-solid data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      type: {
        discreet:
          "focus-visible:rounded-focus has-[>[data-slot=list-item-action]:focus-visible]:rounded-focus",
        divider:
          "py-3 before:pointer-events-none before:absolute before:inset-0 before:border-b before:border-border-secondary focus-visible:rounded-focus has-[>[data-slot=list-item-action]:focus-visible]:rounded-focus data-clickable:hover:bg-background-hover data-clickable:active:bg-background-pressed data-pressed:bg-background-pressed",
        container:
          "overflow-hidden rounded-md bg-background-surface shadow-xs before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-border-secondary after:pointer-events-none after:absolute after:inset-0 after:-z-10 data-clickable:hover:after:bg-background-hover data-clickable:active:after:bg-background-pressed data-pressed:after:bg-background-pressed data-disabled:shadow-none",
      },
    },
    defaultVariants: {
      type: "discreet",
    },
  }
)

// On a clickable item the content sits over the action button: plain text lets
// the click through to it, and the item's own controls stay on top and
// clickable.
const overActionClassName =
  "pointer-events-none [&_:is(a,button,input,select,textarea,label,[role=checkbox],[role=radio],[role=switch],[tabindex])]:pointer-events-auto [&_:is(a,button,input,select,textarea,label,[role=checkbox],[role=radio],[role=switch],[tabindex])]:relative [&_:is(a,button,input,select,textarea,label,[role=checkbox],[role=radio],[role=switch],[tabindex])]:z-1"

// Figma .Ribbon: the 8px strip on the left of a Container item.
const ribbonVariants = cva("w-2 shrink-0 self-stretch", {
  variants: {
    ribbon: {
      accent: "bg-background-accent-strong",
      info: "bg-background-info-strong",
      success: "bg-background-success-strong",
      warning: "bg-background-warning-strong",
      danger: "bg-background-danger-strong",
    },
  },
  defaultVariants: {
    ribbon: "accent",
  },
})

// `showX && <X />` passes `false` when off: like null, it renders nothing, so
// the slot (and the gap around it) must not render either.
function isShown(node: React.ReactNode) {
  return node != null && typeof node !== "boolean"
}

// Figma .Icon Trend: Trending Up in Icon/Success, Trending Down in Icon/Danger.
type ListItemTrend = "positive" | "negative"

// 20px by default; pass a size class to change it (Stats uses 16px).
function ListItemTrendIcon({
  trend,
  className,
  ...props
}: Omit<HugeiconsIconProps, "icon"> & { trend: ListItemTrend }) {
  return (
    <HugeiconsIcon
      data-slot="list-item-trend"
      data-trend={trend}
      icon={trend === "positive" ? TradeUpIcon : TradeDownIcon}
      aria-hidden="true"
      className={cn(
        "size-5 shrink-0",
        trend === "positive"
          ? "text-icon-success-standard"
          : "text-icon-danger-standard",
        className
      )}
      {...props}
    />
  )
}

// The leading drag handle, checkbox and icon sit centered on a 40–48px line,
// so they stay next to the label when the text wraps.
function ListItemLead({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex max-h-12 min-h-10 shrink-0 items-center self-stretch">
      {children}
    </span>
  )
}

type ListItemContentLeftProps = {
  /** Label/Medium in Text/Primary. */
  label?: React.ReactNode
  /** Figma Show Description: Body/Medium in Text/Secondary. */
  description?: React.ReactNode
  /** Figma Show Details: Body/Small in Text/Secondary. */
  details?: React.ReactNode
  /** Figma Show Icon Trend: the trend icon before the details. */
  detailsTrend?: ListItemTrend
  /** Figma Show Tag: a Small Accent Strong Tag under the text. */
  tag?: React.ReactNode
  /** Color of the Tag (Strong emphasis). */
  tagColor?: TagProps["color"]
  /** Figma Show Drag Handle. */
  dragHandle?: boolean
  /** Figma Show Checkbox: pass a `<Checkbox />`. */
  checkbox?: React.ReactNode
  /** Figma Show Icon: a Hugeicons icon in the Icon Colors container. */
  icon?: IconSvgElement
  /** Color of the Icon Colors container (Figma Icon Colors Color). */
  iconColor?: VariantProps<typeof iconColorsVariants>["color"]
  /** Figma Content Custom=True: replaces the whole left content. */
  contentCustom?: React.ReactNode
  /** @deprecated Use `contentCustom`. */
  contentLeft?: React.ReactNode
  /** The id of the label, so a covering action can take it as its name. */
  labelId?: string
}

// Figma .List Item Content Left, shared by List Item and the Accordion header.
// Spans only, so it's valid inside a <button>.
function ListItemContentLeft({
  label,
  description,
  details,
  detailsTrend,
  tag,
  tagColor = "accent",
  dragHandle = false,
  checkbox,
  icon,
  iconColor = "accent",
  contentCustom,
  contentLeft,
  labelId,
}: ListItemContentLeftProps) {
  // `contentLeft` is the old name of `contentCustom`, still accepted.
  const custom = contentCustom ?? contentLeft
  return (
    <span
      data-slot="list-item-content-left"
      className="flex min-w-0 flex-1 items-start gap-3"
    >
      {isShown(custom) ? (
        custom
      ) : (
        <>
          {dragHandle && (
            <ListItemLead>
              <HugeiconsIcon
                data-slot="list-item-drag-handle"
                icon={DragDropVerticalIcon}
                aria-hidden="true"
                className="size-5 text-icon-secondary"
              />
            </ListItemLead>
          )}
          {isShown(checkbox) && <ListItemLead>{checkbox}</ListItemLead>}
          {icon && (
            <ListItemLead>
              <IconColors
                data-slot="list-item-icon"
                icon={icon}
                color={iconColor}
                container
              />
            </ListItemLead>
          )}
          <span className="flex min-h-10 min-w-0 flex-1 flex-col items-start justify-center gap-2">
            <span className="flex w-full flex-col">
              {isShown(label) && (
                <span
                  id={labelId}
                  data-slot="list-item-label"
                  className="min-h-6 text-label-medium text-text-primary"
                >
                  {label}
                </span>
              )}
              {isShown(description) && (
                <span
                  data-slot="list-item-description"
                  className="text-body-medium text-text-secondary"
                >
                  {description}
                </span>
              )}
              {isShown(details) && (
                <span
                  data-slot="list-item-details"
                  className="flex w-full items-center gap-1 text-body-small text-text-secondary"
                >
                  {detailsTrend && <ListItemTrendIcon trend={detailsTrend} />}
                  <span className="min-w-0 flex-1">{details}</span>
                </span>
              )}
            </span>
            {isShown(tag) && (
              <Tag data-slot="list-item-tag" color={tagColor} emphasis="strong">
                {tag}
              </Tag>
            )}
          </span>
        </>
      )}
    </span>
  )
}

type ListItemProps = Omit<useRender.ComponentProps<"div">, "children"> &
  VariantProps<typeof listItemVariants> &
  VariantProps<typeof ribbonVariants> &
  ListItemContentLeftProps & {
    /** Figma State=Disabled. */
    disabled?: boolean
    /**
     * Makes the whole item clickable: `onClick` fires on it and it shows
     * Hover on hover and Pressed on press. A transparent <button> covers the item and
     * takes the click, the keyboard focus and the accessible name (the
     * `label`, or `aria-label` when there's no label), so a checkbox and the
     * action Buttons stay separate controls. Defaults to true when `onClick`
     * is set. When false, the item does nothing and has no hover; nested
     * Buttons and Checkboxes stay clickable.
     */
    clickable?: boolean
    /** Figma Show Ribbon (Type=Container only). */
    showRibbon?: boolean

    // .List Item Content Right
    /** Figma Show Text Right: Body/Medium in Text/Secondary. */
    textRight?: React.ReactNode
    /** Figma Show Trend Icon: the trend icon before the right text. */
    textRightTrend?: ListItemTrend
    /** Figma Show Tag (right): a Small Accent Strong Tag. */
    tagRight?: React.ReactNode
    /** Figma Show Icon Arrow: the trailing Arrow Right. */
    arrow?: boolean
    /** Figma Show Buttons: 1 to 3 icon-only Ghost Buttons, 12px apart. */
    actions?: React.ReactNode
    /** Figma Content Right Custom=True: replaces the whole right content. */
    contentCustomRight?: React.ReactNode
    /** @deprecated Use `contentCustomRight`. */
    contentRight?: React.ReactNode
  }

function ListItem({
  className,
  type = "discreet",
  ribbon = "accent",
  showRibbon = true,
  disabled = false,
  clickable,
  label,
  description,
  details,
  detailsTrend,
  tag,
  tagColor,
  dragHandle,
  checkbox,
  icon,
  iconColor,
  contentCustom,
  contentLeft,
  textRight,
  textRightTrend,
  tagRight,
  arrow = false,
  actions,
  contentCustomRight,
  contentRight,
  render,
  onClick,
  "aria-label": ariaLabel,
  ...props
}: ListItemProps) {
  const isClickable = (clickable ?? onClick != null) && !disabled
  // A native <a> or <button> passed through `render` is the control itself:
  // keep checkboxes and action Buttons out of it. Anything else (a div, an
  // <li>) gets the covering action button.
  const isNativeControl =
    React.isValidElement(render) &&
    (render.type === "a" || render.type === "button")
  const hasAction = isClickable && !isNativeControl
  const labelId = React.useId()
  const labelShown = !isShown(contentCustom ?? contentLeft) && isShown(label)

  // `contentRight` is the old name of `contentCustomRight`, still accepted.
  const customRight = contentCustomRight ?? contentRight

  const hasRight =
    isShown(customRight) ||
    isShown(textRight) ||
    isShown(tagRight) ||
    arrow ||
    isShown(actions)

  const right = hasRight && (
    <div
      data-slot="list-item-content-right"
      className="flex max-h-12 min-h-10 shrink-0 items-center gap-4 self-stretch"
    >
      {isShown(customRight) ? (
        <div className="flex min-h-10 min-w-10 items-center justify-center">
          {customRight}
        </div>
      ) : (
        <>
          {isShown(textRight) && (
            <div
              data-slot="list-item-text-right"
              className="flex items-center gap-2 text-body-medium whitespace-nowrap text-text-secondary"
            >
              {textRightTrend && <ListItemTrendIcon trend={textRightTrend} />}
              {textRight}
            </div>
          )}
          {isShown(tagRight) && (
            <Tag
              data-slot="list-item-tag-right"
              color="accent"
              emphasis="strong"
            >
              {tagRight}
            </Tag>
          )}
          {arrow && (
            <span
              data-slot="list-item-arrow"
              className="flex size-10 items-center justify-center text-icon-secondary"
            >
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                aria-hidden="true"
                className="size-5"
              />
            </span>
          )}
          {isShown(actions) && (
            <div
              data-slot="list-item-actions"
              className="flex items-center gap-3"
            >
              {actions}
            </div>
          )}
        </>
      )}
    </div>
  )

  // Figma Content: left and right 16px apart; Container pads it 16 × 12px.
  const content = (
    <>
      {hasAction && (
        <button
          type="button"
          data-slot="list-item-action"
          aria-labelledby={labelShown && !ariaLabel ? labelId : undefined}
          aria-label={ariaLabel}
          onClick={
            onClick as unknown as React.MouseEventHandler<HTMLButtonElement>
          }
          className="absolute inset-0 cursor-pointer rounded-[inherit] outline-none"
        />
      )}
      {type === "container" && showRibbon && (
        <span
          data-slot="list-item-ribbon"
          aria-hidden="true"
          className={ribbonVariants({ ribbon })}
        />
      )}
      <div
        className={cn(
          "flex min-w-0 flex-1 items-start gap-4",
          type === "container" && "px-4 py-3",
          hasAction && overActionClassName
        )}
      >
        <ListItemContentLeft
          labelId={labelId}
          label={label}
          description={description}
          details={details}
          detailsTrend={detailsTrend}
          tag={tag}
          tagColor={tagColor}
          dragHandle={dragHandle}
          checkbox={checkbox}
          icon={icon}
          iconColor={iconColor}
          contentCustom={contentCustom ?? contentLeft}
        />
        {right}
      </div>
    </>
  )

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(listItemVariants({ type }), className),
        "aria-disabled": disabled || undefined,
        // Without the action button the name stays on the item (a native control).
        "aria-label": hasAction ? undefined : ariaLabel,
        // Disabled: nested checkboxes and buttons can't be reached either, and
        // keep their own colors under the 50% opacity, as in Figma.
        ...(disabled && { tabIndex: -1, inert: true }),
        onClick: isClickable && !hasAction ? onClick : undefined,
        children: content,
      },
      props
    ),
    render,
    state: {
      slot: "list-item",
      type,
      disabled,
      clickable: isClickable,
    },
  })
}

export {
  ListItem,
  ListItemContentLeft,
  ListItemTrendIcon,
  listItemVariants,
  type ListItemProps,
  type ListItemContentLeftProps,
  type ListItemTrend,
}
