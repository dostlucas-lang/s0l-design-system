import { Fragment } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { ERROR, Field, ForcedState } from "./input-select-content"

// Estados (board IB node 1345:3356, APP node 2846:3830): os seis estados do
// Input Select numa coluna, na ordem do board. Hover e Active ficam fixos no
// campo real (`ForcedState`): o Active é o contorno de foco com o Chevron
// Up, como no board, sem a lista aberta. O Error fica vazio, como no board
// APP, com a mensagem do board adaptada; o Disabled também.

const states = [
  <Field />,
  <ForcedState state="hover">
    <Field />
  </ForcedState>,
  <ForcedState state="active">
    <Field />
  </ForcedState>,
  <Field defaultValue={null} error={ERROR} />,
  <Field readOnly />,
  <Field defaultValue={null} disabled />,
]

export function InputSelectStatesExample() {
  return (
    <Example label="Os seis estados do Input Select Departamento, de cima para baixo: 1. Default, com Financeiro; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco e o Chevron para cima; 4. Error, vazio, com o contorno vermelho e a mensagem Selecione um departamento para continuar; 5. Read Only, com o valor apagado; 6. Disabled, vazio e apagado">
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
