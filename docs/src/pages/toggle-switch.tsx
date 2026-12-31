import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  SwitchDoExample as CheckboxDoExample,
  SwitchDontExample as CheckboxDontExample,
} from "../examples/checkbox-guidelines"
import {
  SwitchDoExample as ChipDoExample,
  SwitchDontExample as ChipDontExample,
} from "../examples/chip-guidelines"
import {
  SwitchDoExample as RadioDoExample,
  SwitchDontExample as RadioDontExample,
} from "../examples/radio-button-guidelines"
import { ToggleSwitchAnatomyExample } from "../examples/toggle-switch-anatomy"
import {
  AreaDoExample,
  AreaDontExample,
  BinaryDoExample,
  BinaryDontExample,
  ImmediateDoExample,
  ImmediateDontExample,
  LabelDoExample,
  LabelDontExample,
  OverflowDoExample,
  OverflowDontExample,
} from "../examples/toggle-switch-guidelines"
import {
  ToggleSwitchLabelPositionExample,
  ToggleSwitchStatesExample,
} from "../examples/toggle-switch-variants"
import { ToggleSwitchAccessibility } from "./toggle-switch-accessibility"

// Textos dos boards do Toggle Switch no Figma: Documentações DS IB (Rascunho),
// node 62:45652, e Documentações DS APP (Rascunho), node 2112:10233, quase
// iguais. Diferenças:
// - "toggle", do IB, virou Toggle Switch, como no APP; "checkbox" e "radio"
//   viraram Checkbox e Radio Button; "(ex: …)" virou "(ex.: …)"; os itens sem
//   ponto final ganharam o ponto; "após interação" ganhou o "a".
// - Estados: "Default: Item não selecionado, disponível…" virou "Item
//   disponível para interação" (o Default também aparece ligado), como no
//   Checkbox e no Radio Button. "Difere de disabled" virou "Difere do
//   Disabled".
// - Posição da label: da prop `labelPosition` (texto escrito e aprovado).
// - Área de seleção: "toda a área do controle e label sejam" virou "do
//   controle e da label seja". Os 40px dos boards estão no componente (decisão da
//   pessoa).
// - "Toggle ou Checkbox?" e "Toggle ou Radio?": os textos e os exemplos das
//   páginas do Checkbox e do Radio Button. "Toggle Switch ou Chips?" não está
//   nos boards: vem da página do Chip (aprovado).
// - Sem documento de acessibilidade: a aba fica em construção.

export function ToggleSwitchPage() {
  return (
    <DocPage
      title="Toggle Switch"
      description="Serve para ativar ou desativar uma configuração de forma imediata, representando uma escolha binária entre dois estados: ligado e desligado."
      storyTitle="Components/Toggle Switch"
      accessibility={<ToggleSwitchAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ToggleSwitchAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Track",
                description:
                  "Estrutura visual que representa o fundo do controle e indica o estado ativo ou inativo.",
              },
              {
                term: "Thumb",
                description:
                  "Elemento móvel que desliza horizontalmente dentro do track para indicar o estado atual.",
              },
              {
                term: "Label (opcional)",
                description:
                  "Texto que identifica a configuração controlada pelo componente.",
              },
              {
                term: "Description (opcional)",
                description:
                  "Texto complementar que fornece contexto adicional sobre a configuração.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<ToggleSwitchStatesExample />}>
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
                  "Estado visível, mas sem possibilidade de alteração. Difere do Disabled por ainda ser legível.",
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
        <DocRow example={<ToggleSwitchLabelPositionExample />}>
          <TermList
            items={[
              {
                term: "Right",
                description: "Label à direita do controle. Posição padrão.",
              },
              { term: "Left", description: "Label à esquerda do controle." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção binária">
        <DocRow example={<BinaryDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Toggle Switch possui apenas dois estados possíveis quanto à seleção: ligado ou desligado.",
              "Quando um Toggle Switch principal representa um grupo com estados variados, ele deve ser apresentado desligado.",
              "Ao ativar o Toggle Switch principal, atualize todos os itens associados para o estado ligado.",
              "Ao desativar o Toggle Switch principal, atualize todos os itens para o estado desligado.",
            ]}
          />
        </DocRow>
        <DocRow example={<BinaryDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não crie variações visuais intermediárias (ex.: “meio ligado”).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Efeito imediato">
        <DocRow example={<ImmediateDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Toggle Switch quando a mudança ocorrer imediatamente após a interação.",
              "Deixe claro que o estado foi alterado assim que o usuário interagir.",
            ]}
          />
        </DocRow>
        <DocRow example={<ImmediateDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Toggle Switch para ações que exigem confirmação posterior.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Com ou sem label?">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use label sempre que a configuração não puder ser compreendida de forma isolada.",
              "Escreva labels breves e orientadas à configuração controlada.",
              "A label pode ser posicionada à esquerda ou à direita do Toggle Switch.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o Toggle Switch sem label quando o contexto não for suficiente.",
              "Não use labels genéricas como “Ativar”, “Status” ou “Opção”.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita quebra de linha em labels ou descrições longas.",
              "Mantenha o Toggle Switch alinhado ao topo quando houver múltiplas linhas de texto.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use truncagem.",
              "Não mantenha o Toggle Switch alinhado ao centro.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de seleção">
        <DocRow example={<AreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Garanta que toda a área do controle e da label seja clicável.",
            ]}
          />
        </DocRow>
        <DocRow example={<AreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não limite o clique apenas ao thumb.",
              "Não crie áreas clicáveis muito pequenas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Toggle Switch ou Checkbox?">
        <DocRow example={<CheckboxDoExample />}>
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
        <DocRow example={<CheckboxDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Toggle Switch ou Radio Button?">
        <DocRow example={<RadioDoExample />}>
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
        <DocRow example={<RadioDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Toggle Switch ou Chips?">
        <DocRow example={<ChipDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Toggle Switch</strong>{" "}
                quando a seleção afeta estados ou preferências do sistema.
              </>,
              <>
                Use <strong className="font-semibold">Chips</strong> quando a
                escolha for populacional/contextual (ex.: tipo de conteúdo,
                visibilidade de itens).
              </>,
              <>
                Quando precisar apresentar uma única seleção com escolha
                binária, use{" "}
                <strong className="font-semibold">Toggle Switch</strong>.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ChipDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong className="font-semibold">Toggle Switch</strong>{" "}
                para representar filtros ou categorias.
              </>,
              <>
                Não use <strong className="font-semibold">Chips</strong> para
                estados ou preferências do sistema.
              </>,
              "Não troque as funções dos componentes.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
