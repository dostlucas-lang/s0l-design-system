import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { CarouselAnatomyExample } from "../examples/carousel-anatomy"
import {
  ControlsDoExample,
  ControlsDontExample,
  ResponsiveDoExample,
  ResponsiveDontExample,
  TransitionDoExample,
  TransitionCautionExample,
} from "../examples/carousel-guidelines"
import { CarouselItemsExample } from "../examples/carousel-variants"
import { CarouselAccessibility } from "./carousel-accessibility"

// Textos do board do Carousel no Figma (Documentações DS IB (Rascunho),
// node 844:5550), na ordem do board, conferidos com o componente e
// aprovados na síntese. Diferenças:
// - Anatomia: o board tem três partes e chama as setas de "Controls". No
//   componente, Controls é a linha com as setas e os indicadores: entrou
//   como parte própria (texto escrito e aprovado), e "(dots)" saiu.
// - "card" com maiúscula (Card) e as descrições da Anatomia começando com
//   maiúscula, pelas regras da skill de documentação.
// - Quantidade de itens: tópico novo, da propriedade Items do componente
//   (texto escrito e aprovado).
// - Controles: as regras de contraste ("Adeque o contraste dos controles ao
//   fundo (overlay claro/escuro)" e "Não use controles com baixo
//   contraste") saíram, decisão da pessoa: no componente, os controles
//   ficam abaixo do item, com cores fixas.
// - "Comportamento" virou "Transição entre itens". Por pedido da pessoa,
//   saíram o item "Evite saltos bruscos para preservar o contexto" do
//   Fazer e o parágrafo sobre o movimento reduzido, e o Não fazer ("Não
//   mova itens de forma abrupta") virou um Cuidado com a exceção do
//   movimento reduzido.

export function CarouselPage() {
  return (
    <DocPage
      title="Carousel"
      description="Serve para exibir conteúdos em sequência horizontal, navegáveis por interação, economizando espaço e organizando informações relacionadas."
      storyTitle="Components/Carousel"
      accessibility={<CarouselAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<CarouselAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Item",
                description: "Conteúdo exibido (imagem, Card etc.)",
              },
              {
                term: "Controls",
                description:
                  "Linha abaixo do item, com as setas nas pontas e os indicadores no meio",
              },
              { term: "Setas", description: "Navegação entre itens" },
              { term: "Indicators", description: "Indicam a posição atual" },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de itens">
        <DocRow example={<CarouselItemsExample />}>
          <p>
            O Carousel mostra um indicador por item, até cinco. Com mais de
            cinco itens, aparecem só cinco indicadores, e o da ponta fica menor
            enquanto houver mais itens depois dele.
          </p>
          <TermList
            items={[{ term: "De 2 a 5 itens" }, { term: "Mais de 5 itens" }]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Controles (setas e indicadores)">
        <DocRow example={<ControlsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Setas são usadas para navegação direta",
              "Indicadores são usados para mostrar posição atual",
            ]}
          />
        </DocRow>
        <DocRow example={<ControlsDontExample />}>
          <GuidanceLabel kind="dont" />
          {/* Regra enviada pela pessoa; no board, "Não use indicadores sem
              permitir navegação". */}
          <BulletList
            items={["Não exija clique nos indicadores para navegação"]}
          />
        </DocRow>
      </DocTopic>

      {/* No board, "Comportamento". */}
      <DocTopic title="Transição entre itens">
        <DocRow example={<TransitionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList items={["Mantenha transições suaves entre itens"]} />
        </DocRow>
        <DocRow example={<TransitionCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Não mova itens de forma abrupta, exceto se o movimento reduzido estiver ativado no sistema por questão de acessibilidade.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Responsividade">
        <DocRow example={<ResponsiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ajuste a quantidade de itens visíveis por viewport",
              "Priorize swipe em dispositivos touch",
            ]}
          />
        </DocRow>
        <DocRow example={<ResponsiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não force a exibição de múltiplos itens quando isso prejudicar a visualização",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
