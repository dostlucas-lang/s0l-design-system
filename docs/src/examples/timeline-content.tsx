import { Timeline, TimelineItem } from "@/components/ui/timeline"

// Conteúdo comum dos exemplos da Timeline: o histórico de um relatório. No
// board são eventos de um banco (transferências, análise de crédito, Pix).

export type TimelineEvent = {
  date: string
  title: string
  description?: string
}

/** Do mais recente para o menos recente. */
export const reportEvents: TimelineEvent[] = [
  {
    date: "Março 2026",
    title: "Relatório publicado",
    description: "Versão final enviada para a equipe.",
  },
  {
    date: "Fevereiro 2026",
    title: "Relatório em revisão",
    description: "O documento aguarda a aprovação da equipe.",
  },
  {
    date: "Janeiro 2026",
    title: "Relatório criado",
    description: "Rascunho registrado por Ana Lima.",
  },
]

/** A Timeline real com os eventos, na ordem recebida. */
export function EventsTimeline({
  events,
  className,
}: {
  events: TimelineEvent[]
  className?: string
}) {
  return (
    <Timeline className={className}>
      {events.map((event) => (
        <TimelineItem key={event.date} date={event.date} title={event.title}>
          {event.description}
        </TimelineItem>
      ))}
    </Timeline>
  )
}
