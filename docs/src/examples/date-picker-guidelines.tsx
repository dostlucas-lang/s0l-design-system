import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Calendar04Icon } from "@hugeicons/core-free-icons"
import type { DayButtonProps } from "react-day-picker"

import { CalendarDayButton } from "@/components/ui/calendar"
import { DatePicker } from "@/components/ui/date-picker"
import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { InputText } from "@/components/ui/input-text"

import { Example } from "../layout/doc"
import { screenScale } from "../layout/fit"
import { HeightMeasurement } from "../layout/schematic"

import { Scenario, Scenarios } from "./checkbox-content"
import { DatePickerMonthYearDemo } from "./date-picker-month-year-demo"
import { DatePickerOpenDemo } from "./date-picker-open-demo"
import { DatePickerTriggerDemo } from "./date-picker-trigger-demo"
import {
  DAY,
  DateField,
  DayPanel,
  FieldWithPanel,
  ForceField,
  MonthCalendar,
  PanelFooter,
  PointAt,
  RANGE,
  StaticPanel,
} from "./date-picker-content"

// Figma: Documentações DS IB (Rascunho), regras de uso do Date Picker
// (section 74:20712). Os fluxos desenhados no board (clique → seta com a
// legenda → resultado) viraram animações, a pedido da pessoa.

const calendarIcon = <HugeiconsIcon icon={Calendar04Icon} />

// Abertura e seleção --------------------------------------------------------
// "Comportamento" no board. O calendário abre pelo botão do fim do campo, que
// é o trigger no componente (o campo recebe a digitação). O fluxo desenhado
// no board virou a animação de date-picker-open-demo.tsx.

export function OpenDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Date Picker: a mão clica no botão de calendário do campo Data vazio e o painel abre embaixo; clica no dia 16, o painel fecha e o campo mostra 16/01/2026; clica no X e o campo fica vazio; clica no campo e digita 16012026, que aparece como 16/01/2026; clica no X de novo, e o ciclo recomeça"
    >
      <DatePickerOpenDemo />
    </Example>
  )
}

export function OpenDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Só digitação: um campo Data com 16/01/2026 sendo editado, sem o botão de calendário. Só seleção no menu: um campo Data vazio, com o texto Selecione uma data e o botão de calendário, e o painel aberto embaixo, sem como digitar"
    >
      <Scenarios>
        <Scenario title="Só digitação">
          <ForceField state="focus-within">
            <InputText
              label="Data"
              defaultValue="16/01/2026"
              className="w-60"
            />
          </ForceField>
        </Scenario>
        <Scenario title="Só seleção no menu">
          <div className="flex w-max flex-col items-start gap-3">
            <InputText
              label="Data"
              placeholder="Selecione uma data"
              className="w-60"
              action={
                <InputAction aria-label="Abrir calendário">
                  {calendarIcon}
                </InputAction>
              }
            />
            <DayPanel calendar={{ selected: undefined }} />
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Seleção de mês e ano -------------------------------------------------------
// O fluxo desenhado no board virou a animação de
// date-picker-month-year-demo.tsx.

export function MonthYearDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Calendar de janeiro de 2026: a mão clica no Header Button três vezes, e o painel passa para os meses de 2026, para os anos de 2019 a 2030 e volta para os dias. Depois clica no Header Button duas vezes, em 2025, e o painel volta para os meses de 2025, e em Jun, e o painel mostra os dias de junho de 2025. Por fim, volta do mesmo jeito para janeiro de 2026"
    >
      <DatePickerMonthYearDemo />
    </Example>
  )
}

export function MonthYearDontExample() {
  return (
    <Example
      kind="dont"
      label="O painel de janeiro de 1986, com o dia 16 selecionado, e a mão clicando na seta de mês anterior, uma vez por mês até a data distante"
    >
      <PointAt selector="[data-slot=calendar-header] > :first-child">
        <StaticPanel>
          <MonthCalendar
            defaultMonth={new Date(1986, 0, 1)}
            selected={new Date(1986, 0, 16)}
          />
        </StaticPanel>
      </PointAt>
    </Example>
  )
}

// Intervalo de datas ---------------------------------------------------------

export function RangeDoExample() {
  return (
    <Example
      kind="do"
      label="Os campos Data inicial, com 16/01/2026, e Data final, com 13/02/2026, lado a lado, e um painel só embaixo deles, com janeiro e fevereiro de 2026, o intervalo de 16/01 a 13/02 preenchido e os botões Cancelar e Aplicar"
    >
      <div className="flex w-max flex-col items-start gap-3">
        <DatePicker range defaultValue={RANGE} />
        <StaticPanel>
          <MonthCalendar range selected={RANGE} />
          <PanelFooter />
        </StaticPanel>
      </div>
    </Example>
  )
}

// O campo é o do próprio Date Picker, com `singleField`.
export function RangeCautionExample() {
  return (
    <Example
      kind="caution"
      label="Um campo só, Período, com 16/01/2026 – 13/02/2026, e o painel embaixo, com janeiro e fevereiro de 2026, o intervalo preenchido e os botões Cancelar e Aplicar"
    >
      <div className="flex w-max flex-col items-start gap-3">
        <DatePicker range singleField defaultValue={RANGE} />
        <StaticPanel>
          <MonthCalendar range selected={RANGE} />
          <PanelFooter />
        </StaticPanel>
      </div>
    </Example>
  )
}

