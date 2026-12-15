import { Fragment, type ReactNode } from "react"

import {
  DropdownCheckboxItem,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
} from "@/components/ui/dropdown"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { StaticDropdown } from "../layout/static-dropdown"

import { ActionsBody, PhoneScreen, StaticSheet } from "./bottom-sheet-static"
import { people } from "./checkbox-content"
import {
  actions,
  ActionItems,
  icon,
  MoreWithMenu,
  sortOptions,
} from "./dropdown-content"

// Estados ----------------------------------------------------------------------
// Figma: Estados do Dropdown (node 427:28541). Um Dropdown com um item em
// cada estado, com o número na altura do item, como no board. Os estados são
// os do componente (Hover e Pressed copiados das regras de hover e :active,
// Focus do contorno de foco por teclado, Disabled pela prop). O Empty state
// do board (o 6, com a busca sem resultados) não entra: o Dropdown não tem
// esse estado.

const stateOptions = [...sortOptions, "Tipo", "Proprietário"]

export function DropdownStatesExample() {
  useForcedStates()
  const forced = [
    {},
    { "data-force-hover": "" },
    { "data-force-active": "" },
    { "data-force-focus": "" },
    { disabled: true },
  ]
  return (
    <Example label="Um Dropdown com um item em cada estado: 1. Default, Nome; 2. Hover, Data de criação, com o fundo cinza claro; 3. Pressed, Tamanho, com o fundo cinza mais escuro; 4. Focus, Tipo, com o contorno de foco azul; 5. Disabled, Proprietário, com o texto apagado">
      <div className="flex items-start gap-6">
        {/* Os números na altura de cada item: 8px de padding e 8px entre
            itens de 40px. */}
        <div className="flex flex-col gap-2 py-2">
          {stateOptions.map((option, index) => (
            <span key={option} className="flex h-10 items-center">
              <AnnotationNumber number={index + 1} />
            </span>
          ))}
        </div>
        <StaticDropdown label="Ordenar por">
          {stateOptions.map((option, index) => (
            <DropdownItem key={option} {...forced[index]}>
              {option}
            </DropdownItem>
          ))}
        </StaticDropdown>
      </div>
    </Example>
  )
}

// Tipos ------------------------------------------------------------------------
// Figma: Tipos do Dropdown (node 427:28652). Os três tipos, 268px cada, com
// os números à esquerda: Ações (itens de ação), Seleção única (o
// `DropdownRadioGroup`, com o círculo de seleção no fim do item marcado) e
// Seleção múltipla (o Checkbox do `DropdownCheckboxItem` no começo).

const typePeople = people.slice(0, 3)

function NumberedList({ items }: { items: ReactNode[] }) {
  return (
    <div className="inline-grid grid-cols-[auto_auto] items-start gap-x-6 gap-y-10">
      {items.map((item, index) => (
        <Fragment key={index}>
          <AnnotationNumber number={index + 1} />
          {item}
        </Fragment>
      ))}
    </div>
  )
}

export function DropdownTypesExample() {
  return (
    <Example label="Os três tipos de Dropdown: 1. Ações, com Ver detalhes, Baixar PDF e Compartilhar; 2. Seleção única, com Adriana Cunha marcada pelo círculo de seleção no fim do item, Bruno Oliveira e Carla Souza; 3. Seleção múltipla, com Checkboxes no começo dos itens, Adriana Cunha e Bruno Oliveira marcados e Carla Souza desmarcada">
      <NumberedList
        items={[
          <StaticDropdown key="actions" label="Ações">
            <ActionItems
              items={[actions.details, actions.download, actions.share]}
            />
          </StaticDropdown>,
          <StaticDropdown key="single" label="Responsável">
            <DropdownRadioGroup value={typePeople[0]}>
              {typePeople.map((name) => (
                <DropdownRadioItem key={name} value={name}>
                  {name}
                </DropdownRadioItem>
              ))}
            </DropdownRadioGroup>
          </StaticDropdown>,
          <StaticDropdown key="multiple" label="Participantes">
            {typePeople.map((name, index) => (
              <DropdownCheckboxItem key={name} checked={index < 2}>
                {name}
              </DropdownCheckboxItem>
            ))}
          </StaticDropdown>,
        ]}
      />
    </Example>
  )
}

// Mobile -----------------------------------------------------------------------
// Tópico novo, da prop `mobile` (não está no board; texto proposto). As
// mesmas ações nos dois: no desktop, o menu flutuante embaixo do Button de
// reticências; no mobile, o Bottom Sheet preso à base de uma tela de
// celular, com o overlay (as peças de bottom-sheet-static.tsx).

const mobileActions = [actions.share, actions.download, actions.details]

export function DropdownMobileExample() {
  return (
    <Example label="Dropdown no desktop e no mobile: 1. Desktop, o Button de reticências com o menu flutuante logo abaixo, com Compartilhar, Baixar PDF e Copiar link; 2. Mobile, uma tela de celular com o fundo escurecido e o Bottom Sheet preso à base, com as mesmas ações">
      <NumberedList
        items={[
          <MoreWithMenu key="desktop">
            {mobileActions.slice(0, 2).map((action) => (
              <DropdownItem key={action.label} icon={icon(action.icon)}>
                {action.label}
              </DropdownItem>
            ))}
            <DropdownItem icon={icon(actions.duplicate.icon)}>
              Copiar link
            </DropdownItem>
          </MoreWithMenu>,
          <PhoneScreen key="mobile" className="h-75">
            <StaticSheet>
              <ActionsBody />
            </StaticSheet>
          </PhoneScreen>,
        ]}
      />
    </Example>
  )
}
