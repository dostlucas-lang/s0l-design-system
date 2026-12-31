import { CommandIcon } from "@hugeicons/core-free-icons"

import { BottomBar, BottomBarItem } from "@/components/ui/bottom-bar"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Sem board no Figma: conteúdo genérico, com três itens para separar os
// marcadores (o Item no primeiro, o Icon e a Label no segundo e o Badge no
// terceiro).

/** A parte `selector` do item `index` (a partir de 0), ou o item inteiro. */
const inItem =
  (index: number, selector?: string): AnatomyTarget =>
  (root) => {
    const item = root.querySelectorAll("[data-slot=bottom-bar-item]")[index]
    return (selector ? item?.querySelector(selector) : item) ?? null
  }

const bar: AnatomyTarget = (root) =>
  root.querySelector("[data-slot=bottom-bar]")

const callouts: Callout[] = [
  { number: 1, kind: "area-start", target: bar },
  { number: 2, kind: "area-top", target: inItem(0), length: 36 },
  {
    number: 3,
    kind: "top",
    target: inItem(1, "[data-slot=bottom-bar-item-icon]"),
    above: bar,
  },
  {
    number: 4,
    kind: "bottom",
    target: inItem(1, "[data-slot=bottom-bar-item-label]"),
    length: 40,
  },
  {
    number: 5,
    kind: "end",
    target: inItem(2, "[data-slot=bottom-bar-item-badge]"),
    length: 32,
  },
]

export function BottomBarAnatomyExample() {
  return (
    <Example label="Anatomia da Bottom Bar, com três itens, o primeiro ativo: 1. Container, a barra inteira, com os cantos arredondados; 2. Item, um destino da barra; 3. Icon, em cima, no item; 4. Label, embaixo do ícone; 5. Badge, o número no canto superior direito do item">
      <AnatomyCallouts callouts={callouts} className="w-max px-11 py-14">
        <BottomBar>
          <BottomBarItem icon={CommandIcon} label="Label" active />
          <BottomBarItem icon={CommandIcon} label="Label" />
          <BottomBarItem icon={CommandIcon} label="Label" badge={1} />
        </BottomBar>
      </AnatomyCallouts>
    </Example>
  )
}