export function RangeDontExample() {
  return (
    <Example
      kind="dont"
      label="Os campos Data inicial e Data final lado a lado, cada um com o próprio painel de janeiro de 2026 aberto embaixo, o dia 16 selecionado nos dois, e os botões Cancelar e Aplicar em cada painel"
    >
      <div className="flex w-max items-start gap-4">
        {["Data inicial", "Data final"].map((label) => (
          <div key={label} className="flex flex-col items-start gap-3">
            <DateField label={label} defaultValue={DAY} />
            <DayPanel />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Gatilho --------------------------------------------------------------------
// O Chip Menu do DS é o trigger do Date Picker (a prop `trigger`), animado
// (`DatePickerTriggerDemo`). Depois da escolha, o Fazer mostra a data nos
// `values` do Chip (que fica Active); o Não fazer, como no board, deixa o
// Chip Active com a label "Data".

export function TriggerDoExample() {
  return (
    <Example
      kind="do"
      label="Animação com um Chip como trigger: a mão clica no Chip Data e o painel de janeiro de 2026 abre embaixo; clica no dia 16, o painel fecha e o Chip passa a mostrar 16/01/2026, destacado; depois abre o painel de novo e desmarca o dia 16, e o Chip volta a Data"
    >
      <DatePickerTriggerDemo showValue />
    </Example>
  )
}

export function TriggerDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação com um Chip como trigger: a mão clica no Chip Data e o painel de janeiro de 2026 abre embaixo; clica no dia 16, o painel fecha e o Chip fica destacado, mas continua com a label Data, sem a data escolhida; depois abre o painel de novo e desmarca o dia 16"
    >
      <DatePickerTriggerDemo showValue={false} />
    </Example>
  )
}

// Posicionamento -------------------------------------------------------------
// O offset é o do componente: o `sideOffset` de 12px do Date Picker. O flip é o do Popover (Base UI), que vira o painel para cima quando
// falta espaço embaixo.

function Offset() {
  return (
    <div className="relative h-3 w-full">
      <HeightMeasurement
        label="12px"
        className="absolute top-0 right-full mr-2 h-3"
      />
    </div>
  )
}

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Abaixo do trigger: o campo Data e, 12px abaixo, o painel de janeiro de 2026. Acima do trigger, com flip: o painel em cima e, 12px abaixo dele, o campo com 16/01/2026"
    >
      <Scenarios className="pl-14">
        <Scenario title="Abaixo do trigger">
          <div className="flex w-max flex-col items-start">
            <DateField defaultValue={DAY} />
            <Offset />
            <DayPanel footer={false} />
          </div>
        </Scenario>
        <Scenario title="Acima do trigger, com flip">
          <div className="flex w-max flex-col items-start">
            <DayPanel footer={false} />
            <Offset />
            {/* Sem a label: o painel se ancora na borda do campo e, virado
                para cima, ficaria sobre a label. */}
            <DateField label={undefined} aria-label="Data" defaultValue={DAY} />
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="O campo Data com o painel aberto embaixo, cortado pela borda de baixo da tela no meio da terceira semana"
    >
      <div className="h-[280px] overflow-hidden">
        <FieldWithPanel footer={false} />
      </div>
    </Example>
  )
}

// Datas desabilitadas ---------------------------------------------------------
// O Calendar já desabilita os dias de outros meses (Fazer). O Não fazer
// troca o botão de dia por um que deixa escolher um deles, para mostrar o
// erro que o componente impede.

/** Contornos roxos em volta dos dias desabilitados de cada semana. */
function OutsideHighlights({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  type Box = { left: number; top: number; width: number; height: number }
  const [boxes, setBoxes] = useState<Box[]>([])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const measure = () => {
      const k = screenScale(root)
      const origin = root.getBoundingClientRect()
      const next: Box[] = []
      root.querySelectorAll("tr").forEach((row) => {
        const days = row.querySelectorAll("[data-outside]")
        if (!days.length) return
        const first = days[0].getBoundingClientRect()
        const last = days[days.length - 1].getBoundingClientRect()
        next.push({
          left: (first.left - origin.left) / k,
          top: (first.top - origin.top) / k,
          width: (last.right - first.left) / k,
          height: (first.bottom - first.top) / k,
        })
      })
      setBoxes(next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative">
      {children}
      {boxes.map((box, i) => (
        <span
          key={i}
          aria-hidden
          // #9747FF: cor de anotação do Figma, não é token.
          className="absolute rounded-md border border-[#9747ff]"
          style={box}
        />
      ))}
    </div>
  )
}

export function DisabledDoExample() {
  return (
    <Example
      kind="do"
      label="O painel de janeiro de 2026 com o dia 16 selecionado; os dias 29 e 30 de dezembro e 1 e 2 de fevereiro aparecem apagados e desabilitados, com contornos roxos em volta"
    >
      <OutsideHighlights>
        <DayPanel footer={false} />
      </OutsideHighlights>
    </Example>
  )
}

/** Um dia de outro mês que, escolhido, fica Active em vez de desabilitado. */
function AnyDayButton({ modifiers, ...props }: DayButtonProps) {
  return (
    <CalendarDayButton
      {...props}
      modifiers={{
        ...modifiers,
        outside: modifiers.outside && !modifiers.selected,
      }}
    />
  )
}

export function DisabledDontExample() {
  return (
    <Example
      kind="dont"
      label="O painel de janeiro de 2026 com o dia 29 de dezembro, do mês anterior, selecionado"
    >
      <DayPanel
        footer={false}
        calendar={{
          selected: new Date(2025, 11, 29),
          components: { DayButton: AnyDayButton },
        }}
      />
    </Example>
  )
}
