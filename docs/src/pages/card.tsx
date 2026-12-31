import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { CardAnatomyExample } from "../examples/card-anatomy"
import {
  CardFooterExample,
  CardInteractionModeExample,
  CardStatesExample,
  CardTypesExample,
} from "../examples/card-variants"
import {
  CardActionsCautionExample,
  CardActionsDoExample,
  CardActionsDontExample,
  CardOrListItemCautionExample,
  CardOrListItemDoExample,
  CardOrTileDoExample,
  CardOrTileDontExample,
  CardOverflowDoExample,
  CardOverflowDontExample,
} from "../examples/card-guidelines"
import { CardAccessibility } from "./card-accessibility"

// Textos do board "Doc" do Card no Figma (Documentações DS APP (Rascunho),
// node 2358:1366), na ordem do board, adaptados ao componente
// (components/ui/card.tsx) e aprovados pela pessoa. Diferenças:
// - Anatomia: das duas páginas de Anatomia sobrepostas no board, vale a mais
//   completa (node 2427:11500). "Title" virou "Label", o nome da prop. Os
//   tipos Chart + Value e Icon + Value saíram (o componente não tem) e, com
//   eles, as anatomias deles.
// - Tipos de conteúdo: só Default e Custom; "pelas demais variações" virou
//   "pela variação Default".
// - Estados: na ordem do texto do board (o exemplo do board põe Focus antes
//   de Pressed).
// - Ações e área de interação: "o botão "mais ações"" virou "o botão More
//   Actions", e a frase "Não use botões internos em um Card interativo" saiu
//   do Não fazer e virou o Cuidado (decidido com a pessoa).
// - Escritos e aprovados (não estão no board): o Ícone de tendência da
//   Anatomia, os tópicos Footer e Modo de interação, a frase depois dos
//   Estados e o Cuidado.

