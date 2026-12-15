import { Fragment } from "react"
import { UserIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import {
  DropdownCheckboxItem,
  DropdownGroup,
  DropdownSeparator,
} from "@/components/ui/dropdown"
import { InputSearch } from "@/components/ui/input-search"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

import { emailOf, people } from "./checkbox-content"
import { icon, SelectWithMenu } from "./dropdown-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Dropdown (node
// 427:28616). O Dropdown de seleção múltipla aberto embaixo do Input Select,
// com a busca no Header, duas seções e Cancelar / Aplicar no Footer, como
// no board, com as peças reais do componente. Diferenças:
// - sem o Section title (o 9 do board): o Dropdown não tem título de seção;
// - com o Icon (proposto), que o board não mostra: um ícone de pessoa em
//   todos os itens, para manter a seção consistente;
// - sem a rolagem do board: as duas seções cabem inteiras.
// Os números de "start" ficam numa coluna à esquerda e os de "end" numa
// coluna à direita, como no board.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=input-select-field]") },
  { number: 2, kind: "end", target: by("[data-slot=dropdown-content]") },
  { number: 3, kind: "area-start", target: by("[data-slot=dropdown-header]") },
  { number: 4, kind: "area-end", target: by("[data-slot=dropdown-group]") },
  {
    number: 5,
    kind: "start",
    target: (root) => root.querySelector("[data-slot=dropdown-checkbox-item]"),
  },
  {
    number: 6,
    kind: "start",
    target: (root) =>
      root.querySelectorAll("[data-slot=dropdown-item-icon]")[2] ?? null,
  },
  {
    number: 7,
    kind: "end",
    target: (root) => {
      const label = root.querySelectorAll("[data-slot=dropdown-item-label]")[2]
      return (label?.firstChild as Text | null) ?? null
    },
  },
  {
    number: 8,
    kind: "end",
    target: (root) => {
      const description = root.querySelectorAll(
        "[data-slot=dropdown-item-description]"
      )[2]
      return (description?.firstChild as Text | null) ?? null
    },
  },
  { number: 9, kind: "start", target: by("[data-slot=dropdown-separator]") },
  { number: 10, kind: "area-start", target: by("[data-slot=dropdown-footer]") },
]

const sections = [people.slice(0, 2), people.slice(2, 4)]

export function DropdownAnatomyExample() {
  return (
    <Example label="Anatomia do Dropdown aberto embaixo do Input Select Participantes, com Adriana Cunha e Bruno Oliveira: 1. Trigger, o campo; 2. Container, a caixa flutuante; 3. Header, com o campo de busca; 4. Section, o primeiro grupo de opções; 5. Dropdown item, a opção Adriana Cunha, marcada; 6. Icon, o ícone de pessoa de Carla Souza; 7. Label, o nome Carla Souza; 8. Description, o e-mail dela; 9. Section divider, a linha entre os dois grupos; 10. Footer, com os botões Cancelar e Aplicar">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pr-10 pl-11"
      >
        {/* isolate: o z-50 do Dropdown fica preso aqui dentro, e os
            pointers aparecem por cima dele. */}
        <SelectWithMenu
          className="isolate"
          label="Participantes"
          placeholder="Selecione"
          value="Adriana Cunha, Bruno Oliveira"
          width="w-80"
          header={<InputSearch placeholder="Buscar" />}
          footer={
            <>
              <Button variant="secondary" size="sm">
                Cancelar
              </Button>
              <Button size="sm">Aplicar</Button>
            </>
          }
        >
          {sections.map((section, index) => (
            <Fragment key={index}>
              {index > 0 && <DropdownSeparator />}
              <DropdownGroup>
                {section.map((name) => (
                  <DropdownCheckboxItem
                    key={name}
                    checked={index === 0}
                    icon={icon(UserIcon)}
                    description={emailOf(name)}
                  >
                    {name}
                  </DropdownCheckboxItem>
                ))}
              </DropdownGroup>
            </Fragment>
          ))}
        </SelectWithMenu>
      </AnatomyCallouts>
    </Example>
  )
}
