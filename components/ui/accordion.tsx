import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import {
  ArrowDown01Icon,
  DragDropVerticalIcon,
} from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import {
  ListItemContentLeft,
  type ListItemContentLeftProps,
} from "@/components/ui/list-item"

// Mirrors the Figma Accordion component. Style (Divider / Container) is set
// once on the root and read by the items through group-data-[variant].
// `allowMultiple` lets several items be open at once (the default); off, opening
// an item closes the others. Base UI's `multiple` still works and wins if set.
function Accordion({
  className,
  variant = "divider",
  allowMultiple = true,
  multiple,
  ...props
}: AccordionPrimitive.Root.Props & {
  variant?: "divider" | "container"
  /** Several items can be open at once. Off: only one at a time. */
  allowMultiple?: boolean
}) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-variant={variant}
      multiple={multiple ?? allowMultiple}
      className={cn(
        "group/accordion flex w-full flex-col data-[variant=container]:gap-2",
        className
      )}
      {...props}
    />
  )
}

// The Divider and Container strokes are Inside in Figma: painted by ::after
// over the content, so they take no room (as in List Item). Container items
// have an 8px ribbon (the Figma .Ribbon component) flush against the left
// edge, under the stroke, and the header and content start 16px after it (or
// after the edge when the ribbon is hidden). Their hover is an overlay on top
// of the surface fill, painted by ::before.
const accordionItemVariants = cva(
  [
    "group/accordion-item relative isolate data-disabled:pointer-events-none",
    "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-border-secondary",
    // Divider
    "group-data-[variant=divider]/accordion:after:border-b group-data-[variant=divider]/accordion:hover:bg-background-hover",
    // Container
    "group-data-[variant=container]/accordion:rounded-md group-data-[variant=container]/accordion:bg-background-surface group-data-[variant=container]/accordion:after:border",
    "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] group-data-[variant=container]/accordion:hover:before:bg-background-hover",
  ],
  {
    variants: {
      showRibbon: {
        true: "group-data-[variant=container]/accordion:pl-2",
        false: "",
      },
    },
    defaultVariants: {
      showRibbon: true,
    },
  }
)

// Figma .Ribbon: the 8px strip on the left of a Container item.
const accordionRibbonVariants = cva(
  "pointer-events-none absolute inset-y-0 left-0 hidden w-2 rounded-l-[inherit] group-data-[variant=container]/accordion:block",
  {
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
  }
)

// The trigger's name is its whole visible text (WCAG 2.5.3, so speech users
// can say any of it); its panel is named by the title alone, so the region
// doesn't repeat the description and details.
type AccordionItemContextValue = {
  labelId: string
  /** False while the trigger shows custom content (no title to point at). */
  titled: boolean
  setTitled: (titled: boolean) => void
}

const AccordionItemContext =
  React.createContext<AccordionItemContextValue | null>(null)

function AccordionItem({
  className,
  ribbon = "accent",
  showRibbon = true,
  children,
  ...props
}: AccordionPrimitive.Item.Props &
  VariantProps<typeof accordionRibbonVariants> & {
    /** Figma Show Ribbon (Style=Container only). */
    showRibbon?: boolean
  }) {
  const labelId = React.useId()
  const [titled, setTitled] = React.useState(true)
  const context = React.useMemo(
    () => ({ labelId, titled, setTitled }),
    [labelId, titled]
  )
  return (
    <AccordionItemContext.Provider value={context}>
      <AccordionPrimitive.Item
        data-slot="accordion-item"
        data-ribbon={showRibbon ? ribbon : undefined}
        className={cn(accordionItemVariants({ showRibbon }), className)}
        {...props}
      >
        {showRibbon && (
          <span
            data-slot="accordion-ribbon"
            aria-hidden="true"
            className={accordionRibbonVariants({ ribbon })}
          />
        )}
        {children}
      </AccordionPrimitive.Item>
    </AccordionItemContext.Provider>
  )
}

// The header is the Figma .List Item Content Left (the same props as List
// Item, with `children` as the label) and the Chevron Down, 12px apart. A
// checkbox can't sit inside the trigger <button>, so it (and the drag handle
// before it) goes next to the trigger, in the header: the checkbox and the
// trigger are two separate controls. Figma has no Disabled: like List Item,
// it's the header at 50%.
function AccordionTrigger({
  className,
  children,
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
  ...props
}: AccordionPrimitive.Trigger.Props & Omit<ListItemContentLeftProps, "label">) {
  const item = React.useContext(AccordionItemContext)
  const ownId = React.useId()
  const labelId = item?.labelId ?? `${ownId}-label`
  const hasCheckbox = checkbox != null && typeof checkbox !== "boolean"
  const custom = contentCustom ?? contentLeft
  // A custom content replaces the checkbox too, as in List Item.
  const checkboxOutside =
    hasCheckbox && (custom == null || typeof custom === "boolean")
  const titled = custom == null
  const setTitled = item?.setTitled
  React.useEffect(() => {
    setTitled?.(titled)
  }, [titled, setTitled])
  return (
    <AccordionPrimitive.Header
      className={cn("flex", checkboxOutside && "items-start gap-3")}
    >
      {checkboxOutside && (
        <span
          data-slot="accordion-checkbox"
          className="flex max-h-18 min-h-16 shrink-0 items-center gap-3 self-stretch py-3 group-data-[variant=container]/accordion:pl-4 group-data-disabled/accordion-item:opacity-50"
        >
          {dragHandle && (
            <HugeiconsIcon
              data-slot="list-item-drag-handle"
              icon={DragDropVerticalIcon}
              aria-hidden="true"
              className="size-5 text-icon-secondary"
            />
          )}
          {checkbox}
        </span>
      )}
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 items-start gap-3 rounded-md py-3 text-left outline-none group-data-[variant=container]/accordion:px-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid data-disabled:opacity-50",
          checkboxOutside && "group-data-[variant=container]/accordion:pl-0",
          className
        )}
        {...props}
      >
        <ListItemContentLeft
          label={<span id={labelId}>{children}</span>}
          description={description}
          details={details}
          detailsTrend={detailsTrend}
          tag={tag}
          tagColor={tagColor}
          dragHandle={checkboxOutside ? false : dragHandle}
          checkbox={checkboxOutside ? undefined : checkbox}
          icon={icon}
          iconColor={iconColor}
          contentCustom={contentCustom ?? contentLeft}
        />
        <span className="flex max-h-12 min-h-10 shrink-0 items-center self-stretch">
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            data-slot="accordion-trigger-icon"
            className="pointer-events-none size-5 text-icon-secondary transition-transform group-aria-expanded/accordion-trigger:rotate-180"
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  const item = React.useContext(AccordionItemContext)
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      {...(item?.titled && { "aria-labelledby": item.labelId })}
      className="overflow-hidden data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "h-(--accordion-panel-height) pb-4 text-body-medium text-text-primary group-data-[variant=container]/accordion:px-4 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  accordionItemVariants,
  accordionRibbonVariants,
}
