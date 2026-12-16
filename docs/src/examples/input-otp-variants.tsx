import { AnnotationNumber, Example } from "../layout/doc"
import { Otp } from "./input-otp-content"

// Estados (board node 413:4461): um .Input OTP Item por estado, em duas
// colunas, na ordem do board. O Hover entrou no componente (aprovado): o
// fundo de hover dos outros Inputs, em todos os itens. Os estados são fixos
// pelo contexto do `input-otp` (`Otp` em `input-otp-content.tsx`); o Error
// fica com o foco, como no board, e sem mensagem (só o item).

const states = [
  <Otp maxLength={1} />,
  <Otp maxLength={1} hovering />,
  <Otp maxLength={1} active={0} />,
  <Otp maxLength={1} value="1" />,
  <Otp maxLength={1} active={0} aria-invalid />,
  <Otp maxLength={1} value="1" readOnly />,
  <Otp maxLength={1} disabled />,
]

export function InputOtpStatesExample() {
  return (
    <Example label="Os sete estados de um item do Input OTP, em duas colunas: 1. Default, vazio; 2. Hover, com o fundo destacado; 3. Active, com o contorno de foco e o cursor de texto; 4. Filled, com o valor 1; 5. Error, com o contorno vermelho e o cursor de texto; 6. Read Only, com o valor 1 apagado; 7. Disabled, vazio e apagado">
      <div className="grid grid-cols-2 gap-x-8 gap-y-8">
        {states.map((state, i) => (
          <div key={i} className="flex items-center gap-6">
            <AnnotationNumber number={i + 1} />
            {state}
          </div>
        ))}
      </div>
    </Example>
  )
}
