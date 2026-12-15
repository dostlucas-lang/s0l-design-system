import { Copy01Icon } from "@hugeicons/core-free-icons"

import { DataItem, DataItemAction } from "@/components/ui/data-item"
import { HugeiconsIcon } from "@/components/ui/icon"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Data Block (node
// 1221:10734). Como no board: a Label, o Value e o Text Help ("Description"
// no board; o nome segue o componente) apontados pela esquerda, o ícone de
// ajuda pela direita e as Ações numa área à direita. Diagrama de 400px, com
// o Data Item de 320px a 40px da esquerda. Conteúdo genérico de anatomia.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: byText("[data-slot=data-item-label]") },
  { number: 2, kind: "start", target: byText("[data-slot=data-item-value]") },
  { number: 3, kind: "start", target: byText("[data-slot=data-item-help]") },
  {
    number: 4,
    kind: "end",
    target: by("[data-slot=data-item-label] button"),
  },
  {
    number: 5,
    kind: "area-end",
    target: by("[data-slot=data-item-actions]"),
  },
]

export function DataItemAnatomyExample() {
  return (
    <Example label="Anatomia do Data Item: 1. Label, em cima; 2. Value, o dado principal abaixo da label; 3. Text Help, o texto complementar abaixo do Value; 4. Ícone de ajuda, o ícone de informação depois da label; 5. Ações, o botão de copiar à direita do Value">
      <AnatomyCallouts callouts={callouts} className="w-[400px] py-1">
        <DataItem
          className="ml-10 w-80"
          label="Label"
          labelInfo="Texto de ajuda"
          value="Value"
          helpText="Text Help"
          actions={
            <DataItemAction aria-label="Copiar">
              <HugeiconsIcon icon={Copy01Icon} aria-hidden />
            </DataItemAction>
          }
        />
      </AnatomyCallouts>
    </Example>
  )
}
