import type { Meta, StoryObj } from "@storybook/react-vite"

import { InformationCircleIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  tooltipHitAreaClassName,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

// Story-only args for the positioning and text, which live on TooltipContent.
type TooltipStoryArgs = React.ComponentProps<typeof Tooltip> & {
  side: (typeof sides)[number]
  align: (typeof aligns)[number]
  content: string
}

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para fornecer informações complementares de forma contextual e temporária, acionado por hover ou foco.",
      },
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  args: {
    side: "top",
    align: "center",
    content: "Tooltip label",
  },
  argTypes: {
    side: { control: "inline-radio", options: sides },
    align: { control: "inline-radio", options: aligns },
    // Opening is driven by hover and focus, not by a control.
    open: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  render: ({ side, align, content, ...args }) => (
    <Tooltip {...args}>
      <TooltipTrigger render={<Button variant="secondary" />}>
        Hover me
      </TooltipTrigger>
      <TooltipContent side={side} align={align}>
        {content}
      </TooltipContent>
    </Tooltip>
  ),
} satisfies Meta<TooltipStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

// On a screen without a mouse, a tap on the Info icon opens the tooltip (it has
// a `description`), and a tap outside closes it. The trigger is close to the
// edge: the tooltip stays 24px from it.
export const InfoIcon: Story = {
  parameters: { layout: "fullscreen" },
  render: ({ side, align }) => (
    <div className="flex items-start gap-1 px-6 py-30">
      <Tooltip>
        <TooltipTrigger
          aria-label="Mais informações"
          description="Tempo máximo para responder a uma solicitação."
          className={cn(tooltipHitAreaClassName, "inline-flex rounded-xs")}
        >
          <HugeiconsIcon icon={InformationCircleIcon} className="size-4" />
        </TooltipTrigger>
        <TooltipContent side={side} align={align}>
          Tempo máximo para responder a uma solicitação.
        </TooltipContent>
      </Tooltip>
    </div>
  ),
}

export const Sides: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {sides.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="secondary" />}>
            {side}
          </TooltipTrigger>
          <TooltipContent side={side}>Tooltip on the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

// Pointer Align: start (Left), center and end (Right).
export const Align: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {aligns.map((align) => (
        <Tooltip key={align}>
          <TooltipTrigger render={<Button variant="secondary" />}>
            {align}
          </TooltipTrigger>
          <TooltipContent align={align}>Tooltip aligned {align}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
