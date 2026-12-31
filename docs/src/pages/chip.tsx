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
  ChipAnatomyExample,
  ChipGroupAnatomyExample,
} from "../examples/chip-anatomy"
import {
  ClearDoExample,
  ClearDontExample,
  GroupDoExample,
  GroupDontExample,
  IconDoExample,
  IconDontExample,
  InputDoExample,
  InputDontExample,
  MenuDoExample,
  MenuDontExample,
  OverflowCautionExample,
  OverflowDoExample,
  SelectionDoExample,
  SelectionDontExample,
  SwitchDoExample,
  SwitchDontExample,
  TabsDoExample,
  TabsDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/chip-guidelines"
import { ChipSizesExample, ChipStatesExample } from "../examples/chip-variants"
import { ChipAccessibility } from "./chip-accessibility"

// Textos do board do Chip no Figma (Documentações DS APP (Rascunho), node
// 2247:9399), na ordem do board, conferidos com o componente. Diferenças:
// - Anatomia: "Multiple" virou Menu, o nome da prop `menu`. O Text Help do
//   Chip Group entra pelo componente (texto escrito e aprovado), e a
//   numeração do Chip Group continua a do Chip.
// - Tamanhos: tópico novo, da prop `size` (texto escrito e aprovado).
// - Chip com Menu: o componente mostra as opções separadas por vírgula até
//   40 caracteres e depois "+X"; o board pedia só a primeira e o contador,
//   e proibia várias opções na label. Os dois textos foram reescritos pelo
//   componente (aprovado).
// - Erros corrigidos: "de uma uma vez", "Enquanto não houverem intens",
//   "deselecionar", "a(s) opção(es) seleciona(s)", "label original do
//   Chips", "repetidamente e Chips diferentes", "Tabs para ações filtros
//   rápidos", "(ex: …)"; "chip" com maiúscula; os itens sem ponto final
//   ganharam o ponto.
// - "Chip List" virou Chip Group, o nome do componente.
// - Largura, Transbordo e Limpar seleção: o componente aplica as regras
//   (no máximo ¾ do Chip Group e label truncada; rolagem horizontal por
//   padrão, com `overflow="wrap"`; `selection` com "Todos" só em seleção
//   única e Limpar só em múltipla, desabilitado sem seleção).
// - Sem documento de acessibilidade: a aba fica em construção.

export function ChipPage() {
  return (
    <DocPage
      title="Chip"
      description="Serve para selecionar uma ou múltiplas opções dentre uma série de opções disponíveis."
      storyTitle="Components/Chip"
      accessibility={<ChipAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ChipAnatomyExample />}>
          <RowLabel>Chip</RowLabel>
          <TermList
            items={[
              {
                term: "Icon (opcional)",
                description: "Usado para reforçar o contexto.",
              },
              { term: "Label", description: "Identifica o conteúdo do Chip." },
              {
                term: "Menu",
                description: "Indica a presença de um menu de opções.",
              },
              {
                term: "Container",
                description:
                  "Envolve os elementos do Chip e define seu estilo visual e estado interativo.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<ChipGroupAnatomyExample />}>
          <RowLabel>Chip Group</RowLabel>
          <TermList
            start={5}
            items={[
              {
                term: "Label (opcional)",
                description:
                  "Identifica a categoria ou propósito do grupo de Chips.",
              },
              {
                term: "Text Help (opcional)",
                description: "Texto auxiliar que orienta a escolha das opções.",
              },
              {
                term: "Chip",
                description: "Representa uma opção de seleção dentro do grupo.",
              },
              {
                term: "Clear Button",
                description:
                  "Permite limpar rapidamente todas as opções selecionadas no grupo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<ChipStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description:
                  "Estado inicial, quando o componente está visível, mas ainda não foi interagido.",
              },
              {
                term: "Hover",
                description:
                  "Indica que o elemento é interativo quando o cursor do mouse passa sobre ele.",
              },
              {
                term: "Active",
                description:
                  "Indica que o Chip foi escolhido pelo usuário, diferenciando-o visualmente dos demais.",
              },
              {
                term: "Focus",
                description:
                  "Indicação de foco acessível, visível via teclado.",
              },
              {
                term: "Disabled",
                description:
                  "Indica que o Chip não está disponível para interação e não responde a cliques ou foco.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<ChipSizesExample />}>
          <TermList
            items={[
              {
                term: "Small",
                description:
                  "Para espaços compactos, como barras de filtros em tabelas.",
              },
              { term: "Medium", description: "Tamanho padrão." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Opcionalmente, é possível adicionar ícone no início do Chip para reforço semântico.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture Chips com ícone e sem ícone no mesmo grupo, exceto pelo Chip “Todos”, se houver.",
              "Não use o mesmo ícone repetidamente em Chips diferentes.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Defina a largura baseada no conteúdo da label (“hug content”).",
              "O Chip deve ocupar no máximo ¾ da largura da tela.",
              "Caso falte espaço para a label, use truncagem.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não estenda o Chip para ocupar toda a largura do container (“fill container”).",
              "Não ultrapasse ¾ da largura da tela.",
              "Não use quebra de linha na label.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chip com Menu">
        <DocRow example={<MenuDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Chip com Menu agrupa múltiplas opções em um único item.",
              "O ícone “chevron” à direita da label indica a existência de Menu.",
              "No footer do Menu, um botão “Limpar” remove rapidamente a seleção.",
              "Quando uma opção for selecionada, substitua a label original do Chip pela opção.",
              "Se mais de uma opção for selecionada, exiba as opções separadas por vírgula, até 40 caracteres, e um contador do tipo “+2” para as demais.",
              "Chips com e sem menu podem fazer parte do mesmo grupo.",
            ]}
          />
        </DocRow>
        <DocRow example={<MenuDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Chips com Menu sem sinalizar claramente com o ícone chevron.",
              "Não obrigue a pessoa usuária a desselecionar várias opções removendo o botão “Limpar” do Menu.",
              "Não oculte a(s) opção(ões) selecionada(s) mantendo a label original do Chip após a seleção.",
              "Não exiba todas as opções selecionadas quando elas não couberem na label: use o contador.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chip Group">
        <DocRow example={<GroupDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use os Chips sempre em conjunto. Para isso use o componente Chip Group.",
              "Em grupos com uma única categoria de opções, use um Chip para cada opção, em vez de um único Chip com Menu.",
            ]}
          />
        </DocRow>
        <DocRow example={<GroupDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use um único Chip isoladamente.",
              "Não use Chip com Menu quando houver apenas uma categoria.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção única e múltipla">
        <DocRow example={<SelectionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Defina a seleção de um grupo como única ou múltipla."]}
          />
        </DocRow>
        <DocRow example={<SelectionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não misture seleção única e múltipla no mesmo grupo."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Limpar seleção">
        <DocRow example={<ClearDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Para limpar a seleção do grupo de uma vez, disponibilize um botão “Limpar” ao fim da lista.",
              "Enquanto não houver itens selecionados, o botão “Limpar” fica desabilitado.",
              "Em grupos com seleção única, substitua o botão “Limpar” por um Chip “Todos”, posicionado no início da lista.",
            ]}
          />
        </DocRow>
        <DocRow example={<ClearDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o Chip “Todos” em Chip Group de múltipla seleção.",
              "Não adicione o Chip “Todos” e o botão “Limpar” em um mesmo grupo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Por padrão, use rolagem horizontal no grupo de Chips, quando o espaço não for suficiente para exibir todos os Chips.",
              "Alternativamente, você pode usar quebra de linha para exibir todos os Chips sem necessidade de rolagem.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Evite usar quebra de linha para grupos de Chips muito extensos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chips ou Input Select?">
        <DocRow example={<InputDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Input Select</strong> para
                formulários estruturados que exijam consistência visual.
              </>,
              <>
                Use <strong className="font-semibold">Chips</strong> em
                interfaces dinâmicas e rápidas, como filtros ou buscas
                interativas.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<InputDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong className="font-semibold">Chips</strong> em
                substituição aos Inputs em campos de formulário tradicionais.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chips ou Toggle Switch?">
        <DocRow example={<SwitchDoExample />}>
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
        <DocRow example={<SwitchDontExample />}>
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

      <DocTopic title="Chips ou Tabs?">
        <DocRow example={<TabsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Chips</strong> para
                filtros imediatos.
              </>,
              <>
                Use <strong className="font-semibold">Tabs</strong> para
                navegação entre conteúdos distintos.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TabsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong className="font-semibold">Chips</strong> para
                navegação.
              </>,
              <>
                Não use <strong className="font-semibold">Tabs</strong> para
                filtros rápidos.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
