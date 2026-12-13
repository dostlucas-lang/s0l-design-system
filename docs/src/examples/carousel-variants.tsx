import type { ReactNode } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { ProjectCarousel } from "./carousel-content"

// Quantidade de itens: não está no board. A propriedade Items do componente
// (2 / 3 / 4 / 5 / > 5), em dois grupos: até 5, um indicador por item; acima
// de 5, só 5 indicadores, e o da ponta menor (Overflow) enquanto houver mais
// itens depois dele. Texto escrito a partir do componente e aprovado.

function Numbered({
  number,
  children,
}: {
  number: number
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-start gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

export function CarouselItemsExample() {
  return (
    <Example label="Quantidade de itens do Carousel: 1. De 2 a 5 itens, um Carousel com 3 projetos e 3 indicadores; 2. Mais de 5 itens, um Carousel com 8 projetos e só 5 indicadores, o último menor">
      <div className="flex w-80 flex-col gap-10">
        <Numbered number={1}>
          <ProjectCarousel items={3} />
        </Numbered>
        <Numbered number={2}>
          <ProjectCarousel items={8} />
        </Numbered>
      </div>
    </Example>
  )
}
