import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { PaginationAnatomyExample } from "../examples/pagination-anatomy"
import {
  DisplayDoExample,
  DisplayDontExample,
  InfiniteScrollDoExample,
  InfiniteScrollDontExample,
  LoadMoreDoExample,
  LoadMoreDontExample,
  SelectionDoExample,
  SelectionDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/pagination-guidelines"
import {
  PaginationSizesExample,
  PaginationStatesExample,
  PaginationTypesExample,
} from "../examples/pagination-variants"
import { PaginationAccessibility } from "./pagination-accessibility"

// Textos do board "Doc Pagination" do Figma (Documentações DS IB (Rascunho),
// node 514:2853), copiados literalmente, na ordem do board. Diferenças:
// - "Elipsis" → "Ellipsis"; "Não usar scroll infinito" → "Não use…"; pontos
//   finais e maiúscula depois dos dois-pontos, pela regra da skill.
// - Pressed: no board, "xxx". Texto escrito e aprovado.
// - Summary, na Anatomia: a parte do tipo Simple, que o board não tem. Texto
//   escrito e aprovado.
// - Largura e responsividade: a regra do Simple vem do componente. Texto
//   escrito e aprovado com 400px; as larguras mudaram junto com o componente.
// - Setas: Disabled na primeira e na última página, como no componente (no
//   board, seguem ativas).
// - "Paginação ou Scroll infinito?" e "Paginação ou “Load more”?" →
//   "Pagination ou…", o nome do componente.
// - O aviso da Intro sobre o painel de variações do Figma não entra.

export function PaginationPage() {
  return (
    <DocPage
      title="Pagination"
      description="Serve para dividir grandes volumes de conteúdo em múltiplas páginas, permitindo navegação entre elas."
      storyTitle="Components/Pagination"
      accessibility={<PaginationAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<PaginationAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Button Previous",
                description: "Botão que navega para a página anterior.",
              },
              {
                term: "Button Next",
                description: "Botão que navega para a próxima página.",
              },
              {
                term: "Button Page",
                description:
                  "Botão numérico que representa uma página específica e permite navegação direta.",
              },
              {
                term: "Ellipsis",
                description:
                  "Indicador de páginas ocultas entre valores, sinalizando continuidade na navegação.",
              },
              {
                term: "Summary",
                description:
                  "Texto com a página atual, os itens exibidos e o total de itens. Substitui os botões de página no tipo Simple.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<PaginationStatesExample />}>
          <TermList
            items={[
              { term: "Default", description: "Estado padrão." },
              { term: "Hover", description: "Indica interatividade." },
              { term: "Focus", description: "Navegação por teclado." },
              {
                term: "Pressed",
                description: "Resposta visual durante o clique ou toque.",
              },
              { term: "Active", description: "Página atual selecionada." },
              { term: "Disabled", description: "Indisponível para interação." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<PaginationSizesExample />}>
          <TermList
            items={[
              {
                term: "Small",
                description: "Use em interfaces densas ou com pouco espaço.",
              },
              {
                term: "Medium",
                description: "Padrão recomendado para a maioria dos contextos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<PaginationTypesExample />}>
          <TermList
            items={[
              {
                term: "Buttons",
                description: "Use quando precisar acessar páginas específicas.",
              },
              {
                term: "Simple",
                description:
                  "Para uma navegação menos específica ou caso o espaço horizontal é limitado.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Exibição e ellipsis">
        <DocRow example={<DisplayDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Exiba no máximo 7 itens de paginação por vez (exceto botões “anterior” e “próximo”).",
              "Para mais de 7 itens, substitua um ou dois itens por ellipsis, a depender da página atual.",
              "Garanta sempre a visibilidade da página atual.",
              "Exiba paginação somente quando há mais de uma página de conteúdo.",
            ]}
          />
        </DocRow>
        <DocRow example={<DisplayDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba mais de 7 itens de paginação por vez.",
              "Não oculte a página atual dentro de um ellipsis.",
              "Não use paginação quando há apenas uma página de conteúdo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e responsividade">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use a variação <strong>Small</strong> quando não houver espaço
                suficiente.
              </>,
              <>
                Em espaços menores que a largura dos botões (352px no Small e
                424px no Medium), use o tipo <strong>Simple</strong>. O tipo
                Buttons muda para ele automaticamente.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não quebre a paginação em múltiplas linhas.",
              "Não esconda controles essenciais (ex: botões “anterior” e “próximo”).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Filtros e seleção">
        <DocRow example={<SelectionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ao navegar entre as páginas, o contexto de filtragem ou seleção realizado em páginas acessadas anteriormente deve ser preservado.",
            ]}
          />
        </DocRow>
        <DocRow example={<SelectionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Ao navegar entre as páginas, não remova filtros ou seleções realizadas em uma página acessada anteriormente.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Pagination ou Scroll infinito?">
        <DocRow example={<InfiniteScrollDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Pagination</strong> quando o usuário precisa de
                controle e localização (ex: página 3 de 10).
              </>,
              <>
                Use <strong>scroll infinito</strong> para exploração contínua
                (ex: feed, descoberta).
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<InfiniteScrollDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>scroll infinito</strong> quando a pessoa usuária
                precisa retornar facilmente a um ponto específico.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Pagination ou “Load more”?">
        <DocRow example={<LoadMoreDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Pagination</strong> para navegação estruturada.
              </>,
              <>
                Use <strong>load more</strong> para carregamento incremental
                simples.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<LoadMoreDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>load more</strong> quando o usuário precisa
                saber o total de páginas.
              </>,
              <>
                Não use <strong>paginação</strong> quando o objetivo é apenas
                continuar carregando conteúdo.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
