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
  CardOrListItemCautionExample,
  CardOrListItemDoExample,
} from "../examples/card-guidelines"
import {
  ListItemAnatomyExample,
  ListItemContentLeftAnatomyExample,
  ListItemContentRightAnatomyExample,
} from "../examples/list-item-anatomy"
import {
  ActionsDoExample,
  ActionsDontExample,
  InteractionAreaDoExample,
  InteractionAreaDontExample,
  ReorderDoExample,
  ReorderDontExample,
  SelectionDoExample,
  SelectionDontExample,
} from "../examples/list-item-guidelines"
import {
  ListItemInteractionModeExample,
  ListItemRibbonExample,
  ListItemStatesExample,
  ListItemTypesExample,
} from "../examples/list-item-variants"
import { ListItemAccessibility } from "./list-item-accessibility"

// Textos do board "Doc" do List Item no Figma (Documentações DS APP
// (Rascunho), node 2422:5586), na ordem do board, adaptados ao componente
// (components/ui/list-item.tsx). Diferenças:
// - Anatomia: numeração contínua entre os três diagramas (no board, recomeça);
//   o terceiro se chama "Content Left" na camada, mas é o Content Right.
//   Trend Icon e as partes do Content Right são "(opcional)", como os toggles
//   do componente.
// - Nomes dos componentes do DS: "checkbox" → Checkbox, "radio" → Radio
//   Button, "Icon Buttons" → Buttons Icon Only, "Menu" → Dropdown, "drag
//   handle" → Drag Handle, "arrow-right" → Arrow Right.
// - Gramática: "Se houverem" → "Se houver"; pontos finais que faltavam em
//   Seleção.
// - Escritos e aprovados (não estão no board): os tópicos Modo de interação e
//   Cores do Ribbon, o Hover e a frase depois dos Estados.

