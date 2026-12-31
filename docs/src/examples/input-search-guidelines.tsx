import { Search01Icon } from "@hugeicons/core-free-icons"

import { InputSearch } from "@/components/ui/input-search"
import { InputText } from "@/components/ui/input-text"

import { Example, Scenario } from "../layout/doc"
import { Empty } from "./empty-state-content"
import { SEARCH, USER } from "./input-search-content"
import { InputWidthDo, InputWidthDont } from "./input-width"

// Exemplos das regras de uso do Input Search. "Label e placeholder" e "Busca
// sem resultado" vieram da página do Input Text, com os exemplos do board da
// BMP (Documentações DS IB (Rascunho), node 354:24961) adaptados ao DS.

// Largura ---------------------------------------------------------------------
// O mínimo de 140px é do componente. Com o ícone e o Button Clear, sobram 47px
// para o texto: o valor do exemplo mínimo é curto.

const searchField = (className: string) => (
  <InputSearch
    placeholder={SEARCH}
    defaultValue={USER.value}
    className={className}
  />
)

const narrowField = (className: string) => (
  <InputSearch placeholder={SEARCH} defaultValue="Lima" className={className} />
)

export function WidthDoExample() {
  return (
    <InputWidthDo
      min={140}
      label={`Duas anotações de largura do Input Search. Máx: 100%: o Input Search com ${USER.value} ocupa toda a largura do contêiner pai, entre as margens marcadas. Mín: 140px: o Input Search com Lima`}
      wide={searchField}
      narrow={narrowField}
    />
  )
}

export function WidthDontExample() {
  return (
    <InputWidthDont
      min={140}
      label={`Dois erros de largura do Input Search. Mais de 100%: o Input Search com ${USER.value}, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 140px: o Input Search com Lima, cortado, com 100px`}
      wide={searchField}
      narrow={narrowField}
    />
  )
}

// Transbordo ------------------------------------------------------------------
// O placeholder e o Value truncam no componente.

const LONG_VALUE = "Amanda Lima Carvalho de Souza Albuquerque"
const LONG_PLACEHOLDER =
  "Digite o nome, o e-mail ou o telefone da pessoa que você quer encontrar"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Input Search: um vazio, com o placeholder curto ${SEARCH} inteiro, e um com ${LONG_VALUE} truncado com reticências`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputSearch placeholder={SEARCH} />
        <InputSearch placeholder={SEARCH} defaultValue={LONG_VALUE} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Search vazio com uma instrução longa no placeholder, cortada com reticências: ${LONG_PLACEHOLDER}`}
    >
      <InputSearch placeholder={LONG_PLACEHOLDER} className="w-70" />
    </Example>
  )
}

// Label e placeholder -----------------------------------------------------------
// Board node 354:25105 (camada "Input Search"). O Input Search do DS não tem
// label nem erro. No Não fazer, a label externa é montada à mão com o Input
// Text real (o tipo search e o ícone de busca), que o Input Search não
// deixa; o "Sem placeholder" passa um placeholder vazio, com o nome no
// `aria-label`. O placeholder genérico, um Não fazer no board, virou Cuidado
// (decisão da pessoa): é o placeholder padrão do Input Search, "Buscar".

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Input Search sem label: um vazio, com o placeholder ${SEARCH}, e um com ${USER.value}`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputSearch placeholder={SEARCH} />
        <InputSearch placeholder={SEARCH} defaultValue={USER.value} />
      </div>
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Input Search vazio com o placeholder genérico Buscar"
    >
      <InputSearch className="w-70" />
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros no Input Search. Label externa: a label ${SEARCH} acima do campo de busca com ${USER.value}. Sem placeholder: o campo de busca vazio, só com o ícone`}
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Label externa">
          <InputText
            type="search"
            icon={Search01Icon}
            label={SEARCH}
            defaultValue={USER.value}
            className="[&_input::-webkit-search-cancel-button]:appearance-none"
          />
        </Scenario>
        <Scenario title="Sem placeholder">
          <InputSearch placeholder="" aria-label={SEARCH} />
        </Scenario>
      </div>
    </Example>
  )
}

// Busca sem resultado ----------------------------------------------------------
// Board node 354:25231. O Empty State real, com o ícone de busca, 24px
// abaixo do Input Search (no board, 24px). O Não fazer, que o Input Search
// impede (ele não tem erro), é montado à mão com o Input Text real: o tipo
// search, o ícone de busca e a prop `error`.

export function NoResultsDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Search com ${USER.value} e, abaixo, o Empty State Nenhum resultado encontrado, com o texto Revise os termos de busca e tente novamente`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputSearch placeholder={SEARCH} defaultValue={USER.value} />
        <Empty
          icon={Search01Icon}
          title="Nenhum resultado encontrado"
          description="Revise os termos de busca e tente novamente."
        />
      </div>
    </Example>
  )
}

export function NoResultsDontExample() {
  return (
    <Example
      kind="dont"
      label={`Campo de busca com ${USER.value}, com o contorno vermelho e a mensagem de erro Nenhum resultado encontrado`}
    >
      <InputText
        type="search"
        icon={Search01Icon}
        aria-label={SEARCH}
        placeholder={SEARCH}
        defaultValue={USER.value}
        error="Nenhum resultado encontrado."
        className="w-70 [&_input::-webkit-search-cancel-button]:appearance-none"
      />
    </Example>
  )
}
