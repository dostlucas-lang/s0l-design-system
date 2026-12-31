import type { ReactNode } from "react"
import { ZoomInIcon, ZoomOutIcon } from "@hugeicons/core-free-icons"

import { DropdownRadioGroup, DropdownRadioItem } from "@/components/ui/dropdown"
import { HugeiconsIcon } from "@/components/ui/icon"
import { InputText } from "@/components/ui/input-text"
import { Slider } from "@/components/ui/slider"

import { Example, Scenario } from "../layout/doc"
import { WidthMeasurement } from "../layout/schematic"
import { SelectWithMenu } from "./dropdown-content"
import {
  format,
  InputWithSlider,
  rangeLabel,
  SliderWithValue,
} from "./slider-content"
import { SliderDragDemo } from "./slider-drag-demo"

// Exemplos das regras de uso do Slider. Figma: seções 941:24071 (IB) e
// 2284:22318 (APP). O conteúdo genérico está em slider-content.tsx.

// Uso de escala ---------------------------------------------------------------
// Nodes 1305:1750 (IB) e 2552:1641 (APP).

const steps = (step: number) =>
  Array.from({ length: 100 / step + 1 }, (_, index) => index * step)

export function ScaleDoExample() {
  return (
    <Example
      kind="do"
      label="Três Sliders em 50, com escalas de divisões iguais: só 0 e 100; de 25 em 25; de 20 em 20"
    >
      <div className="flex w-80 flex-col gap-10">
        <Slider defaultValue={50} scale={[0, 100]} aria-label="Valor" />
        <Slider defaultValue={50} scale={steps(25)} aria-label="Valor" />
        <Slider defaultValue={50} scale={steps(20)} aria-label="Valor" />
      </div>
    </Example>
  )
}

export function ScaleDontExample() {
  return (
    <Example
      kind="dont"
      label="Slider em 50 com onze marcações na escala, de 10 em 10, muito próximas umas das outras"
    >
      <div className="w-80">
        <Slider defaultValue={50} scale={steps(10)} aria-label="Valor" />
      </div>
    </Example>
  )
}

// Atualização do valor --------------------------------------------------------
// Nodes 1305:1949 (IB) e 2552:1658 (APP). Os quadros do board, com setas e a
// etiqueta "Drag", viraram a animação de slider-drag-demo.tsx.

export function UpdateDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: o cursor arrasta o handle do Slider Orçamento de 50.000 até 75.000, e o valor do Input Text acima dele muda junto, durante o arraste"
    >
      <SliderDragDemo live />
    </Example>
  )
}

export function UpdateDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação: o cursor arrasta o handle do Slider Orçamento de 50.000 até 75.000, mas o Input Text acima dele continua em 50.000 e só muda quando o cursor solta o handle"
    >
      <SliderDragDemo />
    </Example>
  )
}

// Precisão e entrada manual ---------------------------------------------------
// Nodes 1305:2666 (IB) e 2552:1692 (APP). No board, o campo mostra "50" com o
// Slider em 5.000; aqui, os dois mostram 5.000.

export function PrecisionDoExample() {
  return (
    <Example
      kind="do"
      label="Input Text Meta mensal, em reais, com 5.000, e embaixo dele o Slider do mesmo valor, numa escala de 0 a 10.000"
    >
      <InputWithSlider
        label="Meta mensal (R$)"
        defaultValue={5000}
        max={10_000}
      />
    </Example>
  )
}

export function PrecisionDontExample() {
  return (
    <Example
      kind="dont"
      label="Slider Meta mensal, em reais, numa escala de 0 a 10.000, com o valor 5.000 só como texto, sem um campo para digitar"
    >
      <SliderWithValue label="Meta mensal (R$)" text={format(5000)}>
        {(labelId) => (
          <Slider
            defaultValue={5000}
            max={10_000}
            scale
            formatScaleLabel={format}
            aria-labelledby={labelId}
          />
        )}
      </SliderWithValue>
    </Example>
  )
}

// Seleção de intervalo --------------------------------------------------------
// Nodes 1305:2355 (IB) e 2552:1679 (APP). A escala é a do APP (0 a 100.000),
// que combina com os campos; a do IB vai de 0 a 100. No Não fazer, os boards
// trocam as labels (o IB) ou repetem "Valor mínimo" (o APP): aqui, as labels
// são as do Fazer e só os valores estão invertidos. O Slider do DS não deixa
// o início passar do fim, então o erro aparece nos campos.

