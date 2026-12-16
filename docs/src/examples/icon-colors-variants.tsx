import { AnnotationNumber, Example } from "../layout/doc"
import { ColorRow } from "./icon-colors-content"

// Container: não é tópico no board; vem da prop `container` (texto escrito e
// aprovado). As cinco cores sem e com container.

export function IconColorsContainerExample() {
  return (
    <Example label="As cinco cores do Icon Colors (Accent, Info, Success, Warning e Danger) em duas linhas: 1. Sem container, só os ícones coloridos; 2. Com container, os mesmos ícones sobre um fundo suave da mesma cor">
      <div className="grid grid-cols-[14px_auto] items-center gap-x-5 gap-y-10">
        <AnnotationNumber number={1} />
        <ColorRow container={false} />
        <AnnotationNumber number={2} />
        <ColorRow />
      </div>
    </Example>
  )
}
