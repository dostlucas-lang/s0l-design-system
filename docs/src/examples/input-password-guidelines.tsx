import { InputPassword } from "@/components/ui/input-password"
import { InputText } from "@/components/ui/input-text"

import { Example, Scenario } from "../layout/doc"
import { LabelTip } from "../layout/schematic"
import {
  Field,
  LABEL,
  PLACEHOLDER,
  RULE,
  VALUE,
} from "./input-password-content"
import { InputWidthDo, InputWidthDont } from "./input-width"

// Exemplos das regras de uso do Input Password. Os de Largura e de Requisitos
// seguem os da página do Input Text; os outros foram criados para esta página.

// Largura ---------------------------------------------------------------------
// O mínimo de 140px é do componente. Com o Button Clear e o Button View, sobram
// 47px para o texto: a senha do exemplo mínimo tem 8 caracteres.

const wideField = (className: string) => <Field className={className} />

const narrowField = (className: string) => (
  <Field defaultValue="senha123" className={className} />
)

export function WidthDoExample() {
  return (
    <InputWidthDo
      min={140}
      label={`Duas anotações de largura do Input Password. Máx: 100%: o Input Password ${LABEL} ocupa toda a largura do contêiner pai, entre as margens marcadas. Mín: 140px: o Input Password ${LABEL} com oito caracteres ocultos`}
      wide={wideField}
      narrow={narrowField}
    />
  )
}

export function WidthDontExample() {
  return (
    <InputWidthDont
      min={140}
      label={`Dois erros de largura do Input Password. Mais de 100%: o Input Password ${LABEL}, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 140px: o Input Password ${LABEL} com 100px, sem espaço para os caracteres`}
      wide={wideField}
      narrow={narrowField}
    />
  )
}

// Label -----------------------------------------------------------------------

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Input Password com a label ${LABEL} acima do campo: um vazio, com o placeholder ${PLACEHOLDER}, e um preenchido, com os caracteres ocultos`}
    >
      <div className="flex flex-col gap-6">
        <Field defaultValue="" />
        <Field />
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois Input Password sem label: um vazio, com o placeholder ${PLACEHOLDER} no lugar dela, e um preenchido, sem nada que diga qual é o campo`}
    >
      <div className="flex flex-col gap-6">
        <InputPassword
          aria-label={LABEL}
          placeholder={PLACEHOLDER}
          className="w-70"
        />
        <InputPassword
          aria-label={LABEL}
          defaultValue={VALUE}
          className="w-70"
        />
      </div>
    </Example>
  )
}

// Mostrar e ocultar senha -------------------------------------------------------
// O Fazer é a animação de `input-password-view-demo.tsx`. O Input Password
// sempre tem o Button View: o Não fazer é montado com o Input Text real, do
// tipo password.

export function ViewDontExample() {
  return (
    <Example
      kind="dont"
      label={`Campo ${LABEL} com os caracteres ocultos e só o Button Clear, sem o Button View para mostrar a senha`}
    >
      <InputText
        type="password"
        label={LABEL}
        defaultValue={VALUE}
        className="w-70"
      />
    </Example>
  )
}

// Requisitos da senha -----------------------------------------------------------
// A regra ocupa três linhas no Tooltip: o cenário dele ganha mais espaço em
// cima (`pt-21`). A senha do erro tem 6 caracteres, menos que os 8 pedidos.

const NEW_PASSWORD = "Crie uma senha"
const SHORT_VALUE = "senha1"

export function RequirementsDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Password ${LABEL} vazio, com o placeholder ${NEW_PASSWORD} e o Text Help sempre visível: ${RULE}`}
    >
      <Field defaultValue="" placeholder={NEW_PASSWORD} helpText={RULE} />
    </Example>
  )
}

export function RequirementsDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros com os requisitos da senha. Requisitos no Icon Help: ${RULE} só no Tooltip do Input Password vazio. Requisitos só no erro: o Input Password preenchido, com o contorno vermelho e a mesma regra na mensagem de erro`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Requisitos no Icon Help">
          <LabelTip tip={RULE} className="pt-21">
            <Field defaultValue="" placeholder={NEW_PASSWORD} info={RULE} />
          </LabelTip>
        </Scenario>
        <Scenario title="Requisitos só no erro">
          <Field defaultValue={SHORT_VALUE} error={RULE} />
        </Scenario>
      </div>
    </Example>
  )
}

// Mensagem de erro ------------------------------------------------------------
// O Cuidado mostra o que evitar: a mensagem que aponta a senha como o campo
// errado confirma que o e-mail existe.

export function ErrorDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Password ${LABEL} com seis caracteres ocultos e a mensagem de erro A senha tem menos de 8 caracteres. Adicione mais caracteres para continuar`}
    >
      <Field
        defaultValue={SHORT_VALUE}
        error="A senha tem menos de 8 caracteres. Adicione mais caracteres para continuar."
      />
    </Example>
  )
}

export function ErrorCautionExample() {
  return (
    <Example
      kind="caution"
      label={`Login com o Input Text E-mail, sem erro, e o Input Password ${LABEL}, com a mensagem de erro Senha incorreta, que revela qual dos dois está errado`}
    >
      <div className="flex flex-col gap-6">
        <InputText
          type="email"
          label="E-mail"
          defaultValue="amanda.lima@email.com"
          className="w-70"
        />
        <Field error="Senha incorreta." />
      </div>
    </Example>
  )
}

export function ErrorDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Password ${LABEL} com seis caracteres ocultos e a mensagem de erro genérica Erro desconhecido`}
    >
      <Field defaultValue={SHORT_VALUE} error="Erro desconhecido." />
    </Example>
  )
}
