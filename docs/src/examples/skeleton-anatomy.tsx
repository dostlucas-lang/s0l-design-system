import { Skeleton } from "@/components/ui/skeleton"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Skeleton (node
// 2218:29322): uma forma de 112px com o número em cima. O Icon do board do IB
// (node 1304:16771) não entra: o componente não tem essa parte.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-slot=skeleton]"),
  },
]

export function SkeletonAnatomyExample() {
  return (
    <Example label="Anatomia do Skeleton: 1. Shape, um bloco cinza quadrado com os cantos arredondados">
      {/* pt-13: o número e a linha, acima da forma. */}
      <AnatomyCallouts callouts={callouts} className="w-28 pt-13">
        <Skeleton className="size-28" />
      </AnatomyCallouts>
    </Example>
  )
}
