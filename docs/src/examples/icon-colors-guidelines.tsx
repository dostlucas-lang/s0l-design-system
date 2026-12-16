import { Example } from "../layout/doc"
import { COLORS, ColorRow } from "./icon-colors-content"

// Uso de cor. Figma: Documentações DS APP (Rascunho), node 2283:9451.

export function ColorDoExample() {
  return (
    <Example
      kind="do"
      label={`Cinco Icon Colors com container, cada cor com um ícone que combina com ela: ${COLORS.map((c) => c.name).join("; ")}`}
    >
      <ColorRow />
    </Example>
  )
}

export function ColorDontExample() {
  return (
    <Example
      kind="dont"
      label="Cinco Icon Colors com os ícones trocados: exclamação na Accent, X na Info, lupa na Success, check na Warning e informação na Danger"
    >
      <ColorRow shuffled />
    </Example>
  )
}
