import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { CommandIcon } from "@hugeicons/core-free-icons"
import { fn } from "storybook/test"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputSearch } from "@/components/ui/input-search"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

// Story-only arg matching the Figma Show Kbd.
type InputSearchStoryArgs = React.ComponentProps<typeof InputSearch> & {
  showKbd: boolean
}

const shortcut = (
  <KbdGroup>
    <Kbd label="Command">
      <HugeiconsIcon icon={CommandIcon} />
    </Kbd>
    <Kbd>K</Kbd>
  </KbdGroup>
)

const meta = {
  title: "Components/Input Search",
  component: InputSearch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para encontrar conteúdo relevante ao inserir palavras-chave.",
      },
    },
  },
  args: {
    placeholder: "Buscar",
    disabled: false,
    readOnly: false,
    clearable: true,
    showKbd: false,
    className: "w-60",
    onChange: fn(),
    onClear: fn(),
  },
  argTypes: {
    helpText: { control: "text" },
    action: { control: false },
    kbd: { table: { disable: true } },
  },
  render: ({ showKbd, ...args }) => (
    <InputSearch {...args} kbd={showKbd && shortcut} />
  ),
} satisfies Meta<InputSearchStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid w-fit grid-cols-2 gap-x-10 gap-y-8">
      <InputSearch className="w-60" placeholder="Buscar" />
      <InputSearch className="w-60" placeholder="Buscar" disabled />
      <InputSearch className="w-60" defaultValue="Value" />
      <InputSearch className="w-60" defaultValue="Value" readOnly />
    </div>
  ),
}

export const Filled: Story = {
  args: { defaultValue: "Value" },
}

export const WithHelpText: Story = {
  args: { helpText: "Text Help" },
}

// Figma Show Kbd, in the Default, Disabled, Filled and Read Only states.
export const WithKbd: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid w-fit grid-cols-2 gap-x-10 gap-y-8">
      <InputSearch className="w-60" kbd={shortcut} />
      <InputSearch className="w-60" kbd={shortcut} disabled />
      <InputSearch className="w-60" kbd={shortcut} defaultValue="Value" />
      <InputSearch
        className="w-60"
        kbd={shortcut}
        defaultValue="Value"
        readOnly
      />
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "Value" },
}