export function CardPage() {
  return (
    <DocPage
      title="Card"
      description="Serve para agrupar informações relacionadas e ações associadas em uma única unidade visual. Ele facilita a leitura, a organização do conteúdo e a execução de ações contextuais."
      storyTitle="Components/Card"
      accessibility={<CardAccessibility />}
    >
      <DocTopic title="Anatomia">
        {/* Default e Custom num bloco só, com a numeração contínua: o Container
            é o 1 nos dois exemplos e o Slot, só do Custom, é o 11 (pedido da
            pessoa; no board são duas listas). */}
        <DocRow example={<CardAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Estrutura visual que agrupa conteúdo e ações relacionadas.",
              },
              {
                term: "Body",
                description:
                  "Área principal responsável por exibir informações, métricas e elementos de contexto.",
              },
              {
                term: "Ícone (opcional)",
                description: "Reforça visualmente o significado do conteúdo.",
              },
              { term: "Label", description: "Título principal do conteúdo." },
              {
                term: "Description (opcional)",
                description: "Texto complementar que adiciona contexto.",
              },
              {
                // Escrito e aprovado: o board não tem o ícone de tendência.
                // "ou estabilidade" saiu: o componente só tem alta e queda.
                term: "Ícone de tendência (opcional)",
                description: "Indica alta ou queda da informação em Details.",
              },
              {
                term: "Details (opcional)",
                description: "Informação adicional ou link contextual.",
              },
              {
                term: "Tag (opcional)",
                description:
                  "Destaca categorias, status ou atributos relevantes.",
              },
              {
                term: "More Actions (opcional)",
                description:
                  "Permite acessar ações secundárias relacionadas ao Card.",
              },
              {
                term: "Footer (opcional)",
                description:
                  "Área destinada a ações relacionadas ao conteúdo do Card.",
              },
              {
                term: "Slot",
                description:
                  "Espaço para conteúdos personalizados quando as variações padrão não atendem ao caso de uso.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos de conteúdo">
        <DocRow example={<CardTypesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description:
                  "Para resumos, informações gerais e ações rápidas.",
              },
              {
                term: "Custom",
                description:
                  "Quando o conteúdo exige uma estrutura própria que não pode ser representada pela variação Default.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Escrito e aprovado: os tipos de rodapé do componente (Footer Type
          no Figma, `footer` e `footerType` no código). */}
      <DocTopic title="Footer">
        <DocRow example={<CardFooterExample />}>
          <TermList
            items={[
              {
                term: "Button Primary",
                description:
                  "A ação principal de um Card único ou em destaque na tela.",
              },
              {
                term: "Button Secondary",
                description:
                  "Uma ação com menos ênfase. Use em Cards repetidos, como numa lista ou grade, para não repetir o botão Primary.",
              },
              {
                term: "Buttons",
                description:
                  "Duas ações, a secundária e a principal, lado a lado.",
              },
              {
                term: "Button Ghost",
                description:
                  "Uma ação discreta, separada do conteúdo por uma linha. Também serve a Cards repetidos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Escrito e aprovado: a prop `clickable` (ligada por padrão quando o
          Card recebe `onClick`). */}
      <DocTopic title="Modo de interação">
        <DocRow example={<CardInteractionModeExample />}>
          <TermList
            items={[
              {
                term: "Clicável",
                description:
                  "Toda a área do Card responde ao clique e leva a um único destino. O Card mostra Hover ao passar o cursor, Pressed ao ser pressionado ou tocado e Focus na navegação por teclado.",
              },
              {
                term: "Não clicável",
                description:
                  "A área do Card não responde ao clique e não muda ao passar o cursor. Só os controles internos são clicáveis, como More Actions, os botões do Footer e links no conteúdo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<CardStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Estado padrão do componente em repouso.",
              },
              {
                // Escrito depois da síntese: o Hover entrou no componente
                // (Figma, node 10133:82257); antes, o Pressed fazia esse papel.
                term: "Hover",
                description:
                  "Indica que o cursor está sobre o Card e que ele pode ser clicado.",
              },
              {
                term: "Pressed",
                description:
                  "Indica que o Card está sendo pressionado ou tocado pela pessoa usuária.",
              },
              {
                term: "Focus",
                description:
                  "Destaca o Card durante navegação assistiva ou interação por teclado quando aplicável.",
              },
              {
                term: "Disabled",
                description:
                  "Indica indisponibilidade temporária da interação ou da ação associada ao Card.",
              },
            ]}
          />
          {/* Escrito e aprovado; com o Hover, a frase sobre o Pressed ao
              passar o cursor saiu. */}
          <p>Hover, Pressed e Focus só aparecem no modo Clicável.</p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações e área de interação">
        <DocRow example={<CardActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Um Card terá toda sua área interativa apenas quando a única ação for navegação simples.",
              "Quando o Card possui mais de uma ação, use o Footer para até 2 ações principais e o botão More Actions para ações adicionais.",
            ]}
          />
        </DocRow>
        {/* Escrito e aprovado: no board, "Não use botões internos em um Card
            interativo" era um Não fazer. O componente aceita controles num
            Card clicável, então virou Cuidado. */}
        <DocRow example={<CardActionsCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Evite controles clicáveis dentro de um Card clicável. Quando forem necessários, a área do Card leva à navegação principal e cada controle faz apenas a sua própria ação.",
            ]}
          />
        </DocRow>
        <DocRow example={<CardActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não torne toda a área do Card clicável quando a ação não for de navegação simples.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<CardOverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use truncagem ou quebra de linha no conteúdo interno, conforme o contexto.",
              "Quando posicionados lado a lado ou em grid, mantenha a altura dos Cards fixa caso existam variações na altura do conteúdo interno.",
            ]}
          />
        </DocRow>
        <DocRow example={<CardOverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use truncagem para conteúdo crítico.",
              "Não use Cards com alturas diferentes quando posicionados lado a lado ou em grid.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Card ou List Item?">
        <DocRow example={<CardOrListItemDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Priorize List Item quando o foco for classificar, analisar ou comparar informações para tomada rápida de decisões.",
              "Priorize Card quando o foco for navegar ou explorar, não procurar por algo específico.",
            ]}
          />
        </DocRow>
        <DocRow example={<CardOrListItemCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Apesar de terem enfoques diferentes, em alguns casos é possível que ambos os componentes sejam adequados. Escolha conforme as particularidades de cada cenário.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Card ou Tile?">
        <DocRow example={<CardOrTileDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Card quando houver informações para leitura e análise e a ação depender do entendimento do conteúdo.",
              "Use Tile quando o objetivo principal for navegação e a informação exibida for mínima.",
            ]}
          />
        </DocRow>
        <DocRow example={<CardOrTileDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Card apenas como atalho de navegação sem conteúdo relevante.",
              "Não use Tile para exibir informações complexas ou múltiplos níveis de conteúdo.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
