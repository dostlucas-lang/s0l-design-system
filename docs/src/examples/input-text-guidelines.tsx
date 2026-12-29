import {
  Copy01Icon,
  Image01Icon,
  LockPasswordIcon,
  Mail01Icon,
  Mic01Icon,
  PencilEdit01Icon,
  Search01Icon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { InputPassword } from "@/components/ui/input-password"
import { InputSearch } from "@/components/ui/input-search"
import { InputText } from "@/components/ui/input-text"
import { PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

import { Example, Scenario } from "../layout/doc"
import { ContainerFrame, LabelTip, WidthMeasurement } from "../layout/schematic"
import { Empty } from "./empty-state-content"
import {
  ERROR,
  Field,
  LABEL,
  NAME,
  PASSWORD,
  SEARCH,
  USER,
  VALUE,
} from "./input-text-content"

// Exemplos das regras de uso do Input Text. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Text (node 354:24961), board da BMP adaptado ao
// DS, com conteúdo genérico (aprovado; veja `input-text-content.tsx`).

/** O Input Password "Senha", preenchido, com 280px. */
function Password(props: {
  helpText?: string
  info?: string
  icon?: typeof LockPasswordIcon
}) {
  return (
    <InputPassword
      label={PASSWORD.label}
      defaultValue={PASSWORD.value}
      className="w-70"
      {...props}
    />
  )
}

// Largura ---------------------------------------------------------------------
// Board node 354:25028. O mínimo de 60px (1,5x a altura do campo de 40px, o
// Small do board) é do componente (`min-w-15`). O board também cota o Large
// (84px); o DS tem um tamanho só. O campo de 60px não mostra o Button Clear,
// como no board: com ele, o valor não caberia. O Não fazer tira o mínimo por
// classe (`min-w-0`), com 48px, como no board. O contêiner pai tem 360px, com
// 20px de margem de cada lado (no board, 368px e 24px), e as margens ficam
// por cima do campo, como no Input Number.

function PageField({ className }: { className: string }) {
  return (
    <InputText
      label="Página"
      defaultValue="1"
      inputMode="numeric"
      clearable={false}
      className={className}
    />
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label={`Duas anotações de largura do Input Text. Máx: 100%: o Input Text ${NAME.label} ocupa toda a largura do contêiner pai, entre as margens marcadas. Mín: 60px: o Input Text Página com 1`}
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máx: 100%" className="w-80" />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <InputText
              label={NAME.label}
              defaultValue={NAME.value}
              className="relative w-full"
            />
          </ContainerFrame>
        </div>
        <div className="flex w-15 flex-col gap-4">
          <WidthMeasurement label="Mín: 60px" />
          <PageField className="w-15" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros de largura do Input Text. Mais de 100%: o Input Text ${NAME.label}, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 60px: o Input Text Página com 48px`}
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          {/* A cota acompanha o campo: começa na margem esquerda e vai até
              onde ele passa do contêiner. */}
          <div className="w-90 pl-5">
            <WidthMeasurement label="> 100%" className="w-89" />
          </div>
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <InputText
              label={NAME.label}
              defaultValue={NAME.value}
              className="relative w-89 shrink-0"
            />
          </ContainerFrame>
        </div>
        <div className="flex w-12 flex-col gap-4">
          <WidthMeasurement label="< 60px" />
          <PageField className="w-12 min-w-0" />
        </div>
      </div>
    </Example>
  )
}

// Transbordo ------------------------------------------------------------------
// Board node 354:25067. O Value trunca e o Text Help quebra linha no
// componente; no Fazer, o e-mail é mais longo que o do board, para mostrar a
// truncagem. Os erros do Não fazer, que o componente não comete sozinho, são
// montados por classes no Input Text real (a label truncada, o Text Help
// truncado); a label em duas linhas é o que o componente faz com uma label
// longa. O "não use quebra de linha no placeholder ou Value" fica só no
// texto: o `<input>` nunca quebra linha. Um título roxo em cada cenário (no
// board, os três campos sem título).

const LONG_VALUE = "amanda.lima.carvalho.souza@email.com"
const LONG_LABEL = "Insira seu endereço de correio eletrônico pessoal"
const PASSWORD_HELP =
  "A senha deve conter no mínimo 8 caracteres, com letras e números."

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Text ${LABEL} com o valor ${LONG_VALUE} truncado com reticências numa linha, e Input Password ${PASSWORD.label} com o Text Help ${PASSWORD_HELP} em duas linhas`}
    >
      <div className="flex w-70 flex-col gap-6">
        <Field defaultValue={LONG_VALUE} />
        <Password helpText={PASSWORD_HELP} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Três erros de transbordo. Label em duas linhas: ${LONG_LABEL}. Label truncada: a mesma label cortada com reticências numa linha só. Text Help truncado: ${PASSWORD_HELP}, cortado com reticências numa linha só`}
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Label em duas linhas">
          <Field label={LONG_LABEL} />
        </Scenario>
        <Scenario title="Label truncada">
          <Field
            label={LONG_LABEL}
            className="[&_[data-slot=label]_label]:min-w-0 [&_[data-slot=label]_label]:truncate"
          />
        </Scenario>
        <Scenario title="Text Help truncado">
          <InputPassword
            label={PASSWORD.label}
            defaultValue={PASSWORD.value}
            helpText={PASSWORD_HELP}
            className="w-70 [&_[data-slot=input-help]]:truncate"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Label -----------------------------------------------------------------------
// Board node 354:25085. No Fazer, o campo vazio e o preenchido, como no
// board. No Cuidado, a navegação de páginas do board: as setas da Pagination
// do DS (Button Ghost de 40px) em volta de um Input Text de 68px sem label,
// com o texto "de 20 páginas", 12px entre as peças, como no board.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Input Text com a label ${USER.label} acima do campo: um vazio, com o placeholder Digite seu usuário, e um com ${USER.value}`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputText label={USER.label} placeholder="Digite seu usuário" />
        <InputText label={USER.label} defaultValue={USER.value} />
      </div>
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Navegação de páginas: seta para a página anterior, Input Text sem label com o valor 1, o texto de 20 páginas e seta para a próxima página"
    >
      <div className="flex w-max items-center gap-3">
        <PaginationPrevious disabled />
        <InputText
          aria-label="Página"
          defaultValue="1"
          inputMode="numeric"
          clearable={false}
          className="w-17"
        />
        <span aria-hidden className="text-body-medium text-text-primary">
          de 20 páginas
        </span>
        <PaginationNext />
      </div>
    </Example>
  )
}

// Label em buscas ---------------------------------------------------------------
// Board node 354:25105 (camada "Input Search"). O Input Search do DS não tem
// label nem erro. No Não fazer, a label externa é montada à mão com o Input
// Text real (o tipo search e o ícone de busca), que o Input Search não
// deixa; o "Sem placeholder" passa um placeholder vazio, com o nome no
// `aria-label`. O placeholder genérico, um Não fazer no board, virou Cuidado
// (decisão da pessoa): é o placeholder padrão do Input Search, "Buscar".

export function SearchLabelDoExample() {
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

export function SearchLabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Input Search vazio com o placeholder genérico Buscar"
    >
      <InputSearch className="w-70" />
    </Example>
  )
}

