import type { Meta, StoryObj } from "@storybook/react-vite"

import { Stats } from "@/components/ui/stats"
import { TooltipProvider } from "@/components/ui/tooltip"

const sizes = ["sm", "md", "lg"] as const
const trends = ["positive", "negative"] as const
// "default": without `trendColor`, the color follows the direction.
const trendColors = ["default", "success", "danger"] as const

// Story-only args: the Figma Stats properties as flat controls.
type StatsStoryArgs = {
  size: (typeof sizes)[number]
  label: string
  showInfo: boolean
  info: string
  value: string
  showTrend: boolean
  trend: (typeof trends)[number]
  trendColor: (typeof trendColors)[number]
  trendValue: string
  showDescription: boolean
  description: string
}

// No `component`: the table lists only the argTypes below, in their order.
const meta = {
  title: "Components/Stats",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para apresentar indicadores numéricos de alta relevância, permitindo a compreensão rápida de métricas importantes da aplicação.",
      },
    },
  },
  args: {
    size: "sm",
    label: "Label",
    showInfo: false,
    info: "How this number is calculated",
    value: "1.000",
    showTrend: false,
    trend: "positive",
    trendColor: "default",
    trendValue: "100%",
    showDescription: true,
    description: "Description",
  },
  argTypes: {
    size: {
      description: "Figma Size: Small / Medium / Large.",
      control: "inline-radio",
      options: sizes,
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: '"sm"' },
      },
    },
    label: {
      description:
        "`label`: Label/Small in Text/Primary. Required, unlike the Figma Show Label toggle.",
      control: "text",
      table: { type: { summary: "ReactNode" } },
    },
    showInfo: {
      description: "Figma Show Info Icon: pass the tooltip text in `info`.",
      control: "boolean",
      table: { type: { summary: "boolean" } },
    },
    info: {
      description: "`info`: what the Info icon's Tooltip says.",
      control: "text",
      if: { arg: "showInfo" },
      table: { type: { summary: "ReactNode" } },
    },
    value: {
      description: "Figma Value: `value`, in the Heading style of the size.",
      control: "text",
      table: { type: { summary: "ReactNode" } },
    },
    showTrend: {
      description: "Figma Show Trend: pass `trend` and `trendValue`.",
      control: "boolean",
      table: { type: { summary: "boolean" } },
    },
    trend: {
      description:
        "Figma Negative: `trend` (positive = False, negative = True).",
      control: "inline-radio",
      options: trends,
      if: { arg: "showTrend" },
      table: { type: { summary: '"positive" | "negative"' } },
    },
    trendColor: {
      description:
        "Figma Color: `trendColor`. By default, success when it goes up and danger when it goes down; set it for metrics where a drop is good.",
      control: "inline-radio",
      options: trendColors,
      if: { arg: "showTrend" },
      table: { type: { summary: '"success" | "danger"' } },
    },
    trendValue: {
      description: "Figma Trend Value: `trendValue`, Label/Small.",
      control: "text",
      if: { arg: "showTrend" },
      table: { type: { summary: "ReactNode" } },
    },
    showDescription: {
      description: "Figma Show Description: pass `description`.",
      control: "boolean",
      table: { type: { summary: "boolean" } },
    },
    description: {
      description: "`description`: Body/Small in Text/Secondary.",
      control: "text",
      if: { arg: "showDescription" },
      table: { type: { summary: "ReactNode" } },
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="w-36">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  render: (args) => (
    <Stats
      size={args.size}
      label={args.label}
      info={args.showInfo ? args.info : undefined}
      value={args.value}
      trend={args.showTrend ? args.trend : undefined}
      trendColor={args.trendColor === "default" ? undefined : args.trendColor}
      trendValue={args.trendValue}
      description={args.showDescription ? args.description : undefined}
    />
  ),
} satisfies Meta<StatsStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Small: Story = { args: { size: "sm" } }

export const Medium: Story = { args: { size: "md" } }

export const Large: Story = { args: { size: "lg" } }

export const PositiveTrend: Story = {
  args: { showTrend: true, trend: "positive" },
}

export const NegativeTrend: Story = {
  args: { showTrend: true, trend: "negative" },
}

export const NegativeTrendSuccess: Story = {
  args: {
    label: "Tempo de resposta",
    value: "8 min",
    showTrend: true,
    trend: "negative",
    trendColor: "success",
    trendValue: "12%",
    description: "vs. mês anterior",
  },
}

export const PositiveTrendDanger: Story = {
  args: {
    label: "Cancelamentos",
    value: "38",
    showTrend: true,
    trend: "positive",
    trendColor: "danger",
    trendValue: "5%",
    description: "vs. mês anterior",
  },
}

export const WithInfo: Story = { args: { showInfo: true } }
