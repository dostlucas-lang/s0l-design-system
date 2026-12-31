import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  RadioDoExample,
  RadioDontExample,
} from "../examples/checkbox-guidelines"
import { RadioButtonAnatomyExample } from "../examples/radio-button-anatomy"
import {
  AreaDoExample,
  AreaDontExample,
  DirectionDoExample,
  DirectionDontExample,
  GroupDoExample,
  GroupDontExample,
  LabelDoExample,
  LabelDontExample,
  OverflowDoExample,
  OverflowDontExample,
  SelectCautionExample,
  SelectDoExample,
  SwitchDoExample,
  SwitchDontExample,
} from "../examples/radio-button-guidelines"
import {
  RadioButtonLabelPositionExample,
  RadioButtonStatesExample,
} from "../examples/radio-button-variants"
import { RadioButtonAccessibility } from "./radio-button-accessibility"

// Textos dos boards do Radio Button no Figma: Documentações DS IB (Rascunho)
// e Documentações DS APP (Rascunho), node 61:45594 nos dois, quase iguais.
// Diferenças:
// - Anatomia: "o tipo interação" ganhou o "de".
// - Estados: sem Error, como nos boards: o erro é da lista, não de cada
//   Radio Button (decisão da pessoa). "Default: Item
//   não selecionado, disponível…" virou "Item disponível para interação" (o
//   Default também aparece marcado; aprovado).
// - Posição da label: da prop `labelPosition` (texto escrito e aprovado).
// - Frases copiadas do Checkbox, reescritas para o Radio Button (aprovado):
//   "alinhe a label … à caixa de seleção"; "Permita a seleção ou desmarcação
//   tanto ao clicar no redio" (um clique não desmarca o Radio Button); "à
//   área da caixa".
// - Radio Group: "Radios devem sempre ser apresentados agrupados" foi para o
//   imperativo (aprovado).
// - "Radio Button ou Checkbox?": texto do APP, com os exemplos e a pontuação
//   do Checkbox. O IB não tem "Não utilize Checkbox para seleção única", e
//   repete no Fazer a opção única.
// - "Radio Button ou Input Select?" é do IB; no APP, "Radio Button ou Menu?".
//   O limite de 6 opções vale também na página do Input Select (aprovado).
// - "(ex: …)" virou "(ex.: …)"; "radio" virou Radio Button no meio do texto.
// - Sem documento de acessibilidade: a aba fica em construção.

export function RadioButtonPage() {
  return (
    <DocPage
      title="Radio Button"
      description="Serve para selecionar uma única opção dentro de um conjunto de opções mutuamente exclusivas."
      storyTitle="Components/Radio Button"
      accessibility={<RadioButtonAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<RadioButtonAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Control",
                description:
                  "Estrutura circular que indica o tipo de interação esperada.",
              },
              {
                term: "Label",
                description:
                  "Texto principal que descreve a opção a ser selecionada.",
              },
              {
                term: "Description (opcional)",
                description:
                  "Texto auxiliar que complementa a informação da label.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<RadioButtonStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Item disponível para interação.",
              },
              {
                term: "Focus",
                description:
                  "Indicação de foco acessível, visível via teclado.",
              },
              {
                term: "Read Only",
                description:
                  "Estado visível, mas sem possibilidade de alteração. Difere de Disabled por ainda ser legível.",
              },
              {
                term: "Disabled",
                description: "Item desativado, sem interação possível.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posição da label">
        <DocRow example={<RadioButtonLabelPositionExample />}>
          <TermList
            items={[
              {
                term: "Right",
                description: "Label à direita do círculo. Posição padrão.",
              },
              { term: "Left", description: "Label à esquerda do círculo." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Com ou sem label?">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Oculte a label apenas quando o contexto já for claramente definido por outros elementos visuais, como em Tables, Lists ou Cards.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não omita a label sem fornecer contexto visual claro."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Prefira labels curtas, com menos de três palavras.",
              "Use quebra de linha, quando necessário.",
              "Em caso de quebra de linha, alinhe a label ao topo em relação ao Radio Button.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não trunque o texto com reticências.",
              "Não centralize verticalmente o Radio Button com a label de múltiplas linhas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Radio Group">
        <DocRow example={<GroupDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Apresente os Radio Buttons sempre agrupados, precedidos por uma label de grupo.",
            ]}
          />
        </DocRow>
        <DocRow example={<GroupDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não crie grupos de Radio Buttons sem fornecer contexto da categoria que o grupo representa.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Horizontal ou empilhado?">
        <DocRow example={<DirectionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use layout horizontal quando houver poucas opções curtas.",
              "Prefira layout empilhado (vertical) para listas longas ou labels extensas.",
            ]}
          />
        </DocRow>
        <DocRow example={<DirectionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não force um layout horizontal se afetar a legibilidade."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de seleção">
        <DocRow example={<AreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita a seleção tanto ao clicar no Radio Button quanto na label vinculada.",
              "Estenda a área interativa para facilitar o uso, principalmente em dispositivos móveis.",
            ]}
          />
        </DocRow>
        <DocRow example={<AreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não limite a interação apenas à área do círculo."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Radio Button ou Checkbox?">
        <DocRow example={<RadioDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Checkbox</strong> quando for permitida a seleção de
                múltiplas opções independentes, ou uma única opção.
              </>,
              <>
                Use <strong>Radio Button</strong> quando só for possível
                escolher uma opção dentro de um grupo.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<RadioDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não utilize <strong>Checkbox</strong> para seleção única.
              </>,
              <>
                Não utilize <strong>Radio Button</strong> para seleção múltipla.
              </>,
              "Não misture os dois componentes na mesma lista.",
              <>
                Não utilize <strong>Radio Button</strong> para opção única.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Radio Button ou Toggle Switch?">
        <DocRow example={<SwitchDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Radio Button</strong> para permitir a seleção de
                apenas uma opção dentro de uma categoria e/ou quando a pessoa
                usuária precisar comparar opções antes de escolher.
              </>,
              <>
                Use <strong>Toggle Switch</strong> para ativar/desativar funções
                independentes ou para opções binárias com efeito imediato (ex.:
                Ligar/Desligar).
              </>,
              <>
                A aplicação da seleção feita no <strong>Radio Button</strong>{" "}
                pode demandar um botão de confirmação. No caso do{" "}
                <strong>Toggle Switch</strong>, a aplicação é sempre imediata.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SwitchDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Radio Button ou Input Select?">
        <DocRow example={<SelectDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Radio Button</strong> para listas com até 6 opções.
              </>,
              <>
                Use <strong>Input Select</strong> quando houver mais de 6
                opções, ou quando o número de opções variar conforme o contexto.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SelectCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              <>
                Evite usar diretamente o <strong>Radio Button</strong> para
                listas longas.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
