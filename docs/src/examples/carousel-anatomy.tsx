import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@/components/ui/carousel"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { SlotPlaceholder } from "./bottom-sheet-static"

// Figma: Documentações DS IB (Rascunho), Anatomia do Carousel (node
// 844:5451). O board é de outra marca: lá as setas e os indicadores ficam
// sobre a imagem. No componente do DS, os Controls são uma linha 24px abaixo
// do item, com as setas Ghost nas pontas e os indicadores no meio. Por isso a
// lista tem quatro partes: o Controls (a linha) entrou como parte própria, e
// as setas (3) apontam para os dois botões. O item é o Slot (o conteúdo
// livre), com 320px, a largura padrão dos exemplos.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "top", target: by("[data-slot=carousel-item] > span") },
  { number: 2, kind: "area-end", target: by("[data-slot=carousel-controls]") },
  { number: 3, kind: "bottom", target: by("[data-slot=carousel-previous]") },
  { number: 3, kind: "bottom", target: by("[data-slot=carousel-next]") },
  { number: 4, kind: "bottom", target: by("[data-slot=carousel-indicators]") },
]

export function CarouselAnatomyExample() {
  return (
    <Example label="Anatomia do Carousel: 1. Item, a área tracejada do conteúdo em cima; 2. Controls, a linha abaixo do item; 3. Setas, os botões de anterior e próximo nas pontas dessa linha; 4. Indicators, os pontos no meio, o primeiro destacado">
      <AnatomyCallouts
        callouts={callouts}
        className="w-max pt-14 pr-12 pb-15 pl-10"
      >
        <Carousel aria-label="Anatomia" className="w-80">
          <CarouselContent>
            {Array.from({ length: 5 }, (_, index) => (
              <CarouselItem key={index}>
                <SlotPlaceholder className="h-40 w-full" />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselControls />
        </Carousel>
      </AnatomyCallouts>
    </Example>
  )
}
