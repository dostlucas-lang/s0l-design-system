import { Fragment } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { Field, ForcedState } from "./input-number-content"

// Estados (board node 427:36985): os seis estados do Input Number numa
// coluna, na ordem do board. Hover e Active ficam fixos no campo real
// (`ForcedState`: o hover e o :focus-within do componente). O Error e o
// Disabled ficam vazios, como no board; a mensagem de erro é a do board.

const states = [
  <Field />,
  <ForcedState state="hover">
    <Field />
  </ForcedState>,
  <ForcedState state="focus-within">
    <Field />
  </ForcedState>,
  <Field defaultValue={undefined} error="Defina um valor." />,
  <Field readOnly />,
  <Field defaultValue={undefined} disabled />,
]

export function InputNumberStatesExample() {
  return (
    <Example label="Os seis estados do Input Number Quantidade, de cima para baixo: 1. Default, com o valor 3; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco; 4. Error, vazio, com o contorno vermelho e a mensagem Defina um valor; 5. Read Only, com o valor e os botões apagados; 6. Disabled, vazio e apagado">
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
