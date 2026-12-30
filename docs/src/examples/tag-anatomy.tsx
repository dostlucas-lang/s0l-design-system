import { CommandIcon } from "@hugeicons/core-free-icons"

import { Tag } from "@/components/ui/tag"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { noop, tagIcon } from "./tag-content"

// Figma: Anatomia da Tag nos dois boards (IB, node 427:44957), com conteúdo
// genérico: a Tag completa e, 40px abaixo, a Icon Only. As duas têm Container e
// Icon, com os mesmos números.

const icon = bySelector("[data-slot=tag-icon] svg")

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-part=container]") },
  { number: 3, kind: "top", target: byText("[data-slot=tag-label]") },
  { number: 2, kind: "start", target: icon },
  { number: 4, kind: "end", target: bySelector("[data-slot=tag-dismiss] svg") },
]

const iconOnlyCallouts: Callout[] = [
  { number: 2, kind: "start", target: icon },
  { number: 1, kind: "end", target: bySelector("[data-slot=tag]") },
]

export function TagAnatomyExample() {
  return (
    <Example label="Anatomia da Tag. A Tag completa: 1. Container, a forma inteira; 2. Icon/Decoration, antes da label; 3. Label; 4. Icon Clear, o X depois da label. A Tag só com ícone: 1. Container; 2. Icon/Decoration">
      <div className="flex flex-col items-center gap-10">
        <AnatomyCallouts callouts={callouts} className="px-10 pt-13">
          <span className="relative flex">
            <Tag icon={tagIcon(CommandIcon)} onDismiss={noop}>
              Label
            </Tag>
            {/* O meio da borda de cima fica em cima da Label: esta marca
                invisível leva o 1 para a esquerda, como no board. */}
            <span
              data-part="container"
              className="absolute top-0 left-4 size-0"
            />
          </span>
        </AnatomyCallouts>
        <AnatomyCallouts callouts={iconOnlyCallouts} className="px-10">
          <Tag iconOnly icon={tagIcon(CommandIcon)} />
        </AnatomyCallouts>
      </div>
    </Example>
  )
}
