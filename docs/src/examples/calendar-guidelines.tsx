import type { ReactNode } from "react"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import { InputText } from "@/components/ui/input-text"

import { Example, Scenario } from "../layout/doc"

import { CalendarRangeDemo } from "./calendar-range-demo"
import { Scenarios } from "./checkbox-content"
import { DAY, MonthCalendar, PointAt } from "./date-picker-content"
import { DatePickerMonthYearDemo } from "./date-picker-month-year-demo"

// Regras de uso do Calendar. Sem board no Figma: os cenários partem dos do
// Date Picker, com o Calendar direto na página, e de um agendamento de visita
// (segunda a sexta, a partir de hoje, 16/01/2026).

// Seleção de mês e ano ---------------------------------------------------------

export function MonthYearDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Calendar de janeiro de 2026: a mão clica no Header Button três vezes, e o Calendar passa para os meses de 2026, para os anos de 2019 a 2030 e volta para os dias. Depois clica no Header Button duas vezes, em 2025, e o Calendar volta para os meses de 2025, e em Jun, e mostra os dias de junho de 2025. Por fim, volta do mesmo jeito para janeiro de 2026"
    >
      <DatePickerMonthYearDemo panel={false} />
    </Example>
  )
}

export function MonthYearDontExample() {
  return (
    <Example
      kind="dont"
      label="O Calendar de janeiro de 1986, com o dia 16 selecionado, e a mão clicando na seta de mês anterior, uma vez por mês até a data distante"
    >
      <PointAt selector="[data-slot=calendar-header] > :first-child">
        <MonthCalendar
          defaultMonth={new Date(1986, 0, 1)}
          selected={new Date(1986, 0, 16)}
        />
      </PointAt>
    </Example>
  )
}

// Intervalo de datas -----------------------------------------------------------

export function RangeDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Calendar Range, com janeiro e fevereiro de 2026 lado a lado: a mão clica em 16 de janeiro e em 13 de fevereiro, e o intervalo entre os dois fica preenchido; clica de novo em 13 de fevereiro, e o intervalo passa a ter só esse dia; desmarca o dia, clica em 13 de fevereiro e depois em 16 de janeiro, e o intervalo se reorganiza, de 16 de janeiro a 13 de fevereiro; por fim, desmarca tudo"
    >
      <CalendarRangeDemo />
    </Example>
  )
}

export function RangeDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois Calendars separados, lado a lado: Data inicial, janeiro de 2026 com o dia 16 selecionado, e Data final, fevereiro de 2026 com o dia 13 selecionado, sem o intervalo entre eles"
    >
      <div className="flex w-max items-start gap-4">
        <Titled title="Data inicial">
          <MonthCalendar />
        </Titled>
        <Titled title="Data final">
          <MonthCalendar
            defaultMonth={new Date(2026, 1, 1)}
            selected={new Date(2026, 1, 13)}
          />
        </Titled>
      </div>
    </Example>
  )
}

// Datas desabilitadas ------------------------------------------------------------

/** Um título e, se houver, uma explicação em cima do conteúdo. */
function Titled({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="flex w-min flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-label-medium text-text-primary">{title}</span>
        {description && (
          <span className="text-body-small text-text-secondary">
            {description}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

const VISIT = "Dia da visita"
const CRITERIA = "Visitas de segunda a sexta, a partir de hoje."

/** Dias passados, sábados e domingos. */
const unavailable = [{ before: DAY }, { dayOfWeek: [0, 6] }]

/** O agendamento: só os dias disponíveis respondem; 20/01 selecionado. */
function VisitCalendar() {
  return (
    <Titled title={VISIT} description={CRITERIA}>
      <MonthCalendar
        disabledDays={unavailable}
        selected={new Date(2026, 0, 20)}
      />
    </Titled>
  )
}

export function DisabledDoExample() {
  return (
    <Example
      kind="do"
      label="Dia da visita, com o texto Visitas de segunda a sexta, a partir de hoje, em cima do Calendar de janeiro de 2026: os dias antes do 16, os sábados e os domingos aparecem apagados, e o dia 20 está selecionado"
    >
      <VisitCalendar />
    </Example>
  )
}

export function DisabledDontExample() {
  return (
    <Example
      kind="dont"
      label="Dia da visita, com o Calendar de janeiro de 2026 e todos os dias do mês disponíveis: o domingo, dia 18, está selecionado, e um Alert de erro embaixo diz Não há visitas aos domingos"
    >
      <Titled title={VISIT}>
        <MonthCalendar selected={new Date(2026, 0, 18)} />
        <Alert color="danger">Não há visitas aos domingos.</Alert>
      </Titled>
    </Example>
  )
}

// Calendar ou Date Picker? --------------------------------------------------------

/** O formulário de cadastro, com o campo de data no meio. */
function ContactForm({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-78 flex-col gap-4">
      <InputText label="Nome" defaultValue="Marina Alves" />
      {children}
      <InputText label="E-mail" defaultValue="marina@exemplo.com" />
      <Button className="w-full">Salvar</Button>
    </div>
  )
}

const BIRTH = new Date(1990, 4, 14)

export function PickerDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Calendar num agendamento: Dia da visita, com o Calendar de janeiro de 2026 sempre visível, os dias indisponíveis apagados, o dia 20 selecionado e o botão Agendar visita. Date Picker num formulário: os campos Nome, Data de nascimento, com 14/05/1990, e E-mail, e o botão Salvar"
    >
      <Scenarios>
        <Scenario title="Calendar num agendamento">
          <div className="flex w-min flex-col gap-4">
            <VisitCalendar />
            <Button className="w-full">Agendar visita</Button>
          </div>
        </Scenario>
        <Scenario title="Date Picker num formulário">
          <ContactForm>
            <DatePicker
              label="Data de nascimento"
              defaultValue={BIRTH}
              className="w-full"
            />
          </ContactForm>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function PickerDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Calendar num formulário: entre os campos Nome e E-mail, Data de nascimento com o Calendar de maio de 1990 aberto, ocupando a maior parte do formulário. Date Picker num agendamento: Dia da visita com um campo de data vazio e o botão Agendar visita, sem mostrar os dias disponíveis"
    >
      <Scenarios>
        <Scenario title="Calendar num formulário">
          <ContactForm>
            <div className="flex flex-col gap-1">
              <span className="text-label-small text-text-primary">
                Data de nascimento
              </span>
              <MonthCalendar
                defaultMonth={new Date(1990, 4, 1)}
                selected={BIRTH}
              />
            </div>
          </ContactForm>
        </Scenario>
        <Scenario title="Date Picker num agendamento">
          <div className="flex w-78 flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-label-medium text-text-primary">
                {VISIT}
              </span>
              <span className="text-body-small text-text-secondary">
                {CRITERIA}
              </span>
            </div>
            <DatePicker aria-label={VISIT} className="w-full" />
            <Button className="w-full">Agendar visita</Button>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}
