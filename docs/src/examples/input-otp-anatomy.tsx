import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { Otp } from "./input-otp-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input OTP (node
// 413:4424). O Input OTP real, com conteúdo genérico. O board só tem os
// itens, o valor, o foco e o Text Help; Label, Obrigatório, Icon Help e o
// Separator entram porque o componente os tem (aprovado). São quatro itens
// (o mínimo de "4 a 6 campos"), em dois grupos de dois com o Separator: com
// seis, o diagrama não caberia no box sem ser reduzido.
//
// A Label fica acima do primeiro item, então os OTP Items e o Text Help são
// apontados pela esquerda, numa coluna, e o Value por baixo (pelo segundo
// item, à direita do fim do Text Help). O Focus Indicator aponta o item com
// o foco, o terceiro, logo depois do Separator (no board, o marcador caía num item sem
// foco).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const ITEM = "[data-slot=input-otp-slot]"

const callouts: Callout[] = [
  { number: 1, kind: "top", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by(ITEM) },
  {
    number: 5,
    kind: "bottom",
    target: byText(`[data-slot=input-otp-group] ${ITEM}:nth-child(2)`),
  },
  { number: 6, kind: "top", target: by(`${ITEM}[data-active=true]`) },
  { number: 7, kind: "top", target: by("[data-slot=input-otp-separator]") },
  { number: 8, kind: "start", target: byText("[data-slot=input-help]") },
]

export function InputOtpAnatomyExample() {
  return (
    <Example label="Anatomia do Input OTP: 1. Label, 2. Obrigatório e 3. Icon Help, apontados por cima; 4. OTP Items, quatro itens em dois grupos, e 8. Text Help, apontados pela esquerda; 5. Value, o 2 do segundo item, apontado por baixo; 6. Focus Indicator, o contorno do terceiro item, vazio, e 7. Separator, entre os grupos, apontados por cima">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-6 pb-14 pl-10"
      >
        <Otp
          label="Label"
          required
          info="Info"
          helpText="Text Help"
          maxLength={4}
          value="12"
          active={2}
          separated
        />
      </AnatomyCallouts>
    </Example>
  )
}