function RangeFields({ min, max }: { min: number; max: number }) {
  return (
    <div className="flex w-80 flex-col gap-8">
      <div className="flex gap-4">
        <InputText
          label="Valor mínimo (R$)"
          value={format(min)}
          clearable={false}
          className="flex-1"
        />
        <InputText
          label="Valor máximo (R$)"
          value={format(max)}
          clearable={false}
          className="flex-1"
        />
      </div>
      <Slider
        defaultValue={[25_000, 75_000]}
        max={100_000}
        scale
        formatScaleLabel={format}
        getThumbLabel={rangeLabel}
      />
    </div>
  )
}

export function RangeDoExample() {
  return (
    <Example
      kind="do"
      label="Dois Input Text, Valor mínimo com 25.000 e Valor máximo com 75.000, e embaixo o Slider de intervalo com os handles em 25.000 e 75.000"
    >
      <RangeFields min={25_000} max={75_000} />
    </Example>
  )
}

export function RangeDontExample() {
  return (
    <Example
      kind="dont"
      label="Os mesmos campos com os valores invertidos: Valor mínimo com 75.000 e Valor máximo com 25.000, com o Slider de intervalo entre 25.000 e 75.000"
    >
      <RangeFields min={75_000} max={25_000} />
    </Example>
  )
}

// Uso de ícones ---------------------------------------------------------------
// Nodes 1305:2583 (IB) e 2552:1713 (APP). Os ícones entram no lugar dos
// números pelo `formatScaleLabel`, só nos extremos (`scale={[0, 100]}`).

function ZoomSlider({ label }: { label?: string }) {
  return (
    <SliderWithValue label={label} text="50">
      {(labelId) => (
        <Slider
          defaultValue={50}
          scale={[0, 100]}
          formatScaleLabel={(value) => (
            <HugeiconsIcon
              icon={value === 0 ? ZoomOutIcon : ZoomInIcon}
              size={20}
              className="text-icon-secondary"
            />
          )}
          aria-label={labelId ? undefined : "Zoom"}
          aria-labelledby={labelId}
        />
      )}
    </SliderWithValue>
  )
}

export function IconsDoExample() {
  return (
    <Example
      kind="do"
      label="Slider com a label Zoom e o valor 50, com os ícones de diminuir e de aumentar o zoom nos extremos, no lugar da escala"
    >
      <ZoomSlider label="Zoom" />
    </Example>
  )
}

export function IconsDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Slider sem a label: só o valor 50 e os ícones nos extremos"
    >
      <ZoomSlider />
    </Example>
  )
}

// Largura e layout ------------------------------------------------------------
// Nodes 1305:3192 (IB) e 2552:1725 (APP). Os mínimos são do componente
// (`min-w-40` e `min-w-50`); o Não fazer tira o limite por classe
// (`min-w-0`), com 120px e 160px, como no board. A cota é da largura do
// Slider, que inclui os 10px de cada lado da track.

function Measured({
  label,
  className,
  children,
}: {
  label: string
  className: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <WidthMeasurement label={label} className="mb-6" />
      {children}
    </div>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura. Mín: 160px, num Slider de valor único em 50. Mín: 200px, num Slider de intervalo entre 25 e 75"
    >
      <div className="flex flex-col items-center gap-10">
        <Measured label="Mín: 160px" className="w-40">
          <Slider defaultValue={50} scale={[0, 100]} aria-label="Valor" />
        </Measured>
        <Measured label="Mín: 200px" className="w-50">
          <Slider
            defaultValue={[25, 75]}
            scale={[0, 100]}
            getThumbLabel={rangeLabel}
          />
        </Measured>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois Sliders estreitos demais. Menor que 160px: valor único com 120px. Menor que 200px: intervalo com 160px, com os handles próximos"
    >
      <div className="flex flex-col items-center gap-10">
        <Measured label="< 160px" className="w-30">
          <Slider
            defaultValue={50}
            scale={[0, 100]}
            aria-label="Valor"
            className="min-w-0"
          />
        </Measured>
        <Measured label="< 200px" className="w-40">
          <Slider
            defaultValue={[25, 75]}
            scale={[0, 100]}
            getThumbLabel={rangeLabel}
            className="min-w-0"
          />
        </Measured>
      </div>
    </Example>
  )
}

