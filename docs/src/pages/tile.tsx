import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { TileAnatomyExample } from "../examples/tile-anatomy"
import {
  ActionDoExample,
  ActionDontExample,
  IconsDoExample,
  IconsDontExample,
  LabelDoExample,
  LabelDontExample,
  LayoutDoExample,
  LayoutDontExample,
} from "../examples/tile-guidelines"
import { TileSizesExample, TileStatesExample } from "../examples/tile-variants"
import { TileAccessibility } from "./tile-accessibility"

// Textos dos boards do Tile no Figma: Documentações DS IB (Rascunho), node
// 522:334, a fonte principal, e Documentações DS APP (Rascunho), node 2230:5772.
// Diferenças:
// - Anatomia: o Badge é só do APP; foi levado ao componente a pedido da pessoa,
//   com "(opcional)".
// - Estados: os do IB. O Pressed do APP não existe no componente.
// - Tamanhos: os do APP, que tem os três (o IB só tem Small e Large).
// - "Comportamento" → "Navegação e ação": o que a regra decide.
// - Organização em tela: a regra do número de Tiles no Grid é só do APP. "use
//   agrupe os tiles" → "agrupe os Tiles".
// - Label e transbordo: as regras do Tooltip são só do IB.
// - Maiúsculas depois dos dois-pontos, "tiles" → "Tiles" e pontos finais.

export function TilePage() {
  return (
    <DocPage
      title="Tile"
      description="Serve para destacar ações, atalhos ou caminhos principais de navegação dentro de uma página, facilitando acesso rápido às funcionalidades mais importantes do fluxo."
      storyTitle="Components/Tile"
      accessibility={<TileAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TileAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Área clicável que agrupa conteúdo e comportamento do componente.",
              },
              {
                term: "Ícone",
                description:
                  "Reforça visualmente a ação ou categoria representada.",
              },
              {
                term: "Label",
                description:
                  "Descreve de forma objetiva a ação ou destino da navegação.",
              },
              {
                // Só no APP.
                term: "Badge (opcional)",
                description:
                  "Indica a existência de atualizações, notificações ou itens pendentes relacionados à ação representada pelo Tile.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<TileStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Estado padrão do componente em repouso.",
              },
              {
                term: "Hover",
                description:
                  "Indica possibilidade de interação ao passar o cursor sobre o Tile.",
              },
              {
                term: "Focus",
                description:
                  "Indica navegação ativa via teclado para acessibilidade.",
              },
              {
                term: "Disabled",
                description: "Indica indisponibilidade temporária da ação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<TileSizesExample />}>
          <TermList
            items={[
              {
                term: "Small",
                description:
                  "Utilize para ações frequentes e de fácil reconhecimento, quando houver necessidade de exibir um grande número de atalhos na mesma área da interface.",
              },
              {
                term: "Medium (padrão)",
                description:
                  "Utilize como tamanho padrão para destacar os principais caminhos de navegação ou funcionalidades relacionadas ao contexto da página.",
              },
              {
                term: "Large",
                description:
                  "Utilize para dar maior destaque a ações estratégicas ou funcionalidades prioritárias, especialmente quando houver espaço disponível para enfatizar sua importância.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ícones">
        <DocRow example={<IconsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use sempre um ícone associado à label para reforço semântico no Tile.",
              "Escolha ícones simples, familiares e semanticamente relacionados à ação.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não remova o ícone do Tile.",
              "Não use ícones confusos ou que conflitem com o assunto do Tile.",
              "Não use ícones diferentes para Tiles com o mesmo propósito em diferentes fluxos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label e transbordo">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize labels curtas e objetivas.",
              "Priorize verbos de ação ou nomes de funcionalidades claras.",
              "Quando necessário, use quebra de linha até 2 linhas.",
              "Se a label não couber em 2 linhas, use truncagem com Tooltip.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize labels com mais de 2 linhas.",
              "Não use quebra de linha no meio de palavras.",
              "Não oculte conteúdo da label sem usar Tooltip.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Comportamento" nos boards. */}
      <DocTopic title="Navegação e ação">
        <DocRow example={<ActionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Utilize Tile para navegação ou execução de ação direta."]}
          />
        </DocRow>
        <DocRow example={<ActionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Tile com comportamento Toggle (ativo/inativo).",
              "Não utilize Tile como substituto de Tabs.",
              "Não utilize como filtro de conteúdo.",
              "Não utilize seleção persistente para indicar estado ativo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Organização em tela">
        <DocRow example={<LayoutDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Tiles geralmente ficam posicionados no topo da página, indicando os principais caminhos de navegação. Nesse caso, agrupe Tiles em uma lista horizontal, com rolagem horizontal.",
              "Alternativamente, o Tile pode ser aplicado em bloco em meio ao conteúdo da página. Nesse caso, agrupe os Tiles em grid.",
            ]}
          />
        </DocRow>
        <DocRow example={<LayoutDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize quebra de linha para Tiles posicionados no topo da página.",
              "Não utilize rolagem horizontal para Tiles posicionados em meio ao conteúdo da página.",
              // Só no APP.
              "Não utilize Grid para um número muito grande de Tiles; prefira agrupamentos menores ou listas com rolagem horizontal.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
