import { CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { Empty } from "./empty-state-content"

// Figma: Documentações DS APP (Rascunho), Anatomia do Empty State (node
// 2739:26385). O Empty State real com 320px, como no board, e conteúdo
// genérico. Os números ficam numa coluna à esquerda (.Pointer Right), e as
// linhas se esticam até a borda esquerda de cada parte. A ação ocupa a
// largura toda, como no board: é a direção Stacked.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=empty-state-icon]") },
  { number: 2, kind: "start", target: byText("[data-slot=empty-state-title]") },
  {
    number: 3,
    kind: "start",
    target: byText("[data-slot=empty-state-description]"),
  },
  { number: 4, kind: "start", target: by("[data-slot=empty-state-actions]") },
]

export function EmptyStateAnatomyExample() {
  return (
    <Example label="Anatomia do Empty State, de cima para baixo: 1. Icon, centralizado no topo; 2. Title; 3. Description; 4. Actions, com um botão em toda a largura">
      <AnatomyCallouts callouts={callouts} startColumn className="w-max pl-10">
        <Empty
          icon={CommandIcon}
          title="Title"
          description="Description"
          actions={<Button>Label</Button>}
          className="w-80"
        />
      </AnatomyCallouts>
    </Example>
  )
}
