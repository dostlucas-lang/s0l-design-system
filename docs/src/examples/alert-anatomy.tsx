import { Alert, AlertAction } from "@/components/ui/alert"

import {
  AnatomyDiagram,
  bySelector,
  byText,
  type AnatomyMarker,
} from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Anatomia do Alert: o componente real (Brand, Inline, 320px) com todas as
// partes ligadas e conteúdo genérico. Os marcadores medem as partes pelos
// data-slot do componente e se alternam em cima e embaixo, para não se
// sobreporem na linha. Sem board de documentação do Alert no Figma ainda: as
// medidas são as do componente.

const markers: AnatomyMarker[] = [
  {
    number: 1,
    direction: "down",
    target: bySelector("[data-slot=alert-icon]"),
  },
  { number: 2, direction: "up", target: byText("[data-slot=alert-title]") },
  {
    number: 3,
    direction: "down",
    target: byText("[data-slot=alert-description]"),
  },
  { number: 4, direction: "up", target: byText("[data-slot=alert-actions]") },
  {
    number: 5,
    direction: "down",
    target: bySelector("[data-slot=alert] button[aria-label=Fechar]"),
  },
]

export function AlertAnatomyExample() {
  return (
    <Example label="Anatomia do Alert, em uma linha: 1. Icon, à esquerda; 2. Title; 3. Description; 4. Action; 5. Button Close, à direita">
      <AnatomyDiagram markers={markers} className="w-80">
        <Alert
          title="Title"
          actions={<AlertAction>Action</AlertAction>}
          dismissible
        >
          Description
        </Alert>
      </AnatomyDiagram>
    </Example>
  )
}
