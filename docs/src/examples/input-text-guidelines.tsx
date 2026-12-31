import {
  Image01Icon,
  Mail01Icon,
  Mic01Icon,
  PencilEdit01Icon,
  SmartPhone01Icon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { InputText, type InputTextProps } from "@/components/ui/input-text"
import { PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { cn } from "@/lib/utils"

import { Example, Scenario } from "../layout/doc"
import { LabelTip } from "../layout/schematic"
import {
  ERROR,
  Field,
  LABEL,
  NAME,
  PHONE,
  USER,
  USERNAME,
  VALUE,
} from "./input-text-content"
import { InputWidthDo, InputWidthDont } from "./input-width"

// Exemplos das regras de uso do Input Text. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Text (node 354:24961), board da BMP adaptado ao
// DS, com conteúdo genérico (aprovado; veja `input-text-content.tsx`).

/** O Input Text "Usuário", com um nome de usuário e 280px. */
function Username({ className, ...props }: InputTextProps) {
  return (
    <InputText
      label={USER.label}
      defaultValue={USERNAME}
      className={cn("w-70", className)}
      {...props}
    />
  )
}

// Largura ---------------------------------------------------------------------
// As peças e as medidas ficam em `input-width.tsx`, comuns ao Input Search e
// ao Input Password. O campo de 60px não mostra o Button Clear, como no
// board: com ele, o valor não caberia.

const nameField = (className: string) => (
  <InputText
    label={NAME.label}
    defaultValue={NAME.value}
    className={className}
  />
)

const pageField = (className: string) => (
  <InputText
    label="Página"
    defaultValue="1"
    inputMode="numeric"
    clearable={false}
    className={className}
  />
)

export function WidthDoExample() {
  return (
    <InputWidthDo
      min={60}
      label={`Duas anotações de largura do Input Text. Máx: 100%: o Input Text ${NAME.label} ocupa toda a largura do contêiner pai, entre as margens marcadas. Mín: 60px: o Input Text Página com 1`}
      wide={nameField}
      narrow={pageField}
    />
  )
}

export function WidthDontExample() {
  return (
    <InputWidthDont
      min={60}
      label={`Dois erros de largura do Input Text. Mais de 100%: o Input Text ${NAME.label}, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 60px: o Input Text Página com 48px`}
      wide={nameField}
      narrow={pageField}
    />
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
// board, os três campos sem título). O campo de senha do board virou Usuário:
// a senha tem página própria (Input Password).

const LONG_VALUE = "amanda.lima.carvalho.souza@email.com"
const LONG_LABEL = "Insira seu endereço de correio eletrônico pessoal"
const USERNAME_HELP =
  "O usuário deve conter no mínimo 8 caracteres, com letras e números."

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Text ${LABEL} com o valor ${LONG_VALUE} truncado com reticências numa linha, e Input Text ${USER.label} com o Text Help ${USERNAME_HELP} em duas linhas`}
    >
      <div className="flex w-70 flex-col gap-6">
        <Field defaultValue={LONG_VALUE} />
        <Username helpText={USERNAME_HELP} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Três erros de transbordo. Label em duas linhas: ${LONG_LABEL}. Label truncada: a mesma label cortada com reticências numa linha só. Text Help truncado: ${USERNAME_HELP}, cortado com reticências numa linha só`}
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
          <Username
            helpText={USERNAME_HELP}
            className="[&_[data-slot=input-help]]:truncate"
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

// Uso de ícone ----------------------------------------------------------------
// Board node 354:25136. O campo Senha do board virou Telefone: a senha tem
// página própria (Input Password).

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label={`Formulário com três campos, todos com ícone: ${USER.label}, com o ícone de pessoa; ${LABEL}, com o ícone de envelope; ${PHONE.label}, com o ícone de celular`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputText
          label={USER.label}
          defaultValue={USER.value}
          icon={UserIcon}
        />
        <Field icon={Mail01Icon} />
        <InputText
          label={PHONE.label}
          defaultValue={PHONE.value}
          icon={SmartPhone01Icon}
        />
      </div>
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label={`Formulário com três campos, só um com ícone: ${USER.label}, sem ícone; ${LABEL}, com o ícone de envelope; ${PHONE.label}, sem ícone`}
    >
      <div className="flex w-70 flex-col gap-6">
        <InputText label={USER.label} defaultValue={USER.value} />
        <Field icon={Mail01Icon} />
        <InputText label={PHONE.label} defaultValue={PHONE.value} />
      </div>
    </Example>
  )
}

// Action Inset ----------------------------------------------------------------
// Board node 354:25155 ("Ação interna"). Os campos com 320px, como no board.
// As ações são `InputAction`s no slot `action`, com os ícones do board:
// copiar; no Não fazer, editar, e microfone, imagem e confirmar. O campo
// Senha do Fazer (mostrar a senha) foi para a página do Input Password. O
// Fazer é a animação de `input-text-copy-demo.tsx`.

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
// cópia parada (`LabelTip`, em `layout/schematic.tsx`). O board tem um Não
// fazer só (a regra do campo só no Icon Help; a da senha virou a do usuário);
// como no Input Area, um segundo cenário mostra a outra regra: a mesma
// mensagem no Icon Help e no Text Help.
// A regra do usuário ocupa três linhas no Tooltip: o cenário dela ganha mais
// espaço em cima (`pt-21`, contra os `pt-16` de duas linhas).

const TIP = "Você pode inserir mais de um e-mail, separados por vírgula."
const USERNAME_RULE =
  "O usuário deve ter pelo menos 8 caracteres, sem espaços, incluindo uma letra e um número."

export function HelpDoExample() {
  return (
    <Example
      kind="do"
      label={`Icon Help: o Input Text ${LABEL} com o Tooltip aberto, ${TIP} Text Help: o Input Text ${USER.label} com ${USERNAME_RULE}, sempre visível abaixo do campo`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Icon Help">
          <LabelTip tip={TIP}>
            <Field info={TIP} />
          </LabelTip>
        </Scenario>
        <Scenario title="Text Help">
          <Username helpText={USERNAME_RULE} />
        </Scenario>
      </div>
    </Example>
  )
}

export function HelpDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros com o Icon Help. Informação essencial no Icon Help: ${USERNAME_RULE} só no Tooltip do Input Text ${USER.label}. Mensagem repetida: ${TIP} no Tooltip e no Text Help do Input Text ${LABEL}`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Informação essencial no Icon Help">
          <LabelTip tip={USERNAME_RULE} className="pt-21">
            <Username info={USERNAME_RULE} />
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
