import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { usePrefersReducedMotion } from "../layout/motion"

import { CalendarClickLoop, type CalendarKey } from "./calendar-click-loop"
import { MonthCalendar, RANGE } from "./date-picker-content"

// Intervalo de datas do Calendar, animado: o Range real recebe os cliques.
//
// O ciclo mostra as regras do texto, com 16/01 e 13/02 de 2026:
// 1. 16/01 e 13/02: o intervalo em dois cliques (início → fim);
// 2. 13/02 de novo: o intervalo de 1 dia. Mais um clique o desmarca;
// 3. 13/02 e 16/01: o segundo clique é anterior ao primeiro, e o intervalo se
//    reorganiza. Dois cliques em 16/01 desmarcam tudo, e o ciclo termina
//    vazio, onde começou.
// Com movimento reduzido, o intervalo completo, parado.

const start: CalendarKey = "day-2026-01-16"
const end: CalendarKey = "day-2026-02-13"

const sequence = [start, end, end, end, end, start, start, start]

// Com o intervalo completo (1 e 5) e com o de 1 dia (2).
const pauses = [1, 2, 5]

export function CalendarRangeDemo() {
  const reduced = usePrefersReducedMotion()
  const [range, setRange] = useState<DateRange | undefined>()
  return (
    <CalendarClickLoop sequence={sequence} pauses={pauses}>
      <MonthCalendar
        range
        selected={reduced ? RANGE : range}
        onSelect={setRange}
      />
    </CalendarClickLoop>
  )
}
