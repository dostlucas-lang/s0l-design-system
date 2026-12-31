import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

import { DatePicker } from "@/components/ui/date-picker"

import {
  DAY,
  DateField,
  MonthCalendar,
  PanelFooter,
  StaticPanel,
} from "./date-picker-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Date Picker (node
// 283:32174). Dois diagramas, como no board: o painel aberto embaixo do
// campo e o Input Date sozinho. Os números do painel ficam numa coluna à
// esquerda, menos o Previous / Next e o Calendar (à direita) e o Header
// Button (em cima, acima do campo). O Input Date ganhou o Icon (aprovado),
// que o board não mostra.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const panelCallouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=input-text-field]") },
  { number: 2, kind: "start", target: by("[data-slot=date-picker-content]") },
  { number: 3, kind: "area-start", target: by("[data-slot=calendar-header]") },
  {
    number: 4,
    kind: "end",
    target: by("[data-slot=calendar-header] > :last-child"),
  },
  {
    number: 5,
    kind: "top",
    target: byText("[data-slot=calendar-caption]"),
    above: by("[data-slot=input-text]"),
  },
  { number: 6, kind: "area-end", target: by("[data-slot=calendar] table") },
  { number: 7, kind: "start", target: byText("[data-slot=calendar] th") },
  { number: 8, kind: "start", target: by("[data-slot=calendar-today]") },
  {
    number: 9,
    kind: "area-start",
    target: by("[data-slot=date-picker-footer]"),
  },
]

const fieldCallouts: Callout[] = [
  { number: 1, kind: "start", target: by("[data-slot=input-text-icon]") },
  { number: 2, kind: "start", target: byText("[data-slot=input-text] label") },
  {
    number: 3,
    kind: "top",
    target: by("[data-slot=input-text-field] input"),
    above: by("[data-slot=input-text]"),
  },
  {
    number: 4,
    kind: "top",
    target: by("[data-slot=input-clear]"),
    above: by("[data-slot=input-text]"),
  },
  {
    number: 5,
    kind: "top",
    target: by("[data-slot=date-picker-trigger]"),
    above: by("[data-slot=input-text]"),
  },
  { number: 6, kind: "start", target: byText("[data-slot=input-help]") },
]

// Um intervalo dentro de um mês, com um campo e um calendário só: o footer só
// existe no intervalo de datas.
const WEEK = { from: DAY, to: new Date(2026, 0, 22) }

export function DatePickerPanelAnatomyExample() {
  return (
    <Example label="Anatomia do Date Picker aberto: 1. Trigger, o campo Período com 16/01/2026 – 22/01/2026; 2. Container, o painel flutuante logo abaixo do campo; 3. Header, a faixa de cima do painel; 4. Previous / Next Buttons, as setas nas pontas do Header; 5. Header Button, Janeiro 2026, no meio do Header; 6. Calendar, a grade com os dias da semana e os dias do mês; 7. Weekdays Label, as letras D S T Q Q S S; 8. Today's Indicator, o ponto embaixo do dia 16, o início do intervalo; 9. Footer, com os botões Cancelar e Aplicar">
      <AnatomyCallouts
        callouts={panelCallouts}
        startColumn
        className="w-max pt-14 pr-10 pl-12"
      >
        <div className="flex w-max flex-col items-start gap-3">
          <DatePicker range singleField defaultValue={WEEK} />
          <StaticPanel>
            {/* `mobile` mostra um mês só; a largura é a do painel de um mês. */}
            <MonthCalendar range mobile selected={WEEK} />
            <PanelFooter />
          </StaticPanel>
        </div>
      </AnatomyCallouts>
    </Example>
  )
}

export function DatePickerFieldAnatomyExample() {
  return (
    <Example label="Anatomia do Input Date: 1. Icon, o ícone de calendário no início do campo; 2. Label, Data, em cima do campo; 3. Value, a data 16/01/2026; 4. Clear Button, o X perto do fim do campo; 5. Menu Button, o botão de calendário no fim do campo; 6. Text Help, o texto de apoio embaixo do campo">
      <AnatomyCallouts
        callouts={fieldCallouts}
        startColumn
        className="w-max pt-14 pl-14"
      >
        {/* O input com a largura do texto (field-sizing), para o 3 apontar a data, não o meio do campo. Visualmente igual. */}
        <DateField
          icon
          defaultValue={DAY}
          helpText="Text Help"
          className="[&_input]:[field-sizing:content] [&_input]:w-auto"
        />
      </AnatomyCallouts>
    </Example>
  )
}
