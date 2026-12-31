import { CalendarClickLoop, type CalendarKey } from "./calendar-click-loop"
import { MonthCalendar, StaticPanel } from "./date-picker-content"

// Seleção de mês e ano, animado (pedido da pessoa, no lugar do fluxo
// desenhado no board). O Calendar real de dias, no painel parado do Date
// Picker (ou sozinho, na página do Calendar), recebe os cliques do
// `CalendarClickLoop`.
//
// O ciclo mostra as duas regras do texto:
// 1. o Header Button três vezes: dia → mês → ano → dia (janeiro de 2026);
// 2. o Header Button duas vezes (mês, ano), 2025 (volta para a visualização
//    de mês) e Jun (volta para a de dia): junho de 2025, sem passar mês a
//    mês pelas setas;
// 3. o caminho de volta, do mesmo jeito: Header Button duas vezes, 2026 e
//    Jan. O ciclo termina em janeiro de 2026, onde começou.
// Junho de 2025 e janeiro de 2026 têm 5 semanas: o painel de dias tem a
// mesma altura nos dois.

const sequence: CalendarKey[] = [
  "caption",
  "caption",
  "caption",
  "caption",
  "caption",
  "item-2025",
  "item-Jun",
  "caption",
  "caption",
  "item-2026",
  "item-Jan",
]

// Depois de voltar ao dia (a 3ª legenda) e em junho.
const pauses = [2, 6]

export function DatePickerMonthYearDemo({
  panel = true,
}: {
  /** O painel do Date Picker em volta. Sem ele, só o Calendar. */
  panel?: boolean
}) {
  return (
    <CalendarClickLoop sequence={sequence} pauses={pauses}>
      {panel ? (
        <StaticPanel>
          <MonthCalendar />
        </StaticPanel>
      ) : (
        <MonthCalendar />
      )}
    </CalendarClickLoop>
  )
}
