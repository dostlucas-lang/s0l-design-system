import { Fragment, useEffect, useRef, type ReactNode } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { Field, VALUE } from "./input-password-content"
import { ForcedState } from "./input-text-content"

// Estados e Visibilidade do Input Password. Os estados são os do Input Text,
// na mesma ordem; Hover e Active ficam fixos no campo real.

function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <div className="grid grid-cols-[14px_auto] items-start gap-x-5 gap-y-8">
      {items.map((item, i) => (
        <Fragment key={i}>
          <AnnotationNumber number={i + 1} />
          {item}
        </Fragment>
      ))}
    </div>
  )
}

const states = [
  <Field />,
  <ForcedState state="hover">
    <Field />
  </ForcedState>,
  <ForcedState state="focus-within">
    <Field />
  </ForcedState>,
  <Field defaultValue="senha1" error="A senha tem menos de 8 caracteres." />,
  <Field readOnly />,
  <Field defaultValue="" placeholder="" disabled />,
]

export function InputPasswordStatesExample() {
  return (
    <Example label="Os seis estados do Input Password Senha, com os caracteres ocultos, de cima para baixo: 1. Default; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco; 4. Error, com o contorno vermelho e a mensagem A senha tem menos de 8 caracteres; 5. Read Only, com o texto e a borda apagados; 6. Disabled, vazio e apagado">
      <Numbered items={states} />
    </Example>
  )
}

/**
 * O Input Password com a senha à mostra. O componente guarda a visibilidade
 * por dentro: o próprio Button View recebe um clique, uma vez só.
 */
function VisibleField() {
  const ref = useRef<HTMLDivElement>(null)
  const clicked = useRef(false)
  useEffect(() => {
    if (clicked.current) return
    clicked.current = true
    ref.current
      ?.querySelector<HTMLElement>("[data-slot=input-password-view]")
      ?.click()
  }, [])
  return (
    <div ref={ref} className="contents">
      <Field />
    </div>
  )
}

export function InputPasswordVisibilityExample() {
  return (
    <Example
      label={`Dois Input Password Senha: 1. Oculta, com pontos no lugar dos caracteres e o ícone de olho; 2. Visível, com ${VALUE} e o ícone de olho riscado`}
    >
      <Numbered items={[<Field />, <VisibleField />]} />
    </Example>
  )
}
