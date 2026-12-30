import { CommandIcon } from "@hugeicons/core-free-icons"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Anatomia das Tabs nos dois boards (IB, node 427:46939), com conteúdo
// genérico. A Área de conteúdo, que os boards não têm, foi acrescentada.

/** A parte `selector` da aba `index` (a partir de 0), ou a aba inteira. */
const inTab =
  (index: number, selector?: string): AnatomyTarget =>
  (root) => {
    const tab = root.querySelectorAll("[data-slot=tabs-trigger]")[index]
    return (selector ? tab?.querySelector(selector) : tab) ?? null
  }

const callouts: Callout[] = [
  { number: 1, kind: "area-top", target: inTab(0), length: 24 },
  {
    number: 3,
    kind: "top",
    target: inTab(1, "[data-slot=tabs-trigger-icon] svg"),
  },
  {
    number: 2,
    kind: "top",
    target: inTab(1, "[data-slot=tabs-trigger-label]"),
  },
  { number: 4, kind: "top", target: inTab(1, "[data-slot=tabs-badge]") },
  // À esquerda (pedido da pessoa; no board, embaixo), para o conteúdo ficar
  // perto das abas.
  { number: 5, kind: "start", target: inTab(0, "[data-indicator]") },
  {
    number: 6,
    kind: "end",
    target: (root) => root.querySelector("[data-slot-placeholder]"),
  },
]

export function TabsAnatomyExample() {
  return (
    <Example label="Anatomia das Tabs, com duas abas, a primeira ativa: 1. Tab item, a aba inteira; 2. Label; 3. Icon, antes da label; 4. Badge, depois da label; 5. Indicador ativo, a linha embaixo da aba; 6. Área de conteúdo, embaixo das abas">
      <AnatomyCallouts callouts={callouts} className="w-98 px-9 pt-13">
        <Tabs value="1">
          <TabsList>
            <TabsTrigger value="1" icon={CommandIcon}>
              Label
              {/* O indicador é um pseudo-elemento da aba, que não dá para
                  medir: esta marca invisível ocupa o lugar dele. */}
              <span
                data-indicator=""
                className="absolute inset-x-0 bottom-0 h-1"
              />
            </TabsTrigger>
            <TabsTrigger value="2" icon={CommandIcon} badge={1}>
              Label
            </TabsTrigger>
          </TabsList>
          <TabsContent value="1">
            <span
              data-slot-placeholder=""
              className="flex h-11 items-center justify-center border border-dashed border-[#9747ff] bg-[#9747ff]/20 text-body-medium text-[#9747ff]"
            >
              Slot
            </span>
          </TabsContent>
        </Tabs>
      </AnatomyCallouts>
    </Example>
  )
}
