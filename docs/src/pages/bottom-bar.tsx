import { BottomBarAnatomyExample } from "../examples/bottom-bar-anatomy"
import {
  ActiveDoExample,
  ActiveDontExample,
  BadgeDoExample,
  BadgeDontExample,
  BarOrTabsDoExample,
  BarOrTabsDontExample,
  DisplayDoExample,
  DisplayDontExample,
  ItemsDoExample,
  ItemsDontExample,
  LabelDoExample,
  LabelDontExample,
  NavigationCautionExample,
  NavigationDoExample,
  NavigationDontExample,
  PositionDoExample,
  PositionDontExample,
} from "../examples/bottom-bar-guidelines"
import { BottomBarStatesExample } from "../examples/bottom-bar-variants"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { BottomBarAccessibility } from "./bottom-bar-accessibility"

// A Bottom Bar não tem board de documentação no Figma. Os textos foram
// escritos a partir do componente, das práticas de navegação em aplicativos e
// das convenções das outras páginas, e aprovados pela pessoa. A descrição é a
// da story.
// - Quantidade de itens: de 2 a 4, como no Figma do componente (Items). O
//   código aceita mais itens, que dividem a largura.
// - Posicionamento: o componente desenha só a barra; fixar na tela e deixar o
//   espaço no fim do conteúdo é de quem usa. Os 16px são os do Toast.
// - Badge: a regra "Não use textos no Badge; use só números." saiu, com o
//   exemplo (pedido da pessoa).
// - Sem documento de acessibilidade: a aba fica em construção.

export function BottomBarPage() {
  return (
    <DocPage
      title="Bottom Bar"
      description="Serve para navegar entre as principais seções da aplicação por meio de uma barra na parte inferior da tela."
      storyTitle="Components/Bottom Bar"
      accessibility={<BottomBarAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<BottomBarAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Agrupa os itens e flutua sobre o conteúdo da tela.",
              },
              {
                term: "Item",
                description: "Leva a uma seção principal da aplicação.",
              },
              { term: "Icon", description: "Reforça o significado do item." },
              { term: "Label", description: "Nome curto da seção." },
              {
                term: "Badge (opcional)",
                description:
                  "Quantidade de novidades na seção (ex.: mensagens não lidas).",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<BottomBarStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Item disponível para interação.",
              },
              {
                term: "Pressed",
                description: "Resposta ao passar o cursor ou tocar no item.",
              },
              { term: "Active", description: "Item da seção atual." },
              {
                term: "Focus",
                description: "Item em foco na navegação por teclado.",
              },
              {
                term: "Disabled",
                description: "Item indisponível para interação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de itens">
        <DocRow example={<ItemsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use de 2 a 4 itens, um para cada seção principal.",
              "Mantenha os mesmos itens, na mesma ordem, em todas as telas.",
              "Com mais de 4 seções, reúna as menos usadas em um item “Mais”.",
            ]}
          />
        </DocRow>
        <DocRow example={<ItemsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use mais de 4 itens.",
              "Não use a Bottom Bar com um único item.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label e ícone">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use labels curtas, de preferência com uma palavra.",
              "Use ícones familiares e diferentes entre si.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use labels longas, que são cortadas com reticências.",
              "Não use só o ícone, sem label.",
              "Não repita o mesmo ícone em itens diferentes.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Item ativo">
        <DocRow example={<ActiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha sempre um item ativo, o da seção atual.",
              "Mantenha o item ativo também nas páginas internas da seção.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe a barra sem item ativo.",
              "Não ative mais de um item ao mesmo tempo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Navegação e ação">
        <DocRow example={<NavigationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList items={["Abra a seção assim que o item for tocado."]} />
        </DocRow>
        <DocRow example={<NavigationCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Evite itens Disabled: prefira abrir a seção e explicar por que ela está indisponível.",
            ]}
          />
        </DocRow>
        <DocRow example={<NavigationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use itens para executar ações (ex.: Exportar, Excluir).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Badge">
        <DocRow example={<BadgeDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Badge para novidades que pedem atenção.",
              "Remova o Badge quando a pessoa abrir a seção.",
            ]}
          />
        </DocRow>
        <DocRow example={<BadgeDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use Badge em todos os itens."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Fixe a Bottom Bar na parte inferior central da tela, com 16px de margem.",
              "Mantenha a barra visível durante a rolagem.",
              "Deixe um espaço no fim do conteúdo, para a barra não cobrir o último item.",
              "Mostre os Toasts 16px acima da barra.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não posicione a barra no topo ou no meio do conteúdo.",
              "Não deixe a barra cobrir o fim do conteúdo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Exibição">
        <DocRow example={<DisplayDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use a Bottom Bar em telas pequenas.",
              "Oculte a barra em fluxos com começo, meio e fim (ex.: cadastro).",
            ]}
          />
        </DocRow>
        <DocRow example={<DisplayDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use a Bottom Bar em telas grandes; prefira uma navegação no topo ou na lateral.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Bottom Bar ou Tabs?">
        <DocRow example={<BarOrTabsDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Bottom Bar</strong> quando:
          </p>
          <BulletList
            items={[
              "A navegação for entre as seções principais da aplicação.",
              "As opções precisarem ficar acessíveis em várias telas.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Tabs</strong> quando:
          </p>
          <BulletList
            items={[
              "Os conteúdos forem relacionados e da mesma página.",
              "A troca não mudar a seção da aplicação.",
            ]}
          />
        </DocRow>
        <DocRow example={<BarOrTabsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Bottom Bar para alternar conteúdos de uma mesma página.",
              "Não use Tabs como navegação principal da aplicação.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
