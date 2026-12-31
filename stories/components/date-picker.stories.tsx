import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { format } from "date-fns"
import { Calendar04Icon } from "@hugeicons/core-free-icons"

import { Chip } from "@/components/ui/chip"
import { DatePicker } from "@/components/ui/date-picker"
import { HugeiconsIcon } from "@/components/ui/icon"
import { argGates } from "../arg-gates"
import { inputLabelArgTypes, labelArgs } from "./label.args"

// The footer is on by default with `range` only, and Limpar only exists on
// mobile.
const gates = argGates<{ range?: boolean; mobile?: boolean }>({
  gateResetLabel: (args) => Boolean(args.range && args.mobile),
})

const meta = {
  title: "Components/Date Picker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Serve para selecionar uma data ou intervalo de datas.",
      },
    },
  },
  args: {
    ...labelArgs,
    type: "day",
    range: false,
    mobile: false,
    label: "Data",
    icon: false,
    disabled: false,
    readOnly: false,
    clearable: true,
  },
  argTypes: {
    ...gates.argTypes,
    type: {
      control: "inline-radio",
      options: ["day", "month", "year"],
      if: { arg: "range", truthy: false },
    },
    range: { control: "boolean" },
    singleField: { control: "boolean", if: { arg: "range" } },
    mobile: { control: "boolean" },
    showFooter: { control: "boolean", if: { arg: "range" } },
    resetLabel: { control: "text", if: { arg: "gateResetLabel" } },
    cancelLabel: { control: "text", if: { arg: "range" } },
    applyLabel: { control: "text", if: { arg: "range" } },
    icon: { control: "boolean" },
    ...inputLabelArgTypes,
    helpText: { control: "text" },
    error: { control: "text" },
    calendarProps: { control: false },
    trigger: { control: false },
    className: { table: { disable: true } },
    value: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    onClear: { table: { disable: true } },
  },
  decorators: [gates.decorator],
} satisfies Meta<typeof DatePicker>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Month: Story = {
  args: { type: "month", label: "Mês" },
}

export const Year: Story = {
  args: { type: "year", label: "Ano" },
}

export const WithIcon: Story = {
  args: { icon: true },
}

export const RangeWithoutFooter: Story = {
  args: { range: true, label: "Data inicial", showFooter: false },
}

export const WithError: Story = {
  args: { error: "Text Error" },
}

// Figma Input Date Range.
export const Range: Story = {
  args: {
    range: true,
    label: "Data inicial",
  },
}

// The range in one field, when two don't fit.
export const RangeSingleField: Story = {
  args: {
    range: true,
    singleField: true,
    label: "Período",
  },
}

// A Chip as the trigger: it shows the picked date in its values. The JSX
// stays in `render`, which build-guidelines copies as the usage example.
export const ChipTrigger: Story = {
  render: function Render(args) {
    const [date, setDate] = React.useState<Date>()
    return (
      <DatePicker
        mobile={args.mobile}
        value={date}
        onValueChange={setDate}
        trigger={
          <Chip
            menu
            icon={<HugeiconsIcon icon={Calendar04Icon} />}
            values={date ? [format(date, "dd/MM/yyyy")] : undefined}
          >
            Data
          </Chip>
        }
      />
    )
  },
  parameters: { controls: { include: ["mobile"] } },
}

// Figma Date Picker on Bottom Sheet.
export const Mobile: Story = {
  args: { mobile: true },
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
