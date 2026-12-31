import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { type AnatomyTarget, bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { DemoLevel } from "./level-indicator-content"

// Sem board no Figma: conteúdo genérico, com as labels por cima e os itens por
// baixo.

const item =
  (index: number): AnatomyTarget =>
  (root) =>
    root.querySelectorAll("[data-slot=level-indicator-item]")[index] ?? null

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-start",
    target: bySelector("[data-slot=level-indicator-group]"),
  },
  { number: 2, kind: "bottom", target: item(1), length: 32 },
  { number: 3, kind: "bottom", target: item(3), length: 32 },
  {
    number: 4,
    kind: "top",
    target: bySelector("[data-slot=level-indicator-label-left]"),
    length: 32,
  },
  {
    number: 5,
    kind: "top",
    target: bySelector("[data-slot=level-indicator-label-right]"),
    length: 32,
  },
]

export function LevelIndicatorAnatomyExample() {
  return (
    <Example label="Anatomia do Level Indicator, com cinco itens, três deles ativos: 1. Group, o conjunto dos cinco itens; 2. Item ativo, preenchido com a cor; 3. Item inativo, cinza; 4. Label Left, o texto à esquerda, acima dos itens; 5. Label Right, o texto à direita, acima dos itens">
      <AnatomyCallouts callouts={callouts} className="w-max px-11 py-15">
        <DemoLevel
          position="top"
          size="large"
          label="Label"
          value="Value"
          count={5}
          active={3}
        />
      </AnatomyCallouts>
    </Example>
  )
}
