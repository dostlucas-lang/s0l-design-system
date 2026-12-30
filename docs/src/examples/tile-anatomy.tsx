import { CommandIcon } from "@hugeicons/core-free-icons"

import { Tile } from "@/components/ui/tile"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Anatomia do Tile no board do APP (node 2230:5755), o que tem o Badge,
// com conteúdo genérico. No do IB, os números 1 e 3 estão trocados.

const callouts: Callout[] = [
  { number: 2, kind: "start", target: bySelector("[data-slot=tile-icon]") },
  { number: 3, kind: "start", target: byText("[data-slot=tile-label]") },
  { number: 4, kind: "end", target: bySelector("[data-slot=badge]") },
  { number: 1, kind: "end", target: bySelector("[data-slot=tile-surface]") },
]

export function TileAnatomyExample() {
  return (
    <Example label="Anatomia do Tile: 1. Container, o quadrado inteiro; 2. Ícone, no alto, à esquerda; 3. Label, embaixo, à esquerda; 4. Badge, com o número 2, no canto superior direito">
      <AnatomyCallouts callouts={callouts} className="px-10">
        <Tile icon={CommandIcon} label="Label" badge={2} />
      </AnatomyCallouts>
    </Example>
  )
}
