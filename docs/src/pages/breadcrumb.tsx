import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { BreadcrumbAnatomyExample } from "../examples/breadcrumb-anatomy"
import {
  HierarchyDoExample,
  HierarchyDontExample,
  LabelDoExample,
  LabelDontExample,
  OverflowDoExample,
  OverflowDontExample,
  ResponsiveDoExample,
  ResponsiveDontExample,
} from "../examples/breadcrumb-guidelines"
import { BreadcrumbStatesExample } from "../examples/breadcrumb-variants"
import { BreadcrumbAccessibility } from "./breadcrumb-accessibility"

// Textos do board "Doc. Breadcrumb" do Figma (Documentações DS IB
// (Rascunho), node 61:45587), copiados literalmente, na ordem do board.
// Diferenças:
// - "Não omite a label" corrigido para "Não omita a label".
// - Nomes de componentes com maiúscula (Breadcrumbs, Tooltip, Tabs, Link),
//   pela regra da skill de documentação.
// - O aviso da Intro sobre o painel de variações do Figma não entra.

export function BreadcrumbPage() {
  return (
    <DocPage
      title="Breadcrumb"
      description="Serve para exibir a hierarquia de navegação, indicando a localização atual do usuário dentro da estrutura do sistema e facilitando o retorno a níveis anteriores."
      storyTitle="Components/Breadcrumb"
      accessibility={<BreadcrumbAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<BreadcrumbAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Item",
                description: "Representa um nível da hierarquia",
              },
              {
                term: "Separator",
                description: "Elemento visual que separa os itens (ex: “>”)",
              },
              {
                term: "Current item",
                description:
                  "Último item da lista, representa a página atual (não clicável)",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<BreadcrumbStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Item clicável disponível para navegação",
              },
              {
                term: "Hover",
                description: "Indica interatividade ao passar o cursor",
              },
              {
                term: "Focus",
                description: "Estado para navegação via teclado",
              },
              {
                term: "Active",
                description: "Item ativo (página atual), sem interação",
              },
              {
                term: "Disabled",
                description: "Item indisponível (evitar sempre que possível)",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O label de cada item deve corresponder ao título da página que ele representa",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use labels inconsistentes com o título da página correspondente",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Largura máxima por item: 200px",
              "Use truncagem quando o label exceder o limite",
              "Utilize Tooltip para exibir o conteúdo completo",
              "Priorize labels curtas e objetivas",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use quebra de linha na label de um item",
              "Não use quebra de linha no Breadcrumb",
              "Não omita a label sem alternativa (ex: Tooltip)",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Hierarquia">
        <DocRow example={<HierarchyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Breadcrumbs para representar a hierarquia de páginas do sistema",
              "Cada item do Breadcrumb deve representar uma página",
            ]}
          />
        </DocRow>
        <DocRow example={<HierarchyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Breadcrumbs para representar o caminho específico percorrido pelo usuário",
              "Não use Breadcrumbs para representar Tabs ou navegação local",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Responsividade">
        <DocRow example={<ResponsiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Substitua Breadcrumbs por um Link “Voltar” em telas pequenas",
            ]}
          />
        </DocRow>
        <DocRow example={<ResponsiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não aplique Breadcrumbs completos em telas muito pequenas",
              "Não comprometa a legibilidade com truncagens excessivas",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
