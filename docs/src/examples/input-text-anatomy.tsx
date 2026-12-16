import { CommandIcon, Copy01Icon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { InputText } from "@/components/ui/input-text"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input Text (node
// 354:24972). O Input Text real com 320px, como no board, e conteúdo
// genérico. Label, Obrigatório, Icon Help, Button Clear e Action Inset são
// apontados por cima (.Pointer Bottom, como no board); o Prefix e o Value,
// por baixo; o Icon e o Text Help, pela esquerda, numa coluna, como no Input
// Number e no Input Select. O Prefix não está no board: entrou porque o
// componente o tem (aprovado). No DS, a label fica acima do campo e o Icon
// Help ao lado dela (no board, os dois dentro do campo).
//
// O `<input>` ocupa a largura do campo; aqui ele se ajusta ao valor
// (`field-sizing: content`), para o marcador 6 apontar o valor, e não o meio
// do campo, como na Anatomia do Input Number. Exceção da Anatomia, por
// classe.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-text-icon]") },
  {
    number: 5,
    kind: "bottom",
    target: byText("[data-slot=input-text-prefix]"),
  },
  { number: 6, kind: "bottom", target: by("[data-slot=input-text-input]") },
  { number: 7, kind: "top", target: by("[data-slot=input-clear]") },
  { number: 8, kind: "top", target: by("[data-slot=input-action]") },
  { number: 9, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputTextAnatomyExample() {
  return (
    <Example label="Anatomia do Input Text: 1. Label, 2. Obrigatório e 3. Icon Help, acima do campo, 7. Button Clear e 8. Action Inset, no fim do campo, apontados por cima; 4. Icon e 9. Text Help, apontados pela esquerda; 5. Prefix e 6. Value, apontados por baixo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <InputText
          label="Label"
          required
          info="Info"
          icon={CommandIcon}
          prefix="Prefix"
          defaultValue="Value"
          helpText="Text Help"
          action={
            <InputAction aria-label="Copiar">
              <HugeiconsIcon icon={Copy01Icon} />
            </InputAction>
          }
          className="w-80 [&_[data-slot=input-text-input]]:field-sizing-content [&_[data-slot=input-text-input]]:w-auto"
        />
      </AnatomyCallouts>
    </Example>
  )
}
