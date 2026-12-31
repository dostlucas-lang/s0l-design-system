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
  StepperHorizontalAnatomyExample,
  StepperSimpleAnatomyExample,
  StepperVerticalAnatomyExample,
} from "../examples/stepper-anatomy"
import {
  LabelDoExample,
  LabelDontExample,
  ProgressBarDoExample,
  ProgressBarDontExample,
  ProgressionDoExample,
  ProgressionDontExample,
  StepsOverflowDoExample,
  StepsOverflowDontExample,
  TabsDoExample,
  TabsDontExample,
  WritingCautionExample,
  WritingDoExample,
  WritingDontExample,
} from "../examples/stepper-guidelines"
import {
  StepperStatesExample,
  StepperTypesExample,
} from "../examples/stepper-variants"
import { StepperAccessibility } from "./stepper-accessibility"

// Textos dos boards do Stepper no Figma: Documentações DS IB (Rascunho), node
// 891:8594, e Documentações DS APP (Rascunho), node 2405:19247, copiados
// literalmente. O IB documenta o Horizontal com labels; o APP, o Vertical e o
// Simple. Diferenças:
// - Anatomia: uma subseção para cada tipo (pedido da pessoa), com a numeração
//   contínua. "Chevron (Accordion)" não está nos boards; o texto é o
//   do Indicator da página do Accordion.
// - Tipos (só no APP): o "Horizontal" do board é o Simple do componente, e o
//   texto foi para ele. O do Horizontal foi escrito e aprovado.
// - "Comportamento" → "Progressão entre etapas", título específico.
// - Escrita: "Escrita e transbordo" no APP; o transbordo da label tem o próprio
//   tópico, do IB. "Não use labels longas, que exijam quebra de linha ou
//   truncagem." virou Cuidado, porque o IB permite 2 linhas (aprovado).
// - "Largura e transbordo de label" → "da label".
// - Transbordo de steps: "use rolagem horizontal" → "use o tipo Simple ou
//   Vertical", como o componente orienta (decisão da pessoa).
// - Pontos finais.

export function StepperPage() {
  return (
    <DocPage
      title="Stepper"
      description="Serve para indicar o progresso de um fluxo dividido em etapas sequenciais, ajudando a entender a posição atual e o que falta concluir."
      storyTitle="Components/Stepper"
      accessibility={<StepperAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<StepperHorizontalAnatomyExample />}>
          <RowLabel>Horizontal</RowLabel>
          <TermList
            items={[
              {
                term: "Step",
                description: "Representa uma etapa individual do fluxo.",
              },
              { term: "Indicator", description: "Indica o status da etapa." },
              {
                term: "Label",
                description: "Descreve o conteúdo ou objetivo da etapa.",
              },
              {
                term: "Connector",
                description: "Conecta os steps, indicando continuidade.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<StepperVerticalAnatomyExample />}>
          <RowLabel>Vertical</RowLabel>
          <TermList
            start={5}
            items={[
              {
                term: "Step",
                description: "Representa uma etapa individual do fluxo.",
              },
              { term: "Indicator", description: "Indica o status da etapa." },
              {
                term: "Label",
                description: "Descreve o conteúdo ou objetivo da etapa.",
              },
              {
                term: "Connector",
                description: "Conecta os steps, indicando continuidade.",
              },
              {
                term: "Description (opcional)",
                description: "Fornece contexto adicional ou orientações.",
              },
              {
                term: "Chevron (Accordion)",
                description: "Indica o estado (expandido/recolhido).",
              },
              {
                term: "Área de conteúdo (Accordion)",
                description:
                  "Região expansível que contém formulários, informações ou ações relacionadas à etapa.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<StepperSimpleAnatomyExample />}>
          <RowLabel>Simple</RowLabel>
          <TermList
            start={12}
            items={[
              {
                term: "Progress Indicator",
                description:
                  "Representa visualmente a proporção concluída do fluxo.",
              },
              { term: "Label", description: "Informa a etapa atual." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<StepperStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Etapa disponível, ainda não iniciada.",
              },
              { term: "Active", description: "Etapa atual em andamento." },
              { term: "Success", description: "Etapa concluída com sucesso." },
              {
                term: "Disabled",
                description: "Etapa indisponível ou bloqueada.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<StepperTypesExample />}>
          <TermList
            items={[
              {
                term: "Horizontal",
                description:
                  "Exibe todas as etapas em linha, com label. Ideal para: 2 a 5 etapas, telas largas, fluxos sem descrição.",
              },
              {
                term: "Vertical",
                description:
                  "Exibe todas as etapas simultaneamente. Ideal para: fluxos detalhados, processos com orientação, etapas com descrição.",
              },
              {
                term: "Vertical com Accordion",
                description:
                  "Permite expandir o conteúdo de cada etapa. Ideal para: formulários, configurações, onboarding, fluxos longos.",
              },
              {
                term: "Simple",
                description:
                  "Exibe apenas o progresso do fluxo. Ideal para: 2 a 5 etapas, fluxos simples ou espaço reduzido.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Progressão entre etapas">
        <DocRow example={<ProgressionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Uma etapa só pode ser acessada depois que a anterior for concluída.",
              "A etapa atual é destacada com status Active.",
              "Etapas concluídas são marcadas com status Success.",
            ]}
          />
        </DocRow>
        <DocRow example={<ProgressionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita a navegação livre entre etapas sem que as etapas anteriores sejam concluídas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e transbordo da label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Priorize labels curtas e diretas.",
              "Largura máxima de label: 200px.",
              "Use quebra de linha até no máximo 2 linhas.",
              "A partir de 2 linhas use truncagem, com Tooltip.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use a largura maior do que o valor recomendado.",
              "Não use labels que ocupem mais de 2 linhas.",
              "Não oculte conteúdo da label sem oferecer uma alternativa.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Escrita">
        <DocRow example={<WritingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Para a label, utilize verbos ou substantivos curtos.",
              "Para a description, use quebra de linha.",
            ]}
          />
        </DocRow>
        <DocRow example={<WritingCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Evite labels longas, que exijam quebra de linha ou truncagem.",
            ]}
          />
        </DocRow>
        <DocRow example={<WritingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture labels com substantivos e ações.",
              "Não descreva instruções dentro da label.",
              "Não use truncagem na description.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo de steps">
        <DocRow example={<StepsOverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando a largura do Stepper exceder a largura disponível em tela, use o tipo Simple ou Vertical.",
            ]}
          />
        </DocRow>
        <DocRow example={<StepsOverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não quebre o Stepper em mais de uma linha."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Stepper ou Tabs?">
        <DocRow example={<TabsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Stepper</strong> quando houver um fluxo sequencial
                com ordem definida.
              </>,
              <>
                Use <strong>Tabs</strong> quando for possível navegar livremente
                entre seções.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TabsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Stepper</strong> para navegação não linear.
              </>,
              <>
                Não use <strong>Tabs</strong> para indicar progresso.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Stepper ou Progress Bar?">
        <DocRow example={<ProgressBarDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Stepper</strong> quando for importante mostrar
                etapas específicas.
              </>,
              <>
                Use <strong>Progress Bar</strong> quando o progresso for
                contínuo, com grande número de etapas ou sem etapas claras.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ProgressBarDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Stepper</strong> quando houver um grande número
                de etapas.
              </>,
              <>
                Não use <strong>Progress Bar</strong> quando o usuário precisa
                entender o que vem a seguir.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
