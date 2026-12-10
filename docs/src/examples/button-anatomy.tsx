import { CommandIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"

import {
  AnatomyDiagram,
  bySelector,
  byText,
  type AnatomyMarker,
} from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: [S0L] DESIGN SYSTEM, frame .Example (node 10826:5032).
// Botão com label e botão só com ícone, com os marcadores 1 (Label),
// 2 (Ícone) e 3 (Contêiner). Label e ícones genéricos ("Label" e command).
// Os marcadores se alinham às partes do Button renderizado.

const BUTTON = "[data-slot=button]"

const withLabel: AnatomyMarker[] = [
  {
    number: 2,
    direction: "down",
    target: bySelector(`${BUTTON} [data-icon=inline-start]`),
  },
  { number: 1, direction: "down", target: byText(BUTTON) },
  {
    number: 2,
    direction: "down",
    target: bySelector(`${BUTTON} [data-icon=inline-end]`),
  },
  { number: 3, direction: "up", target: bySelector(BUTTON) },
]

const iconOnly: AnatomyMarker[] = [
  { number: 2, direction: "down", target: bySelector(`${BUTTON} svg`) },
  { number: 3, direction: "up", target: bySelector(BUTTON) },
]

export function ButtonAnatomyExample() {
  return (
    <Example label="Anatomia do Button: 1. Label, 2. Ícone, 3. Contêiner">
      <div className="flex items-center gap-6">
        <AnatomyDiagram markers={withLabel}>
          <Button>
            <HugeiconsIcon icon={CommandIcon} data-icon="inline-start" />
            Label
            <HugeiconsIcon icon={CommandIcon} data-icon="inline-end" />
          </Button>
        </AnatomyDiagram>

        <AnatomyDiagram markers={iconOnly}>
          <Button iconOnly aria-label="Label">
            <HugeiconsIcon icon={CommandIcon} />
          </Button>
        </AnatomyDiagram>
      </div>
    </Example>
  )
}
