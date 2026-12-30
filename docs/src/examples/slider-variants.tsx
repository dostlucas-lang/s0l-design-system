import { useLayoutEffect, useRef, type ReactNode } from "react"

import { Slider } from "@/components/ui/slider"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { rangeLabel } from "./slider-content"

// Estados e Tipos do Slider. O número fica em cima de cada item, como no
// board, porque o Slider ocupa a largura do box.

function Item({ number, children }: { number: number; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

/** O Focus fixo: quem recebe o foco é o `<input>` dentro do Handle. */
function ForcedFocus({ children }: { children: ReactNode }) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const input = ref.current?.querySelector("[data-slot=slider-thumb] input")
    input?.setAttribute("data-force-focus", "")
    return () => input?.removeAttribute("data-force-focus")
  }, [])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}

// Figma: nodes 1305:3567 (IB) e 2552:1704 (APP). O Hover do IB não existe no
// componente nem no APP; o balão "50%" do Focus do IB também não.
export function SliderStatesExample() {
  return (
    <Example label="Estados de um Slider em 50, numa escala de 0 a 100: 1. Default, com o preenchimento e o handle azuis; 2. Focus, com um contorno em volta do handle; 3. Disabled, com o preenchimento, o handle e a escala em cinza">
      <div className="flex w-80 flex-col gap-10">
        <Item number={1}>
          <Slider defaultValue={50} scale aria-label="Default" />
        </Item>
        <Item number={2}>
          <ForcedFocus>
            <Slider defaultValue={50} scale aria-label="Focus" />
          </ForcedFocus>
        </Item>
        <Item number={3}>
          <Slider defaultValue={50} scale disabled aria-label="Disabled" />
        </Item>
      </div>
    </Example>
  )
}

// Figma: nodes 1305:3684 (IB) e 2552:1766 (APP).
export function SliderTypesExample() {
  return (
    <Example label="Tipos de Slider, numa escala de 0 a 100: 1. Valor único, com um handle em 50; 2. Intervalo (Range), com dois handles, em 25 e 75, e o preenchimento entre eles">
      <div className="flex w-80 flex-col gap-10">
        <Item number={1}>
          <Slider defaultValue={50} scale aria-label="Valor único" />
        </Item>
        <Item number={2}>
          <Slider defaultValue={[25, 75]} scale getThumbLabel={rangeLabel} />
        </Item>
      </div>
    </Example>
  )
}
