import type { ComponentProps } from "react"
import type { CalendarDay, Modifiers } from "react-day-picker"

import { BottomSheetBody } from "@/components/ui/bottom-sheet"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"

import { AnnotationNumber, Example } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { useForcedStates } from "../layout/forced-states"

import { PhoneScreen, SheetFooter, StaticSheet } from "./bottom-sheet-static"
import {
  DAY,
  DateField,
  FieldWithPanel,
  ForceField,
  MONTH,
  MonthCalendar,
  RANGE,
  StaticPanel,
} from "./date-picker-content"

// Figma: Documentações DS IB (Rascunho), Estados (node 283:32086) e Tipos
// (283:32124) do Date Picker. O tópico Mobile não está no board: o texto e
// o exemplo saem do componente (prop `mobile`) e foram aprovados.

// Estados do Calendar Button ------------------------------------------------
// O CalendarDayButton real, com os modificadores que o Calendar passaria:
// a coluna da esquerda sem o indicador de hoje, a da direita com ele.

const day: CalendarDay = { date: new Date(2026, 0, 1) } as CalendarDay

type DayState = {
  name: string
  modifiers?: Partial<Modifiers>
  props?: ComponentProps<"button"> & Record<`data-${string}`, string>
}

const dayStates: DayState[] = [
  { name: "Default" },
  { name: "Hover", props: { "data-force-hover": "" } },
  { name: "Focus", props: { "data-force-focus": "" } },
  { name: "Active", modifiers: { selected: true } },
  { name: "Range", modifiers: { selected: true, range_middle: true } },
  { name: "Disabled", props: { disabled: true } },
]

function StateDay({ state, today }: { state: DayState; today: boolean }) {
  return (
    <div className="w-10">
      <CalendarDayButton
        day={day}
        modifiers={{ ...state.modifiers, today } as Modifiers}
        tabIndex={-1}
        {...state.props}
      >
        1
      </CalendarDayButton>
    </div>
  )
}

export function DatePickerDayStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Calendar Button, cada linha com o dia 1 sem e com o indicador de hoje: 1. Default, sem fundo; 2. Hover, com fundo cinza; 3. Focus, com contorno; 4. Active, com o fundo primário; 5. Range, com o fundo claro do intervalo; 6. Disabled, com o texto apagado">
      <div className="grid grid-cols-[auto_auto_auto] items-center gap-x-8 gap-y-6">
        {dayStates.map((state, index) => (
          <div key={state.name} className="contents">
            <AnnotationNumber number={index + 1} />
            <StateDay state={state} today={false} />
            <StateDay state={state} today />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Estados do Input Date -----------------------------------------------------
// A numeração vai de 1 a 6 (o board repete o "5."). O Disabled fica vazio,
// como no board; os outros com 16/01/2026.

export function DatePickerFieldStatesExample() {
  return (
    <Example label="Estados do Input Date, campos Data um embaixo do outro: 1. Default, com 16/01/2026; 2. Hover, com o fundo cinza; 3. Active / Focus, com o contorno de foco; 4. Read only, com a borda e o texto apagados e o botão do calendário inativo; 5. Disabled, vazio e apagado; 6. Error, com o contorno vermelho e a mensagem Campo obrigatório">
      <div className="grid grid-cols-[auto_auto] items-center gap-x-8 gap-y-6">
        <AnnotationNumber number={1} />
        <DateField defaultValue={DAY} />
        <AnnotationNumber number={2} />
        <ForceField state="hover">
          <DateField defaultValue={DAY} />
        </ForceField>
        <AnnotationNumber number={3} />
        <ForceField state="focus-within">
          <DateField defaultValue={DAY} />
        </ForceField>
        <AnnotationNumber number={4} />
        <DateField defaultValue={DAY} readOnly />
        <AnnotationNumber number={5} />
        <DateField disabled />
        <AnnotationNumber number={6} />
        <DateField defaultValue={DAY} error="Campo obrigatório" />
      </div>
    </Example>
  )
}

// Tipos --------------------------------------------------------------------
// Os painéis sem o footer, como no board. Month e Year são o `type` do
// Calendar; Range é o Calendar de dois meses do Date Picker `range`.
// Cada painel é reduzido na proporção sozinho (`FitWidth`), quando não
// cabe; os números ficam no tamanho real. Como o Range é o mais largo, em
// geral só ele encolhe (pedido da pessoa).

export function DatePickerTypesExample() {
  const types = [
    <MonthCalendar key="day" />,
    <Calendar key="month" type="month" defaultMonth={MONTH} selected={MONTH} />,
    <Calendar key="year" type="year" defaultMonth={MONTH} selected={MONTH} />,
    <MonthCalendar key="range" range selected={RANGE} />,
  ]
  return (
    <Example label="Tipos do Date Picker, painéis um embaixo do outro: 1. Day, janeiro de 2026 com o dia 16 selecionado; 2. Month, os 12 meses de 2026 com Jan selecionado; 3. Year, os anos de 2019 a 2030 com 2026 selecionado; 4. Range, janeiro e fevereiro de 2026 lado a lado, com o intervalo de 16/01 a 13/02 preenchido">
      {/* w-full + max-w-max: na largura natural quando cabe; quando não cabe,
          a grade fica na largura do box, e cada painel encolhe nela. */}
      <div className="grid w-full max-w-max grid-cols-[auto_minmax(0,1fr)] items-start gap-x-8 gap-y-10">
        {types.map((calendar, index) => (
          <div key={index} className="contents">
            <AnnotationNumber number={index + 1} />
            {/* O `FitWidth` corta o que passa dele: 16px de folga em volta
                (`p-4`, fora da redução) para a sombra do painel
                (Shadow/Medium vai até 15px). Em cima, embaixo e à esquerda a
                folga é desfeita por fora (margens negativas); à direita ela
                fica dentro da coluna, para nada passar da grade (o `Example`
                reduziria o box inteiro). */}
            <FitWidth className="-my-4 -ml-4 w-[calc(100%+1rem)] p-4">
              <StaticPanel>{calendar}</StaticPanel>
            </FitWidth>
          </div>
        ))}
      </div>
    </Example>
  )
}

// Mobile -------------------------------------------------------------------
// Desktop: o painel embaixo do campo. Mobile: o Bottom Sheet do componente
// (`mobile`), com o Calendar que ocupa a largura e o footer com Limpar,
// Voltar e Aplicar, na tela de 360px dos exemplos do Bottom Sheet.

export function DatePickerMobileExample() {
  return (
    <Example label="Date Picker no desktop e no mobile: 1. Desktop, o campo Data com o painel flutuante logo abaixo, com Cancelar e Aplicar; 2. Mobile, uma tela de celular com o fundo escurecido e o Bottom Sheet preso à base, com o calendário de janeiro de 2026 e os botões Limpar, Voltar e Aplicar">
      <div className="grid grid-cols-[auto_auto] items-start gap-x-8 gap-y-10">
        <AnnotationNumber number={1} />
        <FieldWithPanel />
        <AnnotationNumber number={2} />
        <PhoneScreen className="pt-16">
          <StaticSheet>
            <BottomSheetBody data-slot="date-picker-body">
              <Calendar
                mobile
                defaultMonth={MONTH}
                selected={DAY}
                today={DAY}
              />
            </BottomSheetBody>
            <SheetFooter />
          </StaticSheet>
        </PhoneScreen>
      </div>
    </Example>
  )
}
