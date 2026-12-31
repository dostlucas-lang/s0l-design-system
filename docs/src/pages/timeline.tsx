import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { TimelineAnatomyExample } from "../examples/timeline-anatomy"
import {
  OrderDoExample,
  OrderDontExample,
  StepperDoExample,
  StepperDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/timeline-guidelines"
import { TimelineAccessibility } from "./timeline-accessibility"

// Textos do board da Timeline no Figma: Documentações DS IB (Rascunho), node
// 919:940. Diferenças:
// - Anatomia: "Badge (opcional)" → "Tag (opcional)", o componente usado.
// - Ordenação: "Não alterne a ordem entre telas similares" saiu (pedido da
//   pessoa).
// - Largura e transbordo: a máxima (560px) é do componente e não está no board
//   (aprovada). A mínima (280px, antes 320px) foi levada ao componente (decisão da pessoa).
//   "description" → "descrição", o nome da parte na Anatomia.
// - Timeline ou Stepper?: "orientado a tarefa, a pessoa usuária precisa" →
//   "em que a pessoa usuária precisa".
// - Maiúsculas depois dos dois-pontos e pontos finais.

export function TimelinePage() {
  return (
    <DocPage
      title="Timeline"
      description="Serve para organizar eventos em ordem cronológica, facilitando a leitura de histórico, progresso ou sequência de ações ao longo do tempo."
      storyTitle="Components/Timeline"
      accessibility={<TimelineAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TimelineAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Linha (Axis)",
                description: "Eixo vertical que conecta os eventos.",
              },
              {
                term: "Marcador (Dot)",
                description: "Ponto que representa cada evento.",
              },
              { term: "Data", description: "Referência temporal do evento." },
              { term: "Título", description: "Resumo principal do evento." },
              {
                term: "Tag (opcional)",
                description:
                  "Destaca status ou relevância (ex.: “Mais recente”).",
              },
              { term: "Descrição", description: "Detalhamento do evento." },
              {
                term: "Ações (opcional)",
                description: "Interações relacionadas ao evento.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ordenação">
        <DocRow example={<OrderDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Organize os eventos sempre em ordem cronológica, do mais recente para o menos recente, ou o contrário.",
            ]}
          />
        </DocRow>
        <DocRow example={<OrderDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não misture eventos fora de ordem."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e transbordo">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Largura mínima: 280px.",
              // Do componente; não está no board.
              "Largura máxima: 560px.",
              "Priorize títulos curtos, que caibam em uma linha. Se necessário, use quebra de linha.",
              "Use quebra de linha para a descrição, quando necessário.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use larguras menores que 280px.",
              // Pedido da pessoa; não está no board.
              "Não use larguras maiores que 560px.",
              "Não use truncagem.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Timeline ou Stepper?">
        <DocRow example={<StepperDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Timeline</strong> para exibir eventos já ocorridos
                ou registros ao longo do tempo, com foco em histórico, contexto
                e leitura retrospectiva.
              </>,
              <>
                Use <strong>Stepper</strong> para representar um fluxo
                estruturado e orientado a tarefa, em que a pessoa usuária
                precisa avançar passo a passo e há estado explícito de progresso
                (atual, concluído, próximo).
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<StepperDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Timeline</strong> quando há necessidade de
                controle de progresso ou validação por etapa.
              </>,
              <>
                Não use <strong>Stepper</strong> para exibir histórico ou
                registros passados, ou quando as etapas não são obrigatórias ou
                não seguem uma ordem específica.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
