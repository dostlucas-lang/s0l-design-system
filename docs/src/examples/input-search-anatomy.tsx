import { Mic01Icon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { InputSearch } from "@/components/ui/input-search"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { CommandKeys } from "./kbd-content"

// Anatomia do Input Search, no padrão da do Input Text: o componente real com
// 320px e conteúdo genérico. O `<input>` se ajusta ao valor (`field-sizing:
// content`), para o marcador 2 apontar o valor, e não o meio do campo:
// exceção da Anatomia, por classe.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=input-text-icon]") },
  { number: 2, kind: "bottom", target: by("[data-slot=input-text-input]") },
  { number: 3, kind: "top", target: by("[data-slot=input-text-kbd]") },
  { number: 4, kind: "top", target: by("[data-slot=input-clear]") },
  { number: 5, kind: "top", target: by("[data-slot=input-action]") },
  { number: 6, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputSearchAnatomyExample() {
  return (
    <Example label="Anatomia do Input Search: 1. Icon e 6. Text Help, apontados pela esquerda; 2. Value, apontado por baixo; 3. Kbd, com o atalho Command e K, 4. Button Clear e 5. Action Inset, com o ícone de microfone, no fim do campo, apontados por cima">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <InputSearch
          defaultValue="Value"
          helpText="Text Help"
          kbd={<CommandKeys>K</CommandKeys>}
          action={
            <InputAction aria-label="Buscar por voz">
              <HugeiconsIcon icon={Mic01Icon} />
            </InputAction>
          }
          className="w-80 [&_[data-slot=input-text-input]]:field-sizing-content [&_[data-slot=input-text-input]]:w-auto"
        />
      </AnatomyCallouts>
    </Example>
  )
}