export function ListItemPage() {
  return (
    <DocPage
      title="List Item"
      description="Serve para exibir conteúdos em formato sequencial, priorizando leitura, varredura rápida e ações associadas a cada item."
      storyTitle="Components/List Item"
      accessibility={<ListItemAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ListItemAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Estrutura que agrupa informações e ações relacionadas.",
              },
              {
                term: "Content Left",
                description:
                  "Área principal responsável pela identificação do item.",
              },
              {
                term: "Content Right (opcional)",
                description:
                  "Área complementar para ações, indicadores ou navegação.",
              },
              {
                term: "Ribbon (opcional)",
                description:
                  "Indicador visual lateral para destacar estados ou categorias.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<ListItemContentLeftAnatomyExample />}>
          <RowLabel>Content Left</RowLabel>
          <TermList
            start={5}
            items={[
              {
                term: "Drag Handle (opcional)",
                description: "Permite reordenar itens manualmente.",
              },
              {
                term: "Checkbox (opcional)",
                description: "Permite seleção múltipla.",
              },
              {
                term: "Ícone (opcional)",
                description: "Representa visualmente o conteúdo.",
              },
              { term: "Label", description: "Informação principal do item." },
              {
                term: "Description (opcional)",
                description: "Informação complementar.",
              },
              {
                term: "Trend Icon (opcional)",
                description: "Indica direção ou variação.",
              },
              {
                term: "Details (opcional)",
                description: "Destaque secundário ou indicador contextual.",
              },
              {
                term: "Tag (opcional)",
                description: "Estado ou classificação.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<ListItemContentRightAnatomyExample />}>
          <RowLabel>Content Right</RowLabel>
          <TermList
            start={13}
            items={[
              {
                term: "Arrow Right (opcional)",
                description: "Indica navegação.",
              },
              {
                term: "Trend Icon (opcional)",
                description: "Indica direção ou variação.",
              },
              {
                term: "Text Right (opcional)",
                description: "Informação complementar.",
              },
              {
                term: "Tag (opcional)",
                description: "Status ou classificação.",
              },
              { term: "Buttons (opcional)", description: "Ações rápidas." },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Escrito e aprovado: a prop `clickable` (ligada por padrão quando o
          item recebe `onClick`), com o texto do Card adaptado. */}
      <DocTopic title="Modo de interação">
        <DocRow example={<ListItemInteractionModeExample />}>
          <TermList
            items={[
              {
                term: "Clicável",
                description:
                  "Toda a área do item responde ao clique e faz uma única ação. O item mostra Hover ao passar o cursor, Pressed ao ser pressionado ou tocado e Focus na navegação por teclado.",
              },
              {
                term: "Não clicável",
                description:
                  "A área do item não responde ao clique e não muda ao passar o cursor. Só os controles internos são clicáveis, como o Checkbox e os botões.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<ListItemStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Item disponível para interação.",
              },
              {
                // Escrito e aprovado: o board não tem o Hover.
                term: "Hover",
                description:
                  "Indica que o cursor está sobre o item e que ele pode ser clicado.",
              },
              {
                term: "Pressed",
                description: "Indica feedback durante o toque.",
              },
              {
                term: "Focus",
                description:
                  "Estado de acessibilidade para navegação via teclado.",
              },
              {
                term: "Disabled",
                description: "Indica indisponibilidade temporária.",
              },
            ]}
          />
          {/* Escrito e aprovado. */}
          <p>
            Hover, Pressed e Focus só aparecem no modo Clicável. O tipo Discreet
            não tem Hover nem Pressed.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<ListItemTypesExample />}>
          <TermList
            items={[
              {
                term: "Discreet",
                description:
                  "Não possui separação visual evidente. Ideal para listas simples e densas.",
              },
              {
                term: "Divider",
                description: "Utiliza divisores entre os itens.",
              },
              {
                term: "Container",
                description: "Cada item possui superfície própria.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Escrito e aprovado: a prop `ribbon`. */}
      <DocTopic title="Cores do Ribbon">
        <DocRow example={<ListItemRibbonExample />}>
          <TermList
            items={[
              {
                term: "Accent",
                description: "Cor padrão, sem significado de status.",
              },
              { term: "Info", description: "Informações ou novidades." },
              {
                term: "Success",
                description: "Conclusão ou resultado positivo.",
              },
              { term: "Warning", description: "Atenção ou pendência." },
              {
                term: "Danger",
                description: "Erro, atraso ou situação crítica.",
              },
            ]}
          />
          <p>O Ribbon só existe no tipo Container.</p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Reordenação">
        <DocRow example={<ReorderDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Drag Handle para permitir a reordenação manual dos itens.",
              "Use reordenação somente em listas não paginadas.",
            ]}
          />
        </DocRow>
        <DocRow example={<ReorderDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use reordenação em listas com ordem fixa ou paginadas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção">
        <DocRow example={<SelectionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize Checkbox quando múltiplos itens puderem ser selecionados.",
              "Em listas paginadas, preserve a seleção quando mudar de página.",
            ]}
          />
        </DocRow>
        <DocRow example={<SelectionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Checkbox para seleção única (substitua por Radio Button).",
              "Não apague a seleção feita em outras páginas durante a navegação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações">
        <DocRow example={<ActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Priorize ações principais (no máximo 3 Buttons Icon Only por vez).",
              "Se houver mais de 3 ações, use um dos Buttons Icon Only para agrupar as ações excedentes em um Dropdown (ex: “...”).",
              "Use sempre os mesmos botões para todas as linhas da lista.",
              "Quando uma ação não for possível em uma linha, mas sim em outras, coloque o botão em estado desabilitado.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobrecarregue os List Items com mais de 3 ações visíveis ao mesmo tempo.",
              "Não use botões diferentes para cada linha.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de interação">
        <DocRow example={<InteractionAreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                <strong className="font-semibold">Checkbox:</strong> Use para
                selecionar/deselecionar o item.
              </>,
              <>
                <strong className="font-semibold">Drag Handle:</strong> Use para
                reordenar os itens.
              </>,
              <>
                <strong className="font-semibold">Container:</strong> Pode ser
                configurado conforme o contexto (ex: navegar para ver detalhes).
                Se não houver interação concorrente, permita seleção do item, ou
                arraste.
              </>,
              <>
                <strong className="font-semibold">Ações:</strong> Use para abrir
                menus ou executar ações específicas do item.
              </>,
              "Quando a ação for de navegação simples, adicione um ícone Arrow Right à direita, com área de toque abrangendo todo o Container, em vez de botões.",
            ]}
          />
        </DocRow>
        <DocRow example={<InteractionAreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobreponha clique de seleção com navegação (conflito de interação).",
              "Não use botões para ações de navegação simples.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Os mesmos textos e exemplos de "Card ou List Item?" (página do Card). */}
      <DocTopic title="List Item ou Card?">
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
    </DocPage>
  )
}
