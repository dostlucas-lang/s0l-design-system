import { BottomBarItem } from "@/components/ui/bottom-bar"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { home } from "./bottom-bar-content"

// Estados do item, na ordem do componente no Figma, com o Focus, que só existe
// no código. O Pressed do componente aparece no hover e no toque.

const states = [
  { status: "Default" },
  { status: "Pressed", props: { "data-pressed": "" } },
  { status: "Active", props: { active: true } },
  { status: "Focus", props: { "data-force-focus": "" } },
  { status: "Disabled", props: { disabled: true } },
]

export function BottomBarStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do item Início: 1. Default, ícone e label em cinza, sem fundo; 2. Pressed, com um fundo cinza-azulado; 3. Active, ícone e label na cor de destaque, com um fundo claro da mesma cor; 4. Focus, com um contorno; 5. Disabled, ícone e label apagados">
      <div className="inline-grid w-max grid-cols-[14px_auto] items-center gap-6">
        {states.map(({ status, props }, i) => (
          <div key={status} className="contents">
            <AnnotationNumber number={i + 1} />
            <BottomBarItem icon={home.icon} label={home.label} {...props} />
          </div>
        ))}
      </div>
    </Example>
  )
}
