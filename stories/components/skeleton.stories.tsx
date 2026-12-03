import type { Meta, StoryObj } from "@storybook/react-vite"

import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton"

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para representar visualmente o carregamento de conteúdo, simulando a estrutura da interface antes que os dados reais sejam exibidos.",
      },
    },
  },
  args: {
    className: "h-4 w-48",
  },
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

// SkeletonGroup marca a região como carregando e avisa o leitor de tela.
export const Profile: Story = {
  render: () => (
    <SkeletonGroup className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-36" />
      </div>
    </SkeletonGroup>
  ),
}

export const Card: Story = {
  render: () => (
    <SkeletonGroup
      label="Carregando cartão"
      className="flex w-64 flex-col gap-3"
    >
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </SkeletonGroup>
  ),
}
