import { Fragment } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { Field, ForcedState, REMAINING, VALUE } from "./input-area-content"

// Estados (board node 406:10167): os seis estados do Input Area numa
// coluna, na ordem do board. Hover e Active ficam fixos no campo real
// (`ForcedState`: o hover e o :focus-within do componente).

const states = [
  <Field defaultValue={VALUE} helpText={REMAINING} />,
  <ForcedState state="hover">
    <Field defaultValue={VALUE} helpText={REMAINING} />
  </ForcedState>,
  <ForcedState state="focus-within">
    <Field defaultValue={VALUE} helpText={REMAINING} />
  </ForcedState>,
  <Field defaultValue={VALUE} error="-20 caracteres." />,
  <Field defaultValue={VALUE} readOnly />,
  <Field disabled placeholder="Escreva um resumo" />,
]

export function InputAreaStatesExample() {
  return (
    <Example label="Os seis estados do Input Area Descrição, de cima para baixo: 1. Default, com 180 caracteres restantes; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco; 4. Error, com o contorno vermelho e a mensagem -20 caracteres; 5. Read Only, com o texto e a borda apagados; 6. Disabled, vazio e apagado">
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
