import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { CommandKeys } from "./kbd-content"

// Anatomia do Kbd: uma combinação com todas as partes (⌘ + K), no tamanho
// real, direto no fundo do box (pedidos da pessoa). O Container é o 1 nas duas
// teclas.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-slot=kbd]:first-child"),
  },
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-slot=kbd]:last-child"),
  },
  {
    number: 2,
    kind: "bottom",
    target: bySelector("[data-slot=kbd]:last-child"),
  },
  { number: 3, kind: "bottom", target: bySelector("[data-slot=kbd] svg") },
  { number: 4, kind: "bottom", target: bySelector("[data-slot=kbd-plus]") },
]

export function KbdAnatomyExample() {
  return (
    <Example label="Anatomia do Kbd, com a combinação Command + K: 1. Container, a área com borda e cantos arredondados, nas duas teclas; 2. Label, o texto K; 3. Icon, o símbolo de Command; 4. Plus, o sinal de + entre as teclas">
      {/* py-14: os números e as linhas, acima e abaixo das teclas. */}
      <AnatomyCallouts callouts={callouts} className="w-max py-14">
        <CommandKeys>K</CommandKeys>
      </AnatomyCallouts>
    </Example>
  )
}
