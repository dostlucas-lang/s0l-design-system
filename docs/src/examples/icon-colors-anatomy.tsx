import { Search01Icon } from "@hugeicons/core-free-icons"

import { IconColors } from "@/components/ui/icon-colors"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Icon Colors (node
// 2283:9452). O Container (1) apontado pela esquerda e o Icon (2) pela
// direita, com as linhas do board (32px e 42px).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  {
    number: 1,
    kind: "start",
    target: by("[data-slot=icon-colors]"),
    length: 32,
  },
  {
    number: 2,
    kind: "end",
    target: by("[data-slot=icon-colors] svg"),
    length: 42,
  },
]

export function IconColorsAnatomyExample() {
  return (
    <Example label="Anatomia do Icon Colors: 1. Container, o fundo suave em volta do ícone, apontado pela esquerda; 2. Icon, a lupa, apontada pela direita">
      <AnatomyCallouts callouts={callouts} className="w-max px-12">
        <IconColors color="accent" container icon={Search01Icon} />
      </AnatomyCallouts>
    </Example>
  )
}