export function SearchLabelDontExample() {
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

// Mensagem de erro ------------------------------------------------------------
// Board node 354:25121. As mensagens são as do board, com ponto no fim.

export function ErrorDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Text ${LABEL} com ${VALUE}, com erro: ${ERROR}`}
    >
      <Field error={ERROR} />
    </Example>
  )
}

export function ErrorDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Text ${LABEL} com ${VALUE}, com a mensagem de erro genérica E-mail inválido`}
    >
      <Field error="E-mail inválido." />
    </Example>
  )
}

// Erro em buscas ----------------------------------------------------------------
// Board node 354:25231. O Empty State real, com o ícone de busca, 24px
// abaixo do Input Search (no board, 24px). O Não fazer, que o Input Search
// impede (ele não tem erro), é montado à mão com o Input Text real: o tipo
// search, o ícone de busca e a prop `error`.

export function SearchErrorDoExample() {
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

export function SearchErrorDontExample() {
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

// Uso de ícone ----------------------------------------------------------------
// Board node 354:25136. Os três campos do board: Usuário, E-mail e Senha.

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label={`Formulário com três campos, todos com ícone: ${USER.label}, com o ícone de pessoa; ${LABEL}, com o ícone de envelope; ${PASSWORD.label}, com o ícone de cadeado`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputText
          label={USER.label}
          defaultValue={USER.value}
          icon={UserIcon}
        />
        <Field icon={Mail01Icon} />
        <Password icon={LockPasswordIcon} />
      </div>
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label={`Formulário com três campos, só um com ícone: ${USER.label}, sem ícone; ${LABEL}, com o ícone de envelope; ${PASSWORD.label}, sem ícone`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputText label={USER.label} defaultValue={USER.value} />
        <Field icon={Mail01Icon} />
        <Password />
      </div>
    </Example>
  )
}

// Action Inset ----------------------------------------------------------------
// Board node 354:25155 ("Ação interna"). Os campos com 320px, como no board.
// As ações são `InputAction`s no slot `action`, com os ícones do board:
// copiar e mostrar a senha (o Input Password); no Não fazer, editar, e
// microfone, imagem e confirmar.

export function ActionDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Text ${LABEL} com ${VALUE}, com o Button Clear e a ação Copiar, e Input Password ${PASSWORD.label} com o Button Clear e a ação Mostrar senha`}
    >
      <div className="flex w-80 flex-col gap-6">
        <Field
          className="w-80"
          action={
            <InputAction aria-label="Copiar e-mail">
              <HugeiconsIcon icon={Copy01Icon} />
            </InputAction>
          }
        />
        <InputPassword
          label={PASSWORD.label}
          defaultValue={PASSWORD.value}
          className="w-80"
        />
      </div>
    </Example>
  )
}

export function ActionDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Text ${LABEL} com ${VALUE}, com o Button Clear e a ação Editar, e Input Text ${USER.label} com ${USER.value}, com o Button Clear e três ações: Gravar áudio, Inserir imagem e Confirmar`}
    >
      <div className="flex w-80 flex-col gap-6">
        <Field
          className="w-80"
          action={
            <InputAction aria-label="Editar">
              <HugeiconsIcon icon={PencilEdit01Icon} />
            </InputAction>
          }
        />
        <InputText
          label={USER.label}
          defaultValue={USER.value}
          className="w-80"
          action={
            <>
              <InputAction aria-label="Gravar áudio">
                <HugeiconsIcon icon={Mic01Icon} />
              </InputAction>
              <InputAction aria-label="Inserir imagem">
                <HugeiconsIcon icon={Image01Icon} />
              </InputAction>
              <InputAction aria-label="Confirmar">
                <HugeiconsIcon icon={Tick02Icon} />
              </InputAction>
            </>
          }
        />
      </div>
    </Example>
  )
}

