import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  RowLabel,
  TermList,
} from "../layout/doc"
import {
  AccordionAnatomyExample,
  ContentLeftAnatomyExample,
} from "../examples/accordion-anatomy"
import {
  BehaviorCautionExample,
  BehaviorDoExample,
  InteractionAreaDoExample,
  InteractionAreaDontExample,
  ScrollDoExample,
  ScrollDontExample,
} from "../examples/accordion-guidelines"
import {
  AccordionStatesExample,
  AccordionStyleExample,
} from "../examples/accordion-variants"
import { AccordionAccessibility } from "./accordion-accessibility"

// Textos sintetizados das duas páginas "Accordion" do Notion (WEB e APP).
// As regras de uso são iguais nas duas; a Anatomia junta as partes de ambas,
// com os nomes do APP, que são os mesmos das props do componente.

export function AccordionPage() {
  return (
    <DocPage
      title="Accordion"
      description="Serve para organizar conteúdos em seções expansíveis, exibindo ou ocultando informações sob demanda para reduzir a complexidade visual."
      storyTitle="Components/Accordion"
      accessibility={<AccordionAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<AccordionAnatomyExample />}>
          <RowLabel>Accordion</RowLabel>
          {/* Na ordem dos números dos exemplos (Figma, nodes 63:4053 e 50:2411). Ribbon,
              Content Left e o ícone de tendência não estão nas páginas do
              Notion: textos escritos a partir do componente e aprovados. */}
          <TermList
            items={[
              {
                term: "Ribbon (opcional)",
                description:
                  "Faixa colorida na lateral do item, no estilo Container, que reforça a categoria ou o status do conteúdo.",
              },
              {
                term: "Header",
                description:
                  "Área clicável que controla a expansão/recolhimento.",
              },
              {
                term: "Body (slot)",
                description: "Área que contém o conteúdo exibido ao expandir.",
              },
              {
                term: "Content Left",
                description:
                  "Agrupa os elementos do header à esquerda do Indicator: Drag Handle, Checkbox, Media, textos e Tag.",
              },
              {
                term: "Indicator (chevron)",
                description: "Indica o estado (expandido/recolhido).",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<ContentLeftAnatomyExample />}>
          <RowLabel>Content Left</RowLabel>
          <TermList
            start={6}
            items={[
              {
                // No Notion do APP não está marcado como opcional, mas o
                // componente só mostra quando a prop é passada.
                term: "Drag Handle (opcional)",
                description:
                  "Permite reordenar itens do Accordion por meio de arrastar e soltar.",
              },
              {
                term: "Checkbox (opcional)",
                description:
                  "Permite selecionar o item sem interferir no comportamento de expansão ou recolhimento.",
              },
              {
                term: "Media (opcional)",
                description:
                  "Elemento visual complementar, como ícone, Avatar ou imagem, utilizado para facilitar identificação do conteúdo.",
              },
              {
                // "Title" no Notion do WEB.
                term: "Label",
                description: "Texto principal que descreve o conteúdo.",
              },
              {
                // "Subtitle" no Notion do WEB.
                term: "Description (opcional)",
                description: "Texto complementar que adiciona contexto.",
              },
              {
                term: "Details (opcional)",
                description:
                  "Informação acessória que exibe informações de apoio.",
              },
              {
                term: "Ícone de tendência (opcional)",
                description:
                  "Indica se a informação do Details está em alta ou em queda.",
              },
              {
                term: "Tag (opcional)",
                description:
                  "Indica status, categoria ou classificação do conteúdo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Só está no Notion do WEB: Default e Hover numerados, Expanded e
          Collapsed em lista à parte, como lá. Disabled foi acrescentado. */}
      <DocTopic title="Estados">
        <DocRow example={<AccordionStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Item recolhido, disponível para interação.",
              },
              {
                term: "Hover",
                description: "Indica que o header é interativo.",
              },
              {
                // Não está no Notion: o componente tem o estado.
                term: "Disabled",
                description:
                  "Visualmente apagado e não interativo: o item não pode ser expandido nem recolhido.",
              },
            ]}
          />
          <BulletList
            items={[
              <>
                <strong className="font-semibold">Expanded:</strong> Conteúdo
                visível.
              </>,
              <>
                <strong className="font-semibold">Collapsed:</strong> Conteúdo
                oculto.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estilo">
        <DocRow example={<AccordionStyleExample />}>
          <TermList
            items={[
              {
                term: "Divider",
                description:
                  "Estilo padrão. Os itens ficam direto sobre a superfície, separados por uma linha divisória. Use em listas integradas à página, como perguntas frequentes.",
              },
              {
                term: "Container",
                description:
                  "Cada item fica em um contêiner com borda, cantos arredondados e uma faixa colorida (Ribbon) opcional. Use para destacar os itens do fundo ou indicar a categoria ou o status de cada um.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Rolagem">
        <DocRow example={<ScrollDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando o conteúdo exceder a área visível, adicione rolagem na página.",
            ]}
          />
        </DocRow>
        <DocRow example={<ScrollDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use rolagem interna no Accordion."]} />
        </DocRow>
      </DocTopic>

      {/* "Área de clique" no WEB; "interação" (do APP) cobre também o toque. */}
      <DocTopic title="Área de interação">
        <DocRow example={<InteractionAreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "A área de interação deve contemplar toda a área do header.",
            ]}
          />
        </DocRow>
        <DocRow example={<InteractionAreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não restrinja a interação apenas ao ícone."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Expansão de itens">
        <DocRow example={<BehaviorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Por padrão, permita que múltiplos itens sejam expandidos ao mesmo tempo.",
            ]}
          />
        </DocRow>
        <DocRow example={<BehaviorCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Alternativamente, quando for conveniente, é possível definir que apenas um item seja expandido por vez.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
