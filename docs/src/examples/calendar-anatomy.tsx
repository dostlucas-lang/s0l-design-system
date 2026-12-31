import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

import { MonthCalendar } from "./date-picker-content"

// O Calendar sozinho, com as mesmas partes e a mesma posição dos números da
// Anatomia do Date Picker. O Calendar Button (6) aponta para um dia da última
// coluna.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "area-start", target: by("[data-slot=calendar]") },
  { number: 2, kind: "area-start", target: by("[data-slot=calendar-header]") },
  {
    number: 3,
    kind: "end",
    target: by("[data-slot=calendar-header] > :last-child"),
  },
  {
    number: 4,
    kind: "top",
    target: byText("[data-slot=calendar-caption]"),
    above: by("[data-slot=calendar]"),
  },
  { number: 5, kind: "start", target: byText("[data-slot=calendar] th") },
  { number: 6, kind: "end", target: by("[data-day='2026-01-17'] button") },
  { number: 7, kind: "start", target: by("[data-slot=calendar-today]") },
]

export function CalendarAnatomyExample() {
  return (
    <Example label="Anatomia do Calendar de janeiro de 2026: 1. Container, a área em volta de tudo, sem fundo; 2. Header, a faixa de cima; 3. Previous / Next Buttons, as setas nas pontas do Header; 4. Header Button, Janeiro 2026, no meio do Header; 5. Weekdays Label, as letras D S T Q Q S S; 6. Calendar Button, cada dia da grade, como o 17; 7. Today's Indicator, o ponto embaixo do dia 16, selecionado">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-10 pl-12"
      >
        <MonthCalendar />
      </AnatomyCallouts>
    </Example>
  )
}
