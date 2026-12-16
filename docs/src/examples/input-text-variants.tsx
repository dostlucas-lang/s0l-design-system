import { Fragment } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { Field, ForcedState, VALUE } from "./input-text-content"

// Estados (board node 354:24988): os seis estados do Input Text numa coluna,
// na ordem do board. Hover e Active ficam fixos no campo real (`ForcedState`:
// o hover e o :focus-within do componente). A mensagem do Error é a do board,
// com ponto no fim. O Disabled fica vazio, como no board.

const states = [
  <Field />,
  <ForcedState state="hover">
    <Field />
  </ForcedState>,
  <ForcedState state="focus-within">
    <Field />
  </ForcedState>,
  <Field error="E-mail já cadastrado." />,
  <Field readOnly />,
  <Field defaultValue="" disabled />,
]

export function InputTextStatesExample() {
  return (
    <Example
      label={`Os seis estados do Input Text E-mail, de cima para baixo: 1. Default, com ${VALUE}; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco; 4. Error, com o contorno vermelho e a mensagem E-mail já cadastrado; 5. Read Only, com o texto e a borda apagados; 6. Disabled, vazio e apagado`}
    >
      <div className="grid grid-cols-[14px_auto] items-start gap-x-5 gap-y-8">
        {states.map((state, i) => (
          <Fragment key={i}>
            <AnnotationNumber number={i + 1} />
            {state}
          </Fragment>
        ))}
      </div>
    </Example>
  )
}
