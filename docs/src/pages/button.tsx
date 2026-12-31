import { ButtonAccessibility } from "./button-accessibility"
import { ButtonAnatomyExample } from "../examples/button-anatomy"
import {
  ActionListDoExample,
  ActionListDontExample,
  DestructiveDoExample,
  DestructiveDontExample,
  FooterDoExample,
  FooterDontExample,
  FullWidthDoExample,
  FullWidthDontExample,
  IconDoExample,
  IconDontExample,
  IconOnlyDoExample,
  IconOnlyDontExample,
  LabelDoExample,
  LabelDontExample,
  MenuDoExample,
  MenuDontExample,
  MoreActionsDoExample,
  MoreActionsDontExample,
  PrimaryDoExample,
  PrimaryDontExample,
} from "../examples/button-guidelines"
import {
  ButtonLevelExample,
  ButtonSizesExample,
  ButtonStatesExample,
  ButtonStyleExample,
} from "../examples/button-variants"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"

// Textos copiados do board "Documentações DS APP (Rascunho)" no Figma
// (seção Doc, frames "Doc Button"), na ordem em que aparecem no board.

export function ButtonPage() {
  return (
    <DocPage
      title="Button"
      description="Serve para executar uma ação com um clique e comunicar o que acontecerá em seguida."
      storyTitle="Components/Button"
      accessibility={<ButtonAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ButtonAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label",
                description:
                  "Descreve a ação que o botão executa. Deve ser curto, direto e fácil de entender.",
              },
              {
                term: "Ícone",
                description:
                  "Reforça semanticamente o significado da label. Ajuda na identificação rápida da ação. Opcional para botões com label.",
              },
              {
                term: "Contêiner",
                description:
                  "Envolve o botão e define sua forma, espaçamento, cores e comportamento nos diferentes estados",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<ButtonStatesExample />}>
          <TermList
            items={[
              { term: "Default", description: "Pronto para uso" },
              {
                // Não está no board de texto do Figma: o exemplo mostra o
                // Hover como estado 2.
                term: "Hover",
                description: "Quando o cursor está sobre o botão",
              },
              {
                term: "Pressed",
                description: "Quando está sendo clicado ou tocado",
              },
              {
                term: "Disabled",
                description: "Visualmente apagado e não interativo",
              },
              {
                term: "Loading",
                description:
                  "Mostra um Spinner enquanto está processando uma ação",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<ButtonSizesExample />}>
          <TermList
            items={[
              {
                term: "Pequeno",
                description:
                  "Use quando o espaço for muito limitado, como dentro de componentes compactos — por exemplo, em barras de navegação, popovers ou menus de opções.",
              },
              {
                term: "Médio",
                description:
                  "Tamanho padrão. Use sempre que não houver restrição de espaço.",
              },
              {
                // Não está no board de texto do Figma: o exemplo mostra o
                // tamanho Grande como item 3.
                term: "Grande",
                description:
                  "Use para dar mais destaque à ação ou ampliar a área de toque, como em telas com bastante espaço livre ou em rodapés fixos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estilo">
        <DocRow example={<ButtonStyleExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Ação principal associada à identidade da marca.",
              },
              {
                term: "Danger",
                description: "Indica ação destrutiva ou irreversível.",
              },
              {
                term: "Inverse",
                description: "Utilizado sobre fundos escuros ou coloridos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Nível">
        <DocRow example={<ButtonLevelExample />}>
          <TermList
            items={[
              {
                term: "Primary",
                description: "Ação principal da tela ou fluxo.",
              },
              {
                term: "Secondary",
                description:
                  "Ações alternativas relevantes, mas não principais.",
              },
              {
                term: "Ghost",
                description: "Ações discretas em interfaces densas.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Botão primário">
        <DocRow example={<PrimaryDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para destacar a ação principal da tela, que dá continuidade ao fluxo.",
              "Use preferencialmente uma vez por página ou em componentes flutuantes como Bottom Sheet.",
            ]}
          />
        </DocRow>
        <DocRow example={<PrimaryDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use vários botões primários na mesma tela. Isso pode causar confusão sobre o que fazer em seguida.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Pode ser usado para reforçar o significado da ação, no caso de botões com Label.",
              "Pode ser posicionado à esquerda e/ou à direita da Label.",
              "Escolha ícones que transmitam de maneira simples e adequada a ideia da ação.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use ícones para propósitos meramente decorativos.",
              "Não use ícones complexos, ou que não condizem com a ação representada.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Apenas ícone">
        <DocRow example={<IconOnlyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use apenas para ações fáceis de reconhecer, como “Editar” (ícone de lápis) ou “Excluir” (ícone de lixeira).",
            ]}
          />
        </DocRow>
        <DocRow example={<IconOnlyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use apenas ícone quando o público do produto pode ter dificuldade para reconhecer a ação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Labels concisas">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha Labels curtas para que caibam em uma única linha.",
              "Em caso de dúvida, consulte os os presets de botões.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não utilize quebra de linha ou truncagem na Label."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ação destrutiva">
        <DocRow example={<DestructiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para destacar ações que causam perda permanente de dados, ou que têm impacto negativo no sistema ou negócio.",
              "Represente a ação destrutiva como botão primário em Modais de confirmação.",
              "Represente a ação destrutiva como botão ghost em todos os outros casos.",
            ]}
          />
        </DocRow>
        <DocRow example={<DestructiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o botão destrutivo para ações comuns ou sem risco.",
              "Não represente a ação destrutiva como botão ghost em Modais de confirmação.",
              "Não represente a ação destrutiva como botão primário fora de Modais de confirmação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Botão com menu">
        <DocRow example={<MenuDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use um ícone chevron-down à direita quando uma ação principal se desdobra em mais de uma opção.",
              "Quando o botão é clicado, exibe um Menu",
            ]}
          />
        </DocRow>
        <DocRow example={<MenuDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use outros ícones ou posicionamentos para representar esse comportamento.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Botão “mais ações”">
        <DocRow example={<MoreActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Listas de ações podem ser agrupadas em um botão com ícone more-horizontal para economizar espaço em tela.",
              "Quando o botão é clicado, as ações são exibidas em um Dropdown.",
            ]}
          />
        </DocRow>
        <DocRow example={<MoreActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use outros ícones para representar esse comportamento.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Lista de ações">
        <DocRow example={<ActionListDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Em listas alinhadas à direita, os botões são ordenados da direita para a esquerda.",
              "Em listas alinhadas à esquerda (como em formulários), os botões são ordenados da esquerda para a direita.",
              "O botão “Mais ações” fica sempre posicionado à direita.",
            ]}
          />
        </DocRow>
        {/* No Figma este bloco está rotulado "Fazer", mas é o exemplo de
            "Não fazer" (ícone vermelho e texto em negativo). */}
        <DocRow example={<ActionListDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não inverta a ordem dos botões em relação ao alinhamento em listas de ações",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações de rodapé">
        <DocRow example={<FooterDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Para botões no rodapé de páginas ou de componentes (como Bottom Sheet), empilhe os botões de cima para baixo, em largura total.",
              "Alternativamente, quando houver espaço, você pode posicionar os botões lado a lado na seguinte ordem: botão primário no canto direito da tela, seguido de botão secundário à sua esquerda e botão ghost no canto esquerdo da tela.",
              "Utilize os presets Footer Actions (Small) e Footer Actions (Stacked) para aplicar rapidamente o layout correto.",
            ]}
          />
        </DocRow>
        <DocRow example={<FooterDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não altere a ordem dos botões.",
              "Não posicione os botões lado a lado quando o espaço não for suficiente.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura total">
        <DocRow example={<FullWidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Os botões podem se expandir para a preencher a largura total do contêiner pai, mantendo label e ícones centralizados.",
              "Use essa propriedade em telas de Smartphone, preferencialmente dentro de um rodapé fixo, ou em contêineres estreitos, como um rodapé com ações empilhadas.",
            ]}
          />
        </DocRow>
        <DocRow example={<FullWidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não aplique essa propriedade em botões Icon Only."]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
