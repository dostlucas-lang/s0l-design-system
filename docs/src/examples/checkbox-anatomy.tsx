import { Checkbox } from "@/components/ui/checkbox"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Checkbox (node
// 2099:12663). Como no board: o 5, o 1 e o 3 em cima (o conector do Nested,
// a caixa e a label), o 2 e o 4 embaixo (o ícone e a descrição). "Nest Item"
// virou Nested, o nome da prop. A descrição do board falava de boletos; aqui,
// mensagens e atualizações (conteúdo genérico aprovado).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 5, kind: "top", target: by("[data-slot=checkbox-nest] > span") },
  { number: 1, kind: "top", target: by("[data-slot=checkbox]") },
  { number: 3, kind: "top", target: by("[data-slot=checkbox-label]") },
  {
    number: 2,
    kind: "bottom",
    target: by("[data-slot=checkbox-indicator] svg:not(.hidden)"),
  },
  { number: 4, kind: "bottom", target: by("[data-slot=checkbox-description]") },
]

export function CheckboxAnatomyExample() {
  return (
    <Example label="Anatomia do Checkbox: 1. Control, a caixa marcada; 2. Icon, o check dentro dela; 3. Label, Receber notificações por e-mail; 4. Description, Receba alertas quando houver novas mensagens ou atualizações, abaixo da label; 5. Nested, o recuo com o conector à esquerda da caixa">
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pb-15">
        <div className="w-80">
          <Checkbox
            nested
            defaultChecked
            label="Receber notificações por e-mail"
            description="Receba alertas quando houver novas mensagens ou atualizações."
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
