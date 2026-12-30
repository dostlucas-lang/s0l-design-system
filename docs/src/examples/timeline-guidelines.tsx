import { Stepper } from "@/components/ui/stepper"

import { Example, Scenario } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { WidthMeasurement } from "../layout/schematic"
import { steps } from "./stepper-content"
import {
  EventsTimeline,
  reportEvents,
  type TimelineEvent,
} from "./timeline-content"

// Regras de uso da Timeline. Figma: Documentações DS IB (Rascunho), node
// 919:940.

const [published, inReview, created] = reportEvents

// Ordenação (node 1289:2611) --------------------------------------------------

export function OrderDoExample() {
  return (
    <Example
      kind="do"
      label="A mesma Timeline nas duas ordens. Do mais recente para o menos recente: Relatório publicado, em março de 2026; Relatório em revisão, em fevereiro; Relatório criado, em janeiro. Do menos recente para o mais recente: janeiro, fevereiro e março"
    >
      <div className="flex w-95 flex-col gap-10">
        <Scenario title="Mais recente → menos recente">
          <EventsTimeline events={reportEvents} />
        </Scenario>
        <Scenario title="Menos recente → mais recente">
          <EventsTimeline events={[...reportEvents].reverse()} />
        </Scenario>
      </div>
    </Example>
  )
}

export function OrderDontExample() {
  return (
    <Example
      kind="dont"
      label="A Timeline com os eventos fora de ordem: Relatório publicado, em março de 2026; Relatório criado, em janeiro; Relatório em revisão, em fevereiro"
    >
      <div className="w-95">
        <EventsTimeline events={[published, created, inReview]} />
      </div>
    </Example>
  )
}

// Largura e transbordo (node 1289:2993) ---------------------------------------
// O board só tem a mínima; a máxima é a do componente (560px). O título quebra
// linha na mínima e cabe em uma linha na máxima.

const longEvent: TimelineEvent[] = [
  {
    date: "Fevereiro 2026",
    title: "Relatório de desempenho da equipe publicado",
    description:
      "Versão final do relatório trimestral, com os resultados de cada projeto e os próximos passos da equipe, enviada para todas as pessoas envolvidas.",
  },
]

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="A mesma Timeline em duas larguras. Mínima, 320px: o título quebra em duas linhas e a descrição, em várias. Máxima, 560px: o título cabe em uma linha e a descrição, em duas"
    >
      <div className="flex w-100 flex-col gap-10">
        <div className="mx-auto flex w-80 flex-col gap-6">
          <WidthMeasurement label="Mín: 320px" />
          <EventsTimeline events={longEvent} />
        </div>
        <div className="flex flex-col gap-6">
          <WidthMeasurement label="Máx: 560px" />
          <FitWidth>
            <EventsTimeline events={longEvent} className="w-140" />
          </FitWidth>
        </div>
      </div>
    </Example>
  )
}

// O componente impede os erros: aqui, o mínimo e o máximo saem e a truncagem
// entra por classe. A largura acima da máxima não está no board (pedido da
// pessoa).
export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de largura da mesma Timeline. Menos de 320px: o título e a descrição cortados com reticências em uma linha. Mais de 560px: a Timeline larga demais, com linhas de texto muito longas"
    >
      <div className="flex w-100 flex-col gap-10">
        <div className="mx-auto flex w-70 flex-col gap-6">
          <WidthMeasurement label="< 320px" />
          <EventsTimeline
            events={longEvent}
            className="min-w-0 [&_[data-slot=timeline-description]]:truncate [&_[data-slot=timeline-title]]:truncate"
          />
        </div>
        <div className="flex flex-col gap-6">
          <WidthMeasurement label="> 560px" />
          <FitWidth>
            <EventsTimeline events={longEvent} className="w-160 max-w-none" />
          </FitWidth>
        </div>
      </div>
    </Example>
  )
}

// Timeline ou Stepper? (node 1289:3269) ---------------------------------------
// O Stepper é o da página dele: a criação de um projeto.

const projectEvents: TimelineEvent[] = [
  {
    date: "Março 2026",
    title: "Projeto publicado",
    description:
      "O projeto foi revisado e publicado. As tarefas já estão disponíveis para toda a equipe.",
  },
  {
    date: "Fevereiro 2026",
    title: "Equipe definida",
    description:
      "As pessoas convidadas aceitaram participar, e os papéis de cada uma foram definidos.",
  },
  {
    date: "Janeiro 2026",
    title: "Projeto criado",
    description: "O projeto foi criado com o nome, o prazo e o objetivo.",
  },
]

export function StepperDoExample() {
  return (
    <Example
      kind="do"
      label="Timeline: o histórico de um projeto, com Projeto publicado em março de 2026, Equipe definida em fevereiro e Projeto criado em janeiro. Stepper: as etapas Detalhes, concluída, Equipe, ativa, e Revisão, não iniciada"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Timeline">
          <EventsTimeline events={projectEvents} />
        </Scenario>
        <Scenario title="Stepper">
          <Stepper steps={steps} currentStep={2} />
        </Scenario>
      </div>
    </Example>
  )
}

export function StepperDontExample() {
  return (
    <Example
      kind="dont"
      label="Timeline usada como Stepper: as etapas Revisão, Equipe e Detalhes como eventos, só com a data e o nome, sem mostrar qual foi concluída. Stepper usado como Timeline: os registros Criado, Revisado e Publicado como etapas, com a primeira concluída e a segunda ativa"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Timeline usada como Stepper">
          <EventsTimeline
            events={[
              { date: "Março 2026", title: "Revisão" },
              { date: "Fevereiro 2026", title: "Equipe" },
              { date: "Janeiro 2026", title: "Detalhes" },
            ]}
          />
        </Scenario>
        <Scenario title="Stepper usado como Timeline">
          <Stepper
            steps={[
              { label: "Criado" },
              { label: "Revisado" },
              { label: "Publicado" },
            ]}
            currentStep={2}
          />
        </Scenario>
      </div>
    </Example>
  )
}
