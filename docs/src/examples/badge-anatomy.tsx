import { Badge } from "@/components/ui/badge"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), página Anatomia do Badge (node
// 2198:18478). Os dois tipos, um em cima do outro, 40px entre eles: o ponto
// (Indicador) e o Numérico. O 1 (Container) chega pela esquerda; o 2 (Label)
// pela direita, até o número. Componente real, nas posições do Figma.
//
// O ponto do Indicador é desenhado por um ::before do Badge, que não pode ser
// medido: um span invisível do mesmo tamanho (8px) fica sobre ele só para o
// marcador 1 achar a borda certa.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "start",
    target: bySelector("[data-part=dot]"),
    length: 27,
  },
  {
    number: 1,
    kind: "start",
    target: bySelector("[data-part=label] [data-slot=badge]"),
    length: 23,
  },
  {
    number: 2,
    kind: "end",
    target: byText("[data-part=label] [data-slot=badge]"),
  },
]

export function BadgeAnatomyExample() {
  return (
    <Example label="Anatomia do Badge, com os dois tipos, um embaixo do outro: o Indicador, só o ponto, com 1. Container à esquerda; e o Numérico, com o número 1, com 1. Container à esquerda e 2. Label, o número, à direita">
      <AnatomyCallouts
        callouts={callouts}
        className="h-[88px] w-[92px] shrink-0"
      >
        <Badge className="absolute top-1 left-10" />
        <span data-part="dot" className="absolute top-2 left-11 size-2" />
        <span data-part="label" className="absolute top-[68px] left-10 flex">
          <Badge>1</Badge>
        </span>
      </AnatomyCallouts>
    </Example>
  )
}
