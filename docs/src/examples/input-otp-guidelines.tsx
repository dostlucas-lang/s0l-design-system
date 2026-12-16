import { InputText } from "@/components/ui/input-text"

import { Example } from "../layout/doc"
import {
  BlockedPasteDemo,
  PasteDemo,
  StuckFocusDemo,
  TypingDemo,
} from "./input-otp-fill-demo"
import { CODE, LABEL, Otp, Scenario } from "./input-otp-content"

// Exemplos das regras de uso do Input OTP. Figma: Documentações DS IB
// (Rascunho), seção Doc Input OTP (node 56:43814), board da BMP adaptado ao
// DS. Os Input OTP têm 416px (seis itens de 56px, 16px entre eles), como no
// board.

// Preenchimento ---------------------------------------------------------------
// Board node 413:4490. Os títulos dos cenários do Fazer ("Ao digitar", "Ao
// colar") não estão no board, que separava os dois por uma linha.

export function FillDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários animados do Input OTP. Ao digitar: com 1 e 2 preenchidos e o foco no terceiro item, o 3 é digitado e o foco avança para o quarto; ao apagar, o 3 sai e o foco volta para o terceiro. Ao colar: com os itens vazios e o foco no primeiro, o selo Colou aparece embaixo e o código 123456 preenche os seis itens, com o foco no último"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Ao digitar">
          <TypingDemo />
        </Scenario>
        <Scenario title="Ao colar">
          <PasteDemo />
        </Scenario>
      </div>
    </Example>
  )
}

export function FillDontExample() {
  return (
    <Example
      kind="dont"
      label="Três erros de preenchimento do Input OTP. Foco no mesmo campo após digitação: o 3 é digitado no terceiro item e o foco continua nele. Bloquear colagem: o selo Colou aparece embaixo, e os itens continuam vazios, com o foco no primeiro. Múltiplos caracteres em um campo: o primeiro item com 12 e o foco"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Foco no mesmo campo após digitação">
          <StuckFocusDemo />
        </Scenario>
        <Scenario title="Bloquear colagem">
          <BlockedPasteDemo />
        </Scenario>
        <Scenario title="Múltiplos caracteres em um campo">
          {/* O componente aceita um caractere por item: os dois ficam no
              primeiro item pelo contexto. */}
          <Otp active={0} chars={["12"]} />
        </Scenario>
      </div>
    </Example>
  )
}

// Validação -------------------------------------------------------------------
// Board node 413:4440. O componente pinta o erro em todos os itens; o erro
// num item só, do Não fazer, é posto por classe no terceiro item.

export function ValidationDoExample() {
  return (
    <Example
      kind="do"
      label="Input OTP com o código 123456 completo, o contorno vermelho nos seis itens e a mensagem Código incorreto. Verifique sua digitação e tente novamente"
    >
      <Otp
        value={CODE}
        active={5}
        error="Código incorreto. Verifique sua digitação e tente novamente."
      />
    </Example>
  )
}

export function ValidationDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de validação do Input OTP. Validação parcial: com 1, 2 e 4 preenchidos, o terceiro item, com o 4, tem o contorno vermelho, e o foco está no quarto. Mensagem genérica: o código 123456 completo, com o contorno vermelho e a mensagem Erro desconhecido"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Validação parcial">
          <Otp
            value="124"
            active={3}
            slotClassName={(i) =>
              i === 2
                ? "outline-3 outline-solid outline-border-danger-strong"
                : undefined
            }
          />
        </Scenario>
        <Scenario title="Mensagem genérica">
          <Otp value={CODE} active={5} error="Erro desconhecido" />
        </Scenario>
      </div>
    </Example>
  )
}

// Input OTP ou Input Text? ----------------------------------------------------
// Board node 413:4507. O board usa um campo de senha no lado Input Text; o
// exemplo usa o Input Text do DS, com conteúdo genérico e label nos dois
// campos (aprovado).

export function TextDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Input OTP: o campo Código de verificação, com 1, 2 e 3 preenchidos e o foco no quarto item. Input Text: o campo E-mail, com ana.almeida@email.com"
    >
      <div className="flex w-104 flex-col gap-10">
        <Scenario title="Input OTP">
          <Otp label={LABEL} value="123" active={3} />
        </Scenario>
        <Scenario title="Input Text">
          <InputText label="E-mail" defaultValue="ana.almeida@email.com" />
        </Scenario>
      </div>
    </Example>
  )
}

export function TextDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Input OTP: o campo Senha, com 1, 2 e 3 preenchidos e o foco no quarto item. Input Text: o campo Código de verificação, com 123456"
    >
      <div className="flex w-104 flex-col gap-10">
        <Scenario title="Input OTP">
          <Otp label="Senha" value="123" active={3} />
        </Scenario>
        <Scenario title="Input Text">
          <InputText label={LABEL} defaultValue={CODE} />
        </Scenario>
      </div>
    </Example>
  )
}
