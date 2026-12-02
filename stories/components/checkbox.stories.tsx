import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import {
  Checkbox,
  CheckboxGroup,
  CheckboxNestedGroup,
} from "@/components/ui/checkbox"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para selecionar um ou mais itens de uma lista, ou ativar e desativar um item em particular.",
      },
    },
  },
  args: {
    label: "Label",
    description: "",
    error: "",
    labelPosition: "right",
    checked: false,
    indeterminate: false,
    readOnly: false,
    disabled: false,
    nested: false,
    showNestIndicator: true,
    onCheckedChange: fn(),
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    labelPosition: { control: "inline-radio", options: ["right", "left"] },
  },
  // Keeps the checked control in sync when the checkbox is clicked.
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    return (
      <Checkbox
        {...args}
        aria-label={args.label ? undefined : "Label"}
        onCheckedChange={(checked, details) => {
          updateArgs({ checked, indeterminate: false })
          args.onCheckedChange?.(checked, details)
        }}
      />
    )
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Checked: Story = {
  args: { checked: true },
}

export const Indeterminate: Story = {
  args: { indeterminate: true },
}

export const WithDescription: Story = {
  args: {
    label: "Email notifications",
    description: "Get notified about account activity.",
    checked: true,
  },
}

export const WithError: Story = {
  args: {
    label: "Li e aceito os termos de uso",
    error: "Aceite os termos para continuar.",
  },
}

export const ErrorStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Checkbox label="Label" error="Text Error" />
      <Checkbox label="Label" error="Text Error" defaultChecked />
      <Checkbox label="Label" error="Text Error" indeterminate />
      <Checkbox label="Label" error="Text Error" labelPosition="left" />
      <Checkbox aria-label="Label" error />
    </div>
  ),
}

export const LabelLeft: Story = {
  args: { labelPosition: "left" },
}

export const NoLabel: Story = {
  args: { label: "" },
}

export const ReadOnly: Story = {
  args: { readOnly: true, checked: true },
}

export const Disabled: Story = {
  args: { disabled: true, checked: true },
}

// A parent checkbox: checking it checks every child, and it turns
// indeterminate when only some are checked. The children sit in a group named
// by the parent's label.
export const Nested: Story = {
  render: function Render() {
    const fruits = ["Maçã", "Banana", "Laranja"]
    const [value, setValue] = React.useState<string[]>(["Maçã"])
    return (
      <CheckboxGroup
        aria-label="Frutas"
        allValues={fruits}
        value={value}
        onValueChange={setValue}
      >
        <Checkbox parent label="Todas as frutas" />
        <CheckboxNestedGroup>
          {fruits.map((fruit) => (
            <Checkbox key={fruit} value={fruit} label={fruit} />
          ))}
        </CheckboxNestedGroup>
      </CheckboxGroup>
    )
  },
}

export const Group: Story = {
  render: () => (
    <CheckboxGroup
      label="Frutas"
      helpText="Escolha as suas favoritas."
      defaultValue={["Maçã"]}
    >
      {["Maçã", "Banana", "Laranja"].map((fruit) => (
        <Checkbox key={fruit} value={fruit} label={fruit} />
      ))}
    </CheckboxGroup>
  ),
}

export const GroupHorizontal: Story = {
  render: () => (
    <CheckboxGroup label="Label" direction="horizontal">
      {["one", "two", "three"].map((value) => (
        <Checkbox key={value} value={value} label="Label" />
      ))}
    </CheckboxGroup>
  ),
}

export const GroupError: Story = {
  render: () => (
    <CheckboxGroup
      label="Como prefere ser avisado?"
      helpText="Escolha pelo menos um canal."
      error="Escolha pelo menos um canal para continuar."
    >
      {["E-mail", "SMS", "Notificação no app"].map((channel) => (
        <Checkbox key={channel} value={channel} label={channel} />
      ))}
    </CheckboxGroup>
  ),
}
