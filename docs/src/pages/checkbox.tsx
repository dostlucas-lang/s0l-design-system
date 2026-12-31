import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { CheckboxAnatomyExample } from "../examples/checkbox-anatomy"
import {
  AreaDoExample,
  AreaDontExample,
  DirectionDoExample,
  DirectionDontExample,
  GroupDoExample,
  GroupDontExample,
  IndeterminateDoExample,
  IndeterminateDontExample,
  LabelDoExample,
  LabelDontExample,
  MenuCautionExample,
  MenuDoExample,
  NestingDoExample,
  NestingDontExample,
  OverflowDoExample,
  OverflowDontExample,
  RadioDoExample,
  RadioDontExample,
  SwitchDoExample,
  SwitchDontExample,
} from "../examples/checkbox-guidelines"
import {
  CheckboxLabelPositionExample,
  CheckboxStatesExample,
} from "../examples/checkbox-variants"
import { CheckboxAccessibility } from "./checkbox-accessibility"

// Textos do board do Checkbox no Figma (Documentações DS APP (Rascunho),
// node 61:45588), na ordem do board, conferidos com o componente e
// aprovados na síntese. Diferenças:
// - Anatomia: "Nest Item" virou Nested, o nome da prop; "o tipo interação"
//   ganhou o "de".
// - Estados: a coluna Indeterminate e o estado Error entram pelo componente
//   (texto do Error escrito e aprovado). "Default: item não selecionado"
//   virou "Item disponível para interação" (o Default também aparece
//   marcado). O texto depois dos dois-pontos começa com maiúscula.
// - Posição da label: tópico novo, da prop `labelPosition` (texto escrito e
//   aprovado).
// - "(ex: …)" virou "(ex.: …)"; "desselecção" virou "desseleção"; os itens
//   sem ponto final ganharam o ponto; "Checkbox" e "Radio Button" com
//   maiúscula no meio do texto.
// - Área de seleção: os 40px do board estão no componente, 8px a mais em
//   cima e embaixo da label (pedido da pessoa).
// - "Checkbox ou Radio?" virou "Checkbox ou Radio Button?", e "Checkbox ou
//   Menu?" virou "Checkbox ou Dropdown?", os nomes dos componentes do DS.
// - Sem documento de acessibilidade: a aba fica em construção.

export function CheckboxPage() {
  return (
    <DocPage
      title="Checkbox"
      description="Serve para selecionar um ou mais itens de uma lista, ou ativar e desativar um item em particular."
      storyTitle="Components/Checkbox"
      accessibility={<CheckboxAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<CheckboxAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Control",
                description:
                  "Estrutura retangular que envolve o ícone e indica o tipo de interação esperada.",
              },
              {
                term: "Icon",
                description:
                  "Marca visual (check ou traço) que representa o estado de seleção ou indeterminado.",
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
              {
                term: "Nested (opcional)",
                description: "Indica a indentação do item em relação ao grupo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<CheckboxStatesExample />}>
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
                  "Estado visível, mas sem possibilidade de alteração.",
              },
              {
                term: "Disabled",
                description: "Item desativado, sem interação possível.",
              },
              {
                term: "Error",
                description:
                  "Indica um problema na seleção, com a mensagem abaixo da label.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posição da label">
        <DocRow example={<CheckboxLabelPositionExample />}>
          <TermList
            items={[
              {
                term: "Right",
                description: "Label à direita da caixa. Posição padrão.",
              },
              { term: "Left", description: "Label à esquerda da caixa." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estado indeterminado">
        <DocRow example={<IndeterminateDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o estado indeterminado para representar seleção parcial, como em grupos com algumas opções marcadas.",
              "Atualize o estado automaticamente conforme o usuário interage com os itens do grupo.",
              "Informe visualmente a condição de seleção incompleta (ex.: traço no lugar de check).",
            ]}
          />
        </DocRow>
        <DocRow example={<IndeterminateDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe o estado indeterminado persistente quando todas as opções forem selecionadas ou desmarcadas.",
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
              "Em caso de quebra de linha, alinhe a label ao topo em relação à caixa de seleção.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não trunque o texto com reticências.",
              "Não centralize verticalmente o Checkbox com a label de múltiplas linhas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Checkbox Group">
        <DocRow example={<GroupDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Você pode agrupar checkboxes com propósito relacionado usando uma label de grupo.",
            ]}
          />
        </DocRow>
        <DocRow example={<GroupDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não crie grupos de checkboxes sem fornecer contexto da categoria que o grupo representa.",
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
            items={[
              "Não force layout horizontal se isso afetar a legibilidade.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Indentação">
        <DocRow example={<NestingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use indentação visual quando agrupar subopções sob uma opção principal.",
              "Atualize o estado da opção pai de acordo com o estado das opções filhas (ativo, inativo ou indeterminado).",
            ]}
          />
        </DocRow>
        <DocRow example={<NestingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não aplique comportamento de grupo sem refletir com clareza a hierarquia dos checkboxes.",
              "Não é necessário indentar quando o Checkbox pai for “Todos”.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de seleção">
        <DocRow example={<AreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita a seleção ou desseleção tanto ao clicar no Checkbox quanto na label vinculada.",
              "Estenda a área interativa para facilitar o uso, principalmente em dispositivos móveis.",
            ]}
          />
        </DocRow>
        <DocRow example={<AreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não limite a interação apenas à área da caixa."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Checkbox ou Radio Button?">
        <DocRow example={<RadioDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Checkbox</strong> quando
                for permitida a seleção de múltiplas opções independentes, ou
                uma única opção.
              </>,
              <>
                Use <strong className="font-semibold">Radio Button</strong>{" "}
                quando só for possível escolher uma opção dentro de um grupo.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<RadioDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não utilize <strong className="font-semibold">Checkbox</strong>{" "}
                para seleção única.
              </>,
              <>
                Não utilize{" "}
                <strong className="font-semibold">Radio Button</strong> para
                seleção múltipla.
              </>,
              "Não misture os dois componentes na mesma lista.",
              <>
                Não utilize{" "}
                <strong className="font-semibold">Radio Button</strong> para
                opção única.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Checkbox ou Toggle Switch?">
        <DocRow example={<SwitchDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Checkbox</strong> quando
                for permitida a seleção de múltiplas opções dentro de uma
                categoria.
              </>,
              <>
                Use <strong className="font-semibold">Toggle Switch</strong>{" "}
                para ativar/desativar funções independentes ou alterar estados
                binários imediatos (ex.: Ligar/Desligar).
              </>,
              <>
                A aplicação da seleção feita no{" "}
                <strong className="font-semibold">Checkbox</strong> pode
                demandar um botão de confirmação. No caso do{" "}
                <strong className="font-semibold">Toggle Switch</strong>, a
                aplicação é sempre imediata.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SwitchDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Checkbox ou Dropdown?">
        <DocRow example={<MenuDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Checkbox</strong> para
                listas com até 6 opções.
              </>,
              <>
                Use <strong className="font-semibold">Dropdown</strong> quando
                houver mais de 6 opções, ou quando o número de opções variar
                conforme o contexto.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<MenuCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              <>
                Evite usar diretamente o{" "}
                <strong className="font-semibold">Checkbox</strong> para listas
                longas.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
