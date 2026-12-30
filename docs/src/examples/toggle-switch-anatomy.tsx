import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { backup } from "./toggle-switch-content"

// Figma: Anatomia do Toggle Switch (IB node 325:73395, APP 2112:10421). Como
// no APP, o 2 fica embaixo: em cima, ele encostaria no 1.

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-slot=toggle-switch]") },
  {
    number: 2,
    kind: "bottom",
    target: bySelector("[data-slot=toggle-switch-button]"),
  },
  {
    number: 3,
    kind: "top",
    target: bySelector("[data-slot=toggle-switch-label]"),
  },
  {
    number: 4,
    kind: "bottom",
    target: bySelector("[data-slot=toggle-switch-description]"),
  },
]

export function ToggleSwitchAnatomyExample() {
  return (
    <Example label="Anatomia do Toggle Switch: 1. Track, o fundo do controle, ligado; 2. Thumb, o círculo dentro dele, à direita; 3. Label, Backup automático; 4. Description, o texto menor abaixo da label">
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pb-15">
        <div className="w-80">
          <ToggleSwitch defaultChecked {...backup} />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
