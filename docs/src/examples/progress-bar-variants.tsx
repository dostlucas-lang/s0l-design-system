import {
  ProgressBar,
  type ProgressBarColor,
} from "@/components/ui/progress-bar"

import { AnnotationNumber, Example } from "../layout/doc"

// Posição da label e Cor: propriedades do componente que o board não tem
// (Documentações DS APP (Rascunho), node 2118:5699). Os números ficam em cima
// de cada item.

const positions = ["top", "bottom", "side"] as const

export function ProgressBarLabelPositionExample() {
  return (
    <Example label="Posições da label da Progress Bar Salvando dados, com 50%: 1. Top, o texto e o valor acima da barra; 2. Bottom, os dois abaixo da barra; 3. Side, o texto à esquerda e o valor à direita, na mesma linha da barra">
      <div className="flex w-max flex-col gap-10">
        {positions.map((position, index) => (
          <div key={position} className="flex flex-col items-start gap-6">
            <AnnotationNumber number={index + 1} />
            <ProgressBar
              value={50}
              labelPosition={position}
              labelLeft="Salvando dados…"
              labelRight="50%"
            />
          </div>
        ))}
      </div>
    </Example>
  )
}

const chartColors: { color: ProgressBarColor; value: number }[] = [
  { color: "1", value: 90 },
  { color: "2", value: 80 },
  { color: "3", value: 70 },
  { color: "4", value: 65 },
  { color: "5", value: 55 },
  { color: "6", value: 45 },
  { color: "7", value: 40 },
  { color: "8", value: 30 },
  { color: "9", value: 20 },
]

export function ProgressBarColorExample() {
  return (
    <Example label="Cores da Progress Bar: 1. Brand Gradient, o preenchimento em degradê com as cores da marca; 2. Chart, nove barras, cada uma com uma das cores dos gráficos, de Chart 1 a Chart 9">
      <div className="flex w-max flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={1} />
          <ProgressBar value={50} labelLeft="Progresso" labelRight="50%" />
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={2} />
          <div className="flex flex-col gap-4">
            {chartColors.map(({ color, value }) => (
              <ProgressBar
                key={color}
                color={color}
                value={value}
                labelLeft={`Chart ${color}`}
                labelRight={`${value}%`}
              />
            ))}
          </div>
        </div>
      </div>
    </Example>
  )
}
