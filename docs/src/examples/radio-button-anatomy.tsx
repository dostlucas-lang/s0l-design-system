import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { adminDescription, LoneRadio } from "./radio-button-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Radio Button (node
// 427:42836): o 1 e o 2 em cima (o círculo e a label) e o 3 embaixo (a
// descrição). No board APP, a descrição é o 4 no exemplo e o 3 no texto.

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-slot=radio-button]") },
  {
    number: 2,
    kind: "top",
    target: bySelector("[data-slot=radio-button-label]"),
  },
  {
    number: 3,
    kind: "bottom",
    target: bySelector("[data-slot=radio-button-description]"),
  },
]

export function RadioButtonAnatomyExample() {
  return (
    <Example
      label={`Anatomia do Radio Button: 1. Control, o círculo marcado; 2. Label, Administrador, à direita do círculo; 3. Description, ${adminDescription} abaixo da label`}
    >
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pb-15">
        <div className="w-70">
          <LoneRadio
            checked
            label="Administrador"
            description={adminDescription}
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
