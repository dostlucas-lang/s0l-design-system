import { Spinner } from "@/components/ui/spinner"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Spinner (node
// 2219:30333), com o número em cima. O board mostra também o tipo Ring, que o
// componente não tem.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-slot=spinner]"),
  },
]

export function SpinnerAnatomyExample() {
  return (
    <Example label="Anatomia do Spinner: 1. Indicador de carregamento, oito traços em volta de um centro">
      {/* pt-13: o número e a linha, acima do Spinner. */}
      <AnatomyCallouts callouts={callouts} className="w-10 pt-13">
        <Spinner size={40} />
      </AnatomyCallouts>
    </Example>
  )
}
