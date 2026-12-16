import { CommandIcon } from "@hugeicons/core-free-icons"

import { InputNumber } from "@/components/ui/input-number"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input Number (node
// 427:36967). O Input Number real com 320px, como no board, e conteúdo
// genérico. Label, Obrigatório, Icon Help e os dois botões são apontados
// por cima (.Pointer Bottom, como no board), e o Value por baixo (.Pointer
// Top). O Icon e o Text Help são apontados pela esquerda, numa coluna, como
// no Input Area: por cima, o Icon cairia no mesmo ponto da Label, que no DS
// fica acima do começo do campo, e por baixo o Text Help ficaria à esquerda
// do Value, com os números fora de ordem.
//
// O `<input>` ocupa a largura do campo; aqui ele se ajusta ao valor
// (`field-sizing: content`), para o marcador 5 apontar o valor, e não o meio
// do campo. O valor tem quatro dígitos ("1.250"): com um só, a linha do 5
// cruzaria o Text Help, logo abaixo. Exceção da Anatomia, por classe. No DS, a
// label fica acima do campo e o Icon Help ao lado dela (no board, os dois
// dentro do campo).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-number-icon]") },
  { number: 5, kind: "bottom", target: by("[data-slot=input-number-input]") },
  { number: 6, kind: "top", target: by("[data-slot=input-number-decrement]") },
  { number: 7, kind: "top", target: by("[data-slot=input-number-increment]") },
  { number: 8, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputNumberAnatomyExample() {
  return (
    <Example label="Anatomia do Input Number: 1. Label, 2. Obrigatório, 3. Icon Help, 6. Button Minus e 7. Button Plus, no fim do campo, apontados por cima; 4. Icon e 8. Text Help, apontados pela esquerda; 5. Value, apontado por baixo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <InputNumber
          label="Label"
          required
          info="Info"
          icon={CommandIcon}
          defaultValue={1250}
          helpText="Text Help"
          className="w-80 [&_[data-slot=input-number-input]]:field-sizing-content [&_[data-slot=input-number-input]]:w-auto"
        />
      </AnatomyCallouts>
    </Example>
  )
}