// Slider ou Input Text? -------------------------------------------------------
// Nodes 1305:3322 (IB) e 2552:1740 (APP). A escala do board (5, 15, 30, 45,
// 60) tem divisões desiguais, que o Slider do DS põe no lugar exato: aqui,
// ela começa em 0. No Não fazer, o cenário do Input Text foi acrescentado: o
// board só mostra o Slider, e a segunda regra ficava sem exemplo.

export function InputTextDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Slider: Tempo limite da sessão, em minutos, com 30 no Input Text e no Slider, numa escala de 0 a 60. Input Text: Código de autorização, com 483927"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Slider">
          <InputWithSlider
            label="Tempo limite da sessão (min)"
            defaultValue={30}
            max={60}
          />
        </Scenario>
        <Scenario title="Input Text">
          <InputText label="Código de autorização" value="483927" />
        </Scenario>
      </div>
    </Example>
  )
}

export function InputTextDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com os componentes trocados. Slider: Código de autorização, com 483927, numa escala de 0 a 1.000.000. Input Text: Brilho da tela, em porcentagem, com 50, sem o Slider"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Slider">
          <InputWithSlider
            label="Código de autorização"
            text="483927"
            defaultValue={483_927}
            max={1_000_000}
            scale={[0, 1_000_000]}
          />
        </Scenario>
        <Scenario title="Input Text">
          <InputText label="Brilho da tela (%)" value="50" />
        </Scenario>
      </div>
    </Example>
  )
}

// Slider ou Input Select? -----------------------------------------------------
// Nodes 1305:2792 (IB) e 2552:1754 (APP), "Slider ou Input Select/Menu?": o
// Menu é o Dropdown, a lista do Input Select. A lista é a do IB (o APP usa um
// Bottom Sheet com "Label"), numa cópia parada do Dropdown. No Não fazer, o
// cenário do Input Select foi acrescentado: o board só mostra o Slider, e a
// segunda regra ficava sem exemplo.

const frequencies = ["Nunca", "Raramente", "Sempre"]

// Mais de 6 opções: até 6, seria um Radio Button.
const weekdays = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
  "Domingo",
]

export function SelectDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Slider: Brilho da tela, em porcentagem, com 50 no Input Text e no Slider, numa escala de 0 a 100. Input Select: Dia do resumo semanal, com Segunda-feira, e o Dropdown aberto com os sete dias da semana"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Slider">
          <InputWithSlider label="Brilho da tela (%)" defaultValue={50} />
        </Scenario>
        <Scenario title="Input Select">
          <SelectWithMenu
            label="Dia do resumo semanal"
            placeholder="Selecione"
            value="Segunda-feira"
            width="w-80"
          >
            <DropdownRadioGroup value="Segunda-feira">
              {weekdays.map((weekday) => (
                <DropdownRadioItem key={weekday} value={weekday}>
                  {weekday}
                </DropdownRadioItem>
              ))}
            </DropdownRadioGroup>
          </SelectWithMenu>
        </Scenario>
      </div>
    </Example>
  )
}

export function SelectDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com os componentes trocados. Slider: Frequência das notificações, em Raramente, com Nunca, Raramente e Sempre na escala. Input Select: Brilho da tela, com o Dropdown aberto numa lista longa de porcentagens em sequência, 1%, 2%, 3% e assim por diante, com a barra de rolagem"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Slider">
          <InputWithSlider
            label="Frequência das notificações"
            text="Raramente"
            defaultValue={1}
            max={2}
            scale={[0, 1, 2]}
            formatScaleLabel={(value) => frequencies[value]}
          />
        </Scenario>
        <Scenario title="Input Select">
          <SelectWithMenu
            label="Brilho da tela"
            placeholder="Selecione"
            width="w-80"
            bodyClassName="max-h-60 overflow-y-auto"
          >
            <DropdownRadioGroup value={null}>
              {Array.from({ length: 20 }, (_, i) => `${i + 1}%`).map(
                (percent) => (
                  <DropdownRadioItem key={percent} value={percent}>
                    {percent}
                  </DropdownRadioItem>
                )
              )}
            </DropdownRadioGroup>
          </SelectWithMenu>
        </Scenario>
      </div>
    </Example>
  )
}
