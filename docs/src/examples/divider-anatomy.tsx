import { Divider } from "@/components/ui/divider"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Anatomia do Divider: o componente real, com 320px, e o número em cima. Ele
// tem uma parte só.

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-slot=divider]") },
]

export function DividerAnatomyExample() {
  return (
    <Example label="Anatomia do Divider: 1. Line, uma linha fina e cinza na horizontal">
      {/* pt-13: o número e a linha de anotação, acima do Divider. */}
      <AnatomyCallouts callouts={callouts} className="w-80 pt-13">
        <Divider />
      </AnatomyCallouts>
    </Example>
  )
}
