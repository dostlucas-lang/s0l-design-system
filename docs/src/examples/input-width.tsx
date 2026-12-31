import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import { Example } from "../layout/doc"
import { ContainerFrame, WidthMeasurement } from "../layout/schematic"

// Largura do Input Text e dos campos feitos sobre ele (Input Search e Input
// Password), que mudam só no mínimo. Figma: Documentações DS IB
// (Rascunho), Doc Input Text, node 354:25028. O mínimo de 60px (1,5x a altura
// do campo de 40px, o Small do board) é do componente (`min-w-15`). O board
// também cota o Large (84px); o DS tem um tamanho só. O Input Search e o
// Input Password têm 140px (`min-w-35`), para sobrar espaço para o texto entre
// os ícones (decisão da pessoa). O contêiner pai tem
// 360px, com 20px de margem de cada lado (no board, 368px e 24px), e as
// margens ficam por cima do campo, como no Input Number.

/** Os mínimos e a largura do Não fazer, abaixo deles. */
const minimums = {
  60: { min: "w-15", below: "w-12" },
  140: { min: "w-35", below: "w-25" },
}

type WidthExampleProps = {
  /** A largura mínima do componente, em px. */
  min: keyof typeof minimums
  label: string
  /** O campo na largura do contêiner. */
  wide: (className: string) => ReactNode
  /** O campo na largura mínima. */
  narrow: (className: string) => ReactNode
}

export function InputWidthDo({ min, label, wide, narrow }: WidthExampleProps) {
  return (
    <Example kind="do" label={label}>
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máx: 100%" className="w-80" />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            {wide("relative w-full")}
          </ContainerFrame>
        </div>
        <div className={cn("flex flex-col gap-4", minimums[min].min)}>
          <WidthMeasurement label={`Mín: ${min}px`} />
          {narrow(minimums[min].min)}
        </div>
      </div>
    </Example>
  )
}

/** O Não fazer tira o mínimo por classe (`min-w-0`): 48px, como no board, ou 100px. */
export function InputWidthDont({
  min,
  label,
  wide,
  narrow,
}: WidthExampleProps) {
  return (
    <Example kind="dont" label={label}>
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          {/* A cota acompanha o campo: começa na margem esquerda e vai até
              onde ele passa do contêiner. */}
          <div className="w-90 pl-5">
            <WidthMeasurement label="> 100%" className="w-89" />
          </div>
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            {wide("relative w-89 shrink-0")}
          </ContainerFrame>
        </div>
        <div className={cn("flex flex-col gap-4", minimums[min].below)}>
          <WidthMeasurement label={`< ${min}px`} />
          {narrow(cn(minimums[min].below, "min-w-0"))}
        </div>
      </div>
    </Example>
  )
}
