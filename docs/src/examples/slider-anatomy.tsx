import { Slider } from "@/components/ui/slider"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Anatomia do Slider (nodes 1305:3509, IB, e 2552:1670, APP): o Fill,
// o Handle e o Track por cima, e a Scale por baixo.

const callouts: Callout[] = [
  {
    number: 2,
    kind: "top",
    target: bySelector("[data-slot=slider-range]"),
  },
  {
    number: 3,
    kind: "top",
    target: bySelector("[data-slot=slider-thumb]"),
  },
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-anatomy=track]"),
  },
  {
    number: 4,
    kind: "bottom",
    target: bySelector("[data-slot=slider-scale]"),
  },
]

export function SliderAnatomyExample() {
  return (
    <Example label="Anatomia de um Slider em 50, numa escala de 0 a 100: 1. Background (Track), a linha cinza do intervalo inteiro; 2. Fill, a parte preenchida até o valor; 3. Handle (Thumb), o círculo sobre o valor; 4. Scale, os números 0, 25, 50, 75 e 100 embaixo da linha">
      {/* py-15: os números e as linhas, acima e abaixo do componente. */}
      <AnatomyCallouts callouts={callouts} className="w-80 py-15">
        <div className="relative">
          <Slider defaultValue={50} scale aria-label="Valor" />
          {/* A metade vazia do Track: o meio dele é o Handle. */}
          <span
            data-anatomy="track"
            className="absolute top-0 right-2.5 left-1/2 h-2"
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
