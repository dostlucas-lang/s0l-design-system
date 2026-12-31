import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { TabsAnatomyExample } from "../examples/tabs-anatomy"
import {
  IconDoExample,
  IconDontExample,
  NestingDoExample,
  NestingDontExample,
  OverflowDoExample,
  OverflowDontExample,
  StepperDoExample,
  StepperDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/tabs-guidelines"
import { TabsLevelExample, TabsStatesExample } from "../examples/tabs-variants"
import { TabsAccessibility } from "./tabs-accessibility"

// Textos dos boards das Tabs no Figma: Documentações DS IB (Rascunho), node
// 62:45648, e Documentações DS APP (Rascunho), node 2240:2264, quase iguais.
// Nível e Aninhamento só existem no IB (o APP não tem o Secondary). Diferenças:
// - Anatomia: "Área de conteúdo" não está nos boards; texto escrito e aprovado.
// - Nível: "principal da tela ou fluxo" e "alternativa relevante, mas não
//   principal", copiados do Button, viraram textos de navegação (aprovados).
// - "tab" e "tabs", quando são os itens do componente → "aba" e "abas", como na
//   Anatomia e nos Estados. "Tabs" ficou para o componente.
// - Aninhamento: "tabs secundárias" → "Tabs Secondary", o nome da prop.
// - Transbordo: "Não esconda tabs sem alternativa de acesso", só do IB, saiu a
//   pedido da pessoa.
// - "ex:" → "ex.:" e pontos finais.

export function TabsPage() {
  return (
    <DocPage
      title="Tabs"
      description="Serve para organizar o conteúdo em seções e permitir a navegação entre elas."
      storyTitle="Components/Tabs"
      accessibility={<TabsAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TabsAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Tab item",
                description:
                  "Elemento interativo que alterna o conteúdo exibido.",
              },
              {
                term: "Label",
                description: "Texto que descreve o conteúdo da aba.",
              },
              {
                term: "Icon (opcional)",
                description: "Elemento visual que auxilia na identificação.",
              },
              {
                term: "Badge (opcional)",
                description:
                  "Indicador de status ou quantidade (ex.: notificações).",
              },
              {
                term: "Indicador ativo",
                description:
                  "Elemento visual que destaca a aba selecionada (linha, cor ou fundo).",
              },
              {
                term: "Área de conteúdo",
                description: "Região que exibe o conteúdo da aba selecionada.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<TabsStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Estado padrão, disponível para interação.",
              },
              {
                term: "Hover",
                description:
                  "Indica que a aba é interativa ao passar o cursor.",
              },
              { term: "Active", description: "Aba atualmente selecionada." },
              {
                term: "Focus",
                description: "Estado de foco para navegação por teclado.",
              },
              {
                term: "Disabled",
                description: "Aba indisponível para interação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Nível">
        <DocRow example={<TabsLevelExample />}>
          <TermList
            items={[
              {
                term: "Primary",
                description: "Navegação principal da tela ou fluxo.",
              },
              {
                term: "Secondary",
                description:
                  "Segundo nível de navegação, dentro de uma aba Primary.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Priorize labels curtas e objetivas.",
              "A largura da aba acompanha a label até 200px.",
              "Use truncagem na label quando a largura máxima for atingida.",
              "Utilize Tooltip para exibir o conteúdo completo.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use quebra de linha na label.",
              "Não use abas com largura maior que 200px.",
              "Não omita o conteúdo completo sem alternativa (ex.: Tooltip).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando o espaço em tela não for suficiente para exibir todas as abas, use scroll horizontal.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não quebre as abas em múltiplas linhas.",
              "Não reduza demais a largura para caber todas na tela.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Opcionalmente, você pode usar ícones para reforço semântico das abas.",
              "Mantenha consistência em todas as abas do grupo (todas com ou todas sem ícone).",
              "Priorize ícones familiares e semanticamente claros.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não misture abas com e sem ícone no mesmo grupo."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Aninhamento">
        <DocRow example={<NestingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Tabs Secondary quando precisar de um segundo nível de Tabs.",
            ]}
          />
        </DocRow>
        <DocRow example={<NestingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Tabs dentro de Tabs quando tiverem a mesma hierarquia.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tabs ou Stepper?">
        <DocRow example={<StepperDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Tabs</strong> quando o usuário puder navegar
                livremente entre conteúdos independentes.
              </>,
              <>
                Use <strong>Stepper</strong> quando houver um fluxo sequencial
                com etapas que devem ser seguidas em ordem.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<StepperDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Tabs</strong> para representar progresso ou
                etapas de um processo.
              </>,
              <>
                Não use <strong>Tabs</strong> quando a conclusão de uma etapa
                depende da anterior.
              </>,
              <>
                Não use <strong>Stepper</strong> para conteúdos que não possuem
                ordem obrigatória.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