// Icon Help ou Text Help? ---------------------------------------------------
// Board node 354:25194 ("Icon Info ou Text Help?"). O Tooltip aberto é uma
// cópia parada (`LabelTip`, em `layout/schematic.tsx`). O board tem um Não fazer só (a
// regra da senha só no Icon Help); como no Input Area, um segundo cenário
// mostra a outra regra: a mesma mensagem no Icon Help e no Text Help.
// A regra da senha ocupa três linhas no Tooltip: o cenário dela ganha mais
// espaço em cima (`pt-21`, contra os `pt-16` de duas linhas).

const TIP = "Você pode inserir mais de um e-mail, separados por vírgula."
const PASSWORD_RULE =
  "A senha deve ter pelo menos 8 caracteres, incluindo uma letra maiúscula e um número."

export function HelpDoExample() {
  return (
    <Example
      kind="do"
      label={`Icon Help: o Input Text ${LABEL} com o Tooltip aberto, ${TIP} Text Help: o Input Password ${PASSWORD.label} com ${PASSWORD_RULE}, sempre visível abaixo do campo`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Icon Help">
          <LabelTip tip={TIP}>
            <Field info={TIP} />
          </LabelTip>
        </Scenario>
        <Scenario title="Text Help">
          <Password helpText={PASSWORD_RULE} />
        </Scenario>
      </div>
    </Example>
  )
}

export function HelpDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros com o Icon Help. Informação essencial no Icon Help: ${PASSWORD_RULE} só no Tooltip do Input Password ${PASSWORD.label}. Mensagem repetida: ${TIP} no Tooltip e no Text Help do Input Text ${LABEL}`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Informação essencial no Icon Help">
          <LabelTip tip={PASSWORD_RULE} className="pt-21">
            <Password info={PASSWORD_RULE} />
          </LabelTip>
        </Scenario>
        <Scenario title="Mensagem repetida">
          <LabelTip tip={TIP}>
            <Field info={TIP} helpText={TIP} />
          </LabelTip>
        </Scenario>
      </div>
    </Example>
  )
}
