import type { ComponentType } from "react"

import { AccordionPage } from "./pages/accordion"
import { AlertPage } from "./pages/alert"
import { AvatarPage } from "./pages/avatar"
import { BadgePage } from "./pages/badge"
import { BottomSheetPage } from "./pages/bottom-sheet"
import { BreadcrumbPage } from "./pages/breadcrumb"
import { CardPage } from "./pages/card"
import { CarouselPage } from "./pages/carousel"
import { ChartBarPage } from "./pages/chart-bar"
import { ChartDonutPage } from "./pages/chart-donut"
import { ChartLinePage } from "./pages/chart-line"
import { CheckboxPage } from "./pages/checkbox"
import { ChipPage } from "./pages/chip"
import { DataItemPage } from "./pages/data-item"
import { DatePickerPage } from "./pages/date-picker"
import { DropdownPage } from "./pages/dropdown"
import { ButtonPage } from "./pages/button"

export type NavItem = {
  /** Usado na URL: #/components/button */
  slug: string
  label: string
  /** Sem página ainda: o item aparece no menu e abre o aviso "Em construção". */
  page?: ComponentType
}

export type NavGroup = {
  slug: string
  label: string
  items: NavItem[]
}

export const nav: NavGroup[] = [
  {
    slug: "foundations",
    label: "Foundations",
    items: [
      { slug: "color", label: "Cores" },
      { slug: "typography", label: "Tipografia" },
      { slug: "icons", label: "Ícones" },
      { slug: "layout", label: "Layout" },
      { slug: "theming", label: "Temas" },
    ],
  },
  {
    slug: "components",
    label: "Components",
    items: [
      { slug: "accordion", label: "Accordion", page: AccordionPage },
      { slug: "alert", label: "Alert", page: AlertPage },
      { slug: "avatar", label: "Avatar", page: AvatarPage },
      { slug: "backdrop", label: "Backdrop" },
      { slug: "badge", label: "Badge", page: BadgePage },
      { slug: "bottom-bar", label: "Bottom Bar" },
      { slug: "bottom-sheet", label: "Bottom Sheet", page: BottomSheetPage },
      { slug: "breadcrumb", label: "Breadcrumb", page: BreadcrumbPage },
      { slug: "button", label: "Button", page: ButtonPage },
      { slug: "calendar", label: "Calendar" },
      { slug: "card", label: "Card", page: CardPage },
      { slug: "carousel", label: "Carousel", page: CarouselPage },
      { slug: "chart-bar", label: "Chart Bar", page: ChartBarPage },
      { slug: "chart-donut", label: "Chart Donut", page: ChartDonutPage },
      { slug: "chart-line", label: "Chart Line", page: ChartLinePage },
      { slug: "checkbox", label: "Checkbox", page: CheckboxPage },
      { slug: "chip", label: "Chip", page: ChipPage },
      { slug: "data-item", label: "Data Item", page: DataItemPage },
      { slug: "data-table", label: "Data Table" },
      { slug: "date-picker", label: "Date Picker", page: DatePickerPage },
      { slug: "divider", label: "Divider" },
      { slug: "drawer", label: "Drawer" },
      { slug: "dropdown", label: "Dropdown", page: DropdownPage },
      { slug: "empty-state", label: "Empty State" },
      { slug: "icon-colors", label: "Icon Colors" },
      { slug: "input-area", label: "Input Area" },
      { slug: "input-file", label: "Input File" },
      { slug: "input-number", label: "Input Number" },
      { slug: "input-otp", label: "Input OTP" },
      { slug: "input-password", label: "Input Password" },
      { slug: "input-search", label: "Input Search" },
      { slug: "input-select", label: "Input Select" },
      { slug: "input-text", label: "Input Text" },
      { slug: "kbd", label: "Kbd" },
      { slug: "label", label: "Label" },
      { slug: "level-indicator", label: "Level Indicator" },
      { slug: "link", label: "Link" },
      { slug: "list-item", label: "List Item" },
      { slug: "modal", label: "Modal" },
      { slug: "pagination", label: "Pagination" },
      { slug: "popover", label: "Popover" },
      { slug: "progress-bar", label: "Progress Bar" },
      { slug: "radio-button", label: "Radio Button" },
      { slug: "skeleton", label: "Skeleton" },
      { slug: "slider", label: "Slider" },
      { slug: "spinner", label: "Spinner" },
      { slug: "stats", label: "Stats" },
      { slug: "stepper", label: "Stepper" },
      { slug: "table", label: "Table" },
      { slug: "tabs", label: "Tabs" },
      { slug: "tag", label: "Tag" },
      { slug: "tile", label: "Tile" },
      { slug: "timeline", label: "Timeline" },
      { slug: "toast", label: "Toast" },
      { slug: "toggle-switch", label: "Toggle Switch" },
      { slug: "tooltip", label: "Tooltip" },
    ],
  },
]

/** A página inicial (boas-vindas). */
export const defaultPath = "/"

export function findPage(path: string) {
  const [, group, item] = path.split("/")
  const navGroup = nav.find((g) => g.slug === group)
  const navItem = navGroup?.items.find((i) => i.slug === item)
  return navGroup && navItem ? { group: navGroup, item: navItem } : undefined
}
