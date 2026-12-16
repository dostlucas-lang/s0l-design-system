import { CommandIcon } from "@hugeicons/core-free-icons"

import { InputSelect, InputSelectItem } from "@/components/ui/input-select"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input Select (node
// 1344:3246), e DS APP (node 2846:3759). O Input Select real com 320px, como
// a Anatomia do Input Number, e conteúdo genérico. Label, Obrigatório, Icon
// Help, Button Clear e Chevron são apontados por cima (.Pointer Bottom, como
// no board); o Prefix e o Value, por baixo; o Icon e o Text Help, pela
// esquerda, numa coluna, como no Input Number. O Prefix não está no board:
// entrou porque o componente o tem (aprovado). No DS, a label fica acima do
// campo e o Icon Help ao lado dela (no board IB, os dois dentro do campo).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-select-icon]") },
  {
    number: 5,
    kind: "bottom",
    target: byText("[data-slot=input-select-prefix]"),
  },
  {
    number: 6,
    kind: "bottom",
    target: byText("[data-slot=input-select-value]"),
  },
  { number: 7, kind: "top", target: by("[data-slot=input-clear]") },
  { number: 8, kind: "top", target: by("[data-slot=input-select-chevron]") },
  { number: 9, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputSelectAnatomyExample() {
  return (
    <Example label="Anatomia do Input Select: 1. Label, 2. Obrigatório e 3. Icon Help, acima do campo, 7. Button Clear e 8. Chevron, no fim do campo, apontados por cima; 4. Icon e 9. Text Help, apontados pela esquerda; 5. Prefix e 6. Value, apontados por baixo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <InputSelect
          label="Label"
          required
          info="Info"
          icon={CommandIcon}
          prefix="Prefix"
          defaultValue="Value"
          helpText="Text Help"
          className="w-80"
        >
          <InputSelectItem value="Value">Value</InputSelectItem>
        </InputSelect>
      </AnatomyCallouts>
    </Example>
  )
}
