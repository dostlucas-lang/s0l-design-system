import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { StaticToast } from "../layout/static-toast"

// Figma: Anatomia do Toast (node 427:51078, IB), com conteúdo genérico. O 3
// fica à direita, fora do Toast, para a linha não cruzar o título.

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-slot=toast-icon] svg") },
  { number: 2, kind: "top", target: byText("[data-slot=toast-title]") },
  {
    number: 3,
    kind: "end",
    target: byText("[data-slot=toast-description]"),
    // Até depois da borda direita do Toast.
    length: 212,
  },
  { number: 4, kind: "top", target: bySelector("[data-slot=toast] button") },
  { number: 5, kind: "bottom", target: byText("[data-slot=toast-action]") },
]

export function ToastAnatomyExample() {
  return (
    <Example label="Anatomia do Toast: 1. Icon, à esquerda; 2. Title, em negrito; 3. Description, embaixo do título; 4. Button Close, no canto direito; 5. Action, embaixo do texto">
      <AnatomyCallouts callouts={callouts} className="px-10 pt-13 pb-13">
        <StaticToast
          color="success"
          title="Title"
          actions={["Action"]}
          className="w-80"
        >
          Description
        </StaticToast>
      </AnatomyCallouts>
    </Example>
  )
}
