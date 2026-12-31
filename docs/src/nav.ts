import type { ComponentType } from "react"

import { AccordionPage } from "./pages/accordion"
import { AlertPage } from "./pages/alert"
import { AvatarPage } from "./pages/avatar"
import { BadgePage } from "./pages/badge"
import { BorderPage } from "./pages/border"
import { BottomBarPage } from "./pages/bottom-bar"
import { BottomSheetPage } from "./pages/bottom-sheet"
import { BreadcrumbPage } from "./pages/breadcrumb"
import { CalendarPage } from "./pages/calendar"
import { CardPage } from "./pages/card"
import { CarouselPage } from "./pages/carousel"
import { ChartBarPage } from "./pages/chart-bar"
import { ChartDonutPage } from "./pages/chart-donut"
import { ChartLinePage } from "./pages/chart-line"
import { CheckboxPage } from "./pages/checkbox"
import { ChipPage } from "./pages/chip"
import { ColorPage } from "./pages/color"
import { DataItemPage } from "./pages/data-item"
import { DataTablePage } from "./pages/data-table"
import { DatePickerPage } from "./pages/date-picker"
import { DividerPage } from "./pages/divider"
import { DrawerPage } from "./pages/drawer"
import { DropdownPage } from "./pages/dropdown"
import { EmptyStatePage } from "./pages/empty-state"
import { IconColorsPage } from "./pages/icon-colors"
import { InputAreaPage } from "./pages/input-area"
import { InputFilePage } from "./pages/input-file"
import { InputNumberPage } from "./pages/input-number"
import { InputOtpPage } from "./pages/input-otp"
import { InputPasswordPage } from "./pages/input-password"
import { InputSearchPage } from "./pages/input-search"
import { InputSelectPage } from "./pages/input-select"
import { InputTextPage } from "./pages/input-text"
import { KbdPage } from "./pages/kbd"
import { LevelIndicatorPage } from "./pages/level-indicator"
import { LinkPage } from "./pages/link"
import { ListItemPage } from "./pages/list-item"
import { ModalPage } from "./pages/modal"
import { PaginationPage } from "./pages/pagination"
import { ProgressBarPage } from "./pages/progress-bar"
import { RadioButtonPage } from "./pages/radio-button"
import { SkeletonPage } from "./pages/skeleton"
import { SliderPage } from "./pages/slider"
import { SpinnerPage } from "./pages/spinner"
import { StatsPage } from "./pages/stats"
import { StepperPage } from "./pages/stepper"
import { TablePage } from "./pages/table"
import { TabsPage } from "./pages/tabs"
import { TagPage } from "./pages/tag"
import { TilePage } from "./pages/tile"
import { TimelinePage } from "./pages/timeline"
import { ToastPage } from "./pages/toast"
import { ToggleSwitchPage } from "./pages/toggle-switch"
import { TooltipPage } from "./pages/tooltip"
import { TypographyPage } from "./pages/typography"
import { BreakpointsPage } from "./pages/breakpoints"
import { ShadowPage } from "./pages/shadow"
import { SpacePage } from "./pages/space"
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
      { slug: "color", label: "Cores", page: ColorPage },
      { slug: "typography", label: "Tipografia", page: TypographyPage },
      { slug: "space", label: "Espaçamento", page: SpacePage },
      { slug: "border", label: "Bordas", page: BorderPage },
      { slug: "shadow", label: "Sombras", page: ShadowPage },
      { slug: "breakpoints", label: "Breakpoints", page: BreakpointsPage },
    ],
  },
  {
    slug: "components",
    label: "Components",
    items: [
      { slug: "accordion", label: "Accordion", page: AccordionPage },
      { slug: "alert", label: "Alert", page: AlertPage },
      { slug: "avatar", label: "Avatar", page: AvatarPage },
      { slug: "badge", label: "Badge", page: BadgePage },
      { slug: "bottom-bar", label: "Bottom Bar", page: BottomBarPage },
      { slug: "bottom-sheet", label: "Bottom Sheet", page: BottomSheetPage },
      { slug: "breadcrumb", label: "Breadcrumb", page: BreadcrumbPage },
      { slug: "button", label: "Button", page: ButtonPage },
      { slug: "calendar", label: "Calendar", page: CalendarPage },
      { slug: "card", label: "Card", page: CardPage },
      { slug: "carousel", label: "Carousel", page: CarouselPage },
      { slug: "chart-bar", label: "Chart Bar", page: ChartBarPage },
      { slug: "chart-donut", label: "Chart Donut", page: ChartDonutPage },
      { slug: "chart-line", label: "Chart Line", page: ChartLinePage },
      { slug: "checkbox", label: "Checkbox", page: CheckboxPage },
      { slug: "chip", label: "Chip", page: ChipPage },
      { slug: "data-item", label: "Data Item", page: DataItemPage },
      { slug: "data-table", label: "Data Table", page: DataTablePage },
      { slug: "date-picker", label: "Date Picker", page: DatePickerPage },
      { slug: "divider", label: "Divider", page: DividerPage },
      { slug: "drawer", label: "Drawer", page: DrawerPage },
      { slug: "dropdown", label: "Dropdown", page: DropdownPage },
      { slug: "empty-state", label: "Empty State", page: EmptyStatePage },
      { slug: "icon-colors", label: "Icon Colors", page: IconColorsPage },
      { slug: "input-area", label: "Input Area", page: InputAreaPage },
      { slug: "input-file", label: "Input File", page: InputFilePage },
      { slug: "input-number", label: "Input Number", page: InputNumberPage },
      { slug: "input-otp", label: "Input OTP", page: InputOtpPage },
      {
        slug: "input-password",
        label: "Input Password",
        page: InputPasswordPage,
      },
      { slug: "input-search", label: "Input Search", page: InputSearchPage },
      { slug: "input-select", label: "Input Select", page: InputSelectPage },
      { slug: "input-text", label: "Input Text", page: InputTextPage },
      { slug: "kbd", label: "Kbd", page: KbdPage },
      {
        slug: "level-indicator",
        label: "Level Indicator",
        page: LevelIndicatorPage,
      },
      { slug: "link", label: "Link", page: LinkPage },
      { slug: "list-item", label: "List Item", page: ListItemPage },
      { slug: "modal", label: "Modal", page: ModalPage },
      { slug: "pagination", label: "Pagination", page: PaginationPage },
      { slug: "progress-bar", label: "Progress Bar", page: ProgressBarPage },
      { slug: "radio-button", label: "Radio Button", page: RadioButtonPage },
      { slug: "skeleton", label: "Skeleton", page: SkeletonPage },
      { slug: "slider", label: "Slider", page: SliderPage },
      { slug: "spinner", label: "Spinner", page: SpinnerPage },
      { slug: "stats", label: "Stats", page: StatsPage },
      { slug: "stepper", label: "Stepper", page: StepperPage },
      { slug: "table", label: "Table", page: TablePage },
      { slug: "tabs", label: "Tabs", page: TabsPage },
      { slug: "tag", label: "Tag", page: TagPage },
      { slug: "tile", label: "Tile", page: TilePage },
      { slug: "timeline", label: "Timeline", page: TimelinePage },
      { slug: "toast", label: "Toast", page: ToastPage },
      { slug: "toggle-switch", label: "Toggle Switch", page: ToggleSwitchPage },
      { slug: "tooltip", label: "Tooltip", page: TooltipPage },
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
