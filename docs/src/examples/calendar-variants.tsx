import type { ReactNode } from "react"

import { Calendar } from "@/components/ui/calendar"

import { AnnotationNumber, Example } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"

import { MONTH, MonthCalendar, RANGE } from "./date-picker-content"

// Tipos, Dias de outros meses e Mobile: as propriedades do Calendar. Os
// Estados do Calendar Button são o exemplo da página do Date Picker.
// Os itens são largos: o número fica em cima, a 24px, e cada calendário é
// reduzido sozinho quando não cabe (em geral, só o Range).

function NumberedCalendars({ items }: { items: ReactNode[] }) {
  return (
    <div className="flex w-full flex-col gap-10">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-6">
          <AnnotationNumber number={index + 1} />
          <FitWidth>{item}</FitWidth>
        </div>
      ))}
    </div>
  )
}

export function CalendarTypesExample() {
  return (
    <Example label="Tipos do Calendar, um embaixo do outro: 1. Day, janeiro de 2026 com o dia 16 selecionado; 2. Month, os 12 meses de 2026 com Jan selecionado; 3. Year, os anos de 2019 a 2030 com 2026 selecionado; 4. Range, janeiro e fevereiro de 2026 lado a lado, com o intervalo de 16/01 a 13/02 preenchido">
      <NumberedCalendars
        items={[
          <MonthCalendar key="day" />,
          <Calendar
            key="month"
            type="month"
            defaultMonth={MONTH}
            selected={MONTH}
          />,
          <Calendar
            key="year"
            type="year"
            defaultMonth={MONTH}
            selected={MONTH}
          />,
          <MonthCalendar key="range" range selected={RANGE} />,
        ]}
      />
    </Example>
  )
}

export function CalendarOutsideDaysExample() {
  return (
    <Example label="Dias de outros meses em janeiro de 2026: 1. Visíveis, com os últimos dias de dezembro e os primeiros de fevereiro apagados; 2. Ocultos, com esses lugares vazios">
      <NumberedCalendars
        items={[
          <MonthCalendar key="visible" />,
          <MonthCalendar key="hidden" showOutsideDays={false} />,
        ]}
      />
    </Example>
  )
}

// O Range mostra as duas diferenças: a largura e a quantidade de meses. O
// Mobile ocupa um contêiner de 360px, sem fundo, como o próprio Calendar.
export function CalendarMobileExample() {
  return (
    <Example label="O mesmo intervalo, de 16/01 a 13/02 de 2026, em duas telas: 1. Desktop, janeiro e fevereiro lado a lado, com a largura fixa; 2. Mobile, uma área de 360px só com janeiro, que ocupa a largura toda, com o intervalo preenchido do dia 16 ao 31">
      <NumberedCalendars
        items={[
          <MonthCalendar key="desktop" range selected={RANGE} />,
          <div key="mobile" className="w-90">
            <MonthCalendar range mobile selected={RANGE} />
          </div>,
        ]}
      />
    </Example>
  )
}
