import { CommandIcon } from "@hugeicons/core-free-icons"

import { InputArea } from "@/components/ui/input-area"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input Area (node
// 406:10150). O Input Area real com 320px, como no board, e conteúdo
// genérico. Label, Obrigatório e Icon Help são apontados por cima (.Pointer
// Bottom), Icon, Value e Text Help pela esquerda, numa coluna, e Button
// Clear e Resize Handle pela direita. No DS, a label fica acima do campo
// (no board, dentro dele).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-area-icon]") },
  { number: 5, kind: "start", target: by("[data-slot=input-area-control]") },
  { number: 6, kind: "end", target: by("[data-slot=input-clear]") },
  {
    number: 7,
    kind: "end",
    target: by("[data-slot=input-area-resize-handle]"),
  },
  { number: 8, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputAreaAnatomyExample() {
  return (
    <Example label="Anatomia do Input Area: 1. Label, 2. Obrigatório e 3. Icon Help, apontados por cima; 4. Icon, 5. Value e 8. Text Help, apontados pela esquerda; 6. Button Clear, no canto de cima do campo, e 7. Resize Handle, no canto de baixo, apontados pela direita">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-12 pl-10"
      >
        <InputArea
          label="Label"
          required
          info="Info"
          icon={CommandIcon}
          defaultValue="Value"
          helpText="Text Help"
          // Mais alto que uma linha, como no board (três linhas de texto):
          // separa o Icon (no topo) do Value (no meio do campo).
          className="w-80 [&_textarea]:min-h-26"
        />
      </AnatomyCallouts>
    </Example>
  )
}
