import { ProgressBar } from "@/components/ui/progress-bar"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia da Progress Bar (node
// 2118:5479): as duas labels por cima, com o mesmo número, e o Track e o Fill
// por baixo.

const callouts: Callout[] = [
  {
    number: 3,
    kind: "top",
    target: bySelector("[data-slot=progress-bar-label-left]"),
    length: 32,
  },
  {
    number: 3,
    kind: "top",
    target: bySelector("[data-slot=progress-bar-label-right]"),
    length: 32,
  },
  {
    number: 2,
    kind: "bottom",
    target: bySelector("[data-slot=progress-bar-fill]"),
    length: 32,
  },
  {
    number: 1,
    kind: "bottom",
    target: bySelector("[data-anatomy=track]"),
    length: 32,
  },
]

export function ProgressBarAnatomyExample() {
  return (
    <Example label="Anatomia da Progress Bar Carregando arquivo, com 50%: 1. Track, o trilho cinza da barra inteira; 2. Fill, a metade preenchida; 3. Label, o texto Carregando arquivo à esquerda e 50% à direita, acima da barra">
      {/* py-15: os números e as linhas, acima e abaixo do componente. */}
      <AnatomyCallouts callouts={callouts} className="w-60 py-15">
        <div className="relative">
          <ProgressBar
            value={50}
            labelLeft="Carregando arquivo…"
            labelRight="50%"
          />
          {/* A metade vazia do Track: o meio dele é o fim do Fill. */}
          <span
            data-anatomy="track"
            className="absolute right-0 bottom-0 h-2.5 w-1/2"
          />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
