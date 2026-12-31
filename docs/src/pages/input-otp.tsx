import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputOtpAnatomyExample } from "../examples/input-otp-anatomy"
import {
  FillDoExample,
  FillDontExample,
  TextDoExample,
  TextDontExample,
  ValidationDoExample,
  ValidationDontExample,
} from "../examples/input-otp-guidelines"
import { InputOtpStatesExample } from "../examples/input-otp-variants"
import { InputOTPAccessibility } from "./input-otp-accessibility"

// Textos do board "Documentações DS IB (Rascunho)", seção Doc Input OTP
// (node 56:43814), da BMP. Diferenças da fonte:
// - Anatomia: Label, Obrigatório e Icon Help entram com os textos do Input
//   Number, e o Separator com um texto novo: o componente tem essas partes, e
//   o board não (aprovado). "Obrigatóro" virou "Obrigatório".
// - Estados: o Hover do board foi levado ao componente, que não tinha
//   (aprovado).
// - "Comportamento" virou "Preenchimento" (aprovado). "Deve permitir
//   colagem…" e "Pode aceitar…" foram para o imperativo (aprovado).
// - Validação: "Destaque erro" ganhou o artigo ("Destaque o erro"), e "ex:"
//   virou "ex.:".
// - "Input padrão" virou Input Text, como no título.
// - Em todo o texto: ponto final nas regras.

export function InputOtpPage() {
  return (
    <DocPage
      title="Input OTP"
      description="Serve para inserir códigos de verificação segmentados, distribuindo cada caractere em campos individuais."
      storyTitle="Components/Input OTP"
      accessibility={<InputOTPAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputOtpAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label (opcional)",
                description: "Indica a finalidade do campo.",
              },
              {
                term: "Obrigatório",
                description:
                  "Indica que o preenchimento do campo é obrigatório.",
              },
              {
                term: "Icon Help (opcional)",
                description:
                  "Exibe um Tooltip com informações adicionais sobre o campo.",
              },
              {
                term: "OTP Items",
                description:
                  "Conjunto de inputs individuais (geralmente 4 a 6 campos).",
              },
              { term: "Value", description: "Valor inserido em cada célula." },
              { term: "Focus Indicator", description: "Indica o campo ativo." },
              {
                term: "Separator (opcional)",
                description: "Divide os campos em grupos, como em 123-456.",
              },
              {
                term: "Text Help/Error (opcional)",
                description:
                  "Instrução ou contexto adicional. Obrigatório em caso de erro.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<InputOtpStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Campo vazio e disponível para entrada.",
              },
              {
                term: "Hover",
                description:
                  "Indica interatividade (principalmente em desktop).",
              },
              {
                term: "Active (Focus)",
                description: "Campo atualmente selecionado para digitação.",
              },
              { term: "Filled", description: "Campo preenchido com valor." },
              { term: "Error", description: "Indica erro no código inserido." },
              {
                term: "Read Only",
                description: "Valor visível, mas não editável.",
              },
              {
                term: "Disabled",
                description: "Campo indisponível para interação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Comportamento" no board. */}
      <DocTopic title="Preenchimento">
        <DocRow example={<FillDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O foco avança automaticamente ao digitar um caractere.",
              "Ao apagar, o foco retorna para o campo anterior.",
              "Permita a colagem do código completo, preenchendo todos os campos automaticamente.",
              "Aceite apenas números ou caracteres alfanuméricos, conforme o contexto.",
              "Indique sempre o campo ativo com clareza.",
            ]}
          />
        </DocRow>
        <DocRow example={<FillDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não bloqueie a colagem de código completo.",
              "Não mantenha o foco no mesmo campo após digitação.",
              "Não permita múltiplos caracteres em um único campo.",
              "Não apague automaticamente os valores sem feedback claro.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Validação">
        <DocRow example={<ValidationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Valide automaticamente após preenchimento completo.",
              "Destaque o erro no conjunto inteiro, não apenas em um campo.",
            ]}
          />
        </DocRow>
        <DocRow example={<ValidationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não valide parcialmente (antes do código completo).",
              "Não use mensagens genéricas (ex.: “Erro”).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Input OTP ou Input Text?">
        <DocRow example={<TextDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Input OTP</strong> quando o código é temporário e
                possui tamanho fixo e conhecido.
              </>,
              <>
                Use <strong>Input Text</strong> quando o valor pode variar em
                tamanho e há necessidade de edição livre.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TextDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Input OTP</strong> para campos como senha ou
                texto livre.
              </>,
              <>
                Não use <strong>Input Text</strong> para códigos críticos de
                verificação.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
