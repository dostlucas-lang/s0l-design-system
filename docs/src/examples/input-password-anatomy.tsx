import { LockPasswordIcon } from "@hugeicons/core-free-icons"

import { InputPassword } from "@/components/ui/input-password"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Anatomia do Input Password, no padrão da do Input Text: o componente real
// com 320px e conteúdo genérico. O `<input>` se ajusta ao valor
// (`field-sizing: content`), para o marcador 5 apontar o valor, e não o meio
// do campo: exceção da Anatomia, por classe.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-text-icon]") },
  { number: 5, kind: "bottom", target: by("[data-slot=input-text-input]") },
  { number: 6, kind: "top", target: by("[data-slot=input-clear]") },
  { number: 7, kind: "top", target: by("[data-slot=input-password-view]") },
  { number: 8, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputPasswordAnatomyExample() {
  return (
    <Example label="Anatomia do Input Password: 1. Label, 2. Obrigatório e 3. Icon Help, acima do campo, 6. Button Clear e 7. Button View, no fim do campo, apontados por cima; 4. Icon e 8. Text Help, apontados pela esquerda; 5. Value, apontado por baixo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <InputPassword
          label="Label"
          required
          info="Info"
          icon={LockPasswordIcon}
          defaultValue="Password"
          helpText="Text Help"
          className="w-80 [&_[data-slot=input-text-input]]:field-sizing-content [&_[data-slot=input-text-input]]:w-auto"
        />
      </AnatomyCallouts>
    </Example>
  )
}
