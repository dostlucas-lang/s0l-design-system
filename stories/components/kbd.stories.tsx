import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpBigIcon, CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para representar teclas ou atalhos de teclado, facilitando a identificação dos comandos disponíveis na interface.",
      },
    },
  },
  args: {
    children: "Esc",
    inverse: false,
  },
  argTypes: {
    children: { control: "text" },
    inverse: { control: "boolean" },
    // Only for keys drawn as an icon (WithIcon).
    label: { table: { disable: true } },
  },
  decorators: [
    // The Inverse keys sit on Background/Inverse/Primary, as in Figma.
    (Story, { args }) => (
      <div
        className={cn(
          "w-fit rounded-md p-6",
          args.inverse && "bg-background-inverse-primary"
        )}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Kbd>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithIcon: Story = {
  argTypes: { children: { table: { disable: true } } },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Kbd {...args} label="Command">
        <HugeiconsIcon icon={CommandIcon} />
      </Kbd>
      <Kbd {...args} label="Shift">
        <HugeiconsIcon icon={ArrowUpBigIcon} />
      </Kbd>
    </div>
  ),
}

/** Figma Keys=2 and 3, with Show Plus on (default) and off. */
export const Group: Story = {
  argTypes: { children: { table: { disable: true } } },
  render: ({ inverse }) => (
    <div className="flex flex-col items-start gap-6">
      {[true, false].map((showPlus) => (
        <div key={String(showPlus)} className="flex items-center gap-6">
          <KbdGroup inverse={inverse} showPlus={showPlus}>
            <Kbd label="Command">
              <HugeiconsIcon icon={CommandIcon} />
            </Kbd>
            <Kbd>B</Kbd>
          </KbdGroup>
          <KbdGroup inverse={inverse} showPlus={showPlus}>
            <Kbd>Ctrl</Kbd>
            <Kbd>Shift</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        </div>
      ))}
    </div>
  ),
}

export const Inverse: Story = {
  args: { inverse: true },
}

export const InButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Button variant="secondary" size="sm">
      Buscar
      <KbdGroup>
        <Kbd label="Command">
          <HugeiconsIcon icon={CommandIcon} />
        </Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </Button>
  ),
}

/** Inside a Tooltip the Kbd takes the Figma Inverse=True on its own. */
export const InTooltip: Story = {
  argTypes: { inverse: { table: { disable: true } } },
  render: (args) => (
    <Tooltip defaultOpen>
      <TooltipTrigger render={<Button variant="secondary">Fechar</Button>} />
      <TooltipContent>
        Fechar
        <Kbd {...args} />
      </TooltipContent>
    </Tooltip>
  ),
}
