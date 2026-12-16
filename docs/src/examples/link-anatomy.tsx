import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { DocumentLink, ReportLink } from "./link-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Link (node 427:38316),
// e DS APP (node 2142:2221). Os dois Links do board, um embaixo do outro,
// 24px entre eles: Baixar relatório, com a Label apontada por cima (1) e o
// Icon Left pela esquerda (2); Abrir documento, com a Label apontada por
// baixo (1) e o Icon Right pela direita (3), como no board.

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  {
    number: 1,
    kind: "top",
    target: byText("[data-anatomy=left] [data-slot=link-label]"),
  },
  { number: 2, kind: "start", target: by("[data-anatomy=left] svg") },
  {
    number: 1,
    kind: "bottom",
    target: byText("[data-anatomy=right] [data-slot=link-label]"),
  },
  { number: 3, kind: "end", target: by("[data-anatomy=right] svg") },
]

export function LinkAnatomyExample() {
  return (
    <Example label="Anatomia do Link: Baixar relatório, com 1. Label, apontada por cima, e 2. Icon Left, apontado pela esquerda; Abrir documento, com 1. Label, apontada por baixo, e 3. Icon Right, apontado pela direita">
      <AnatomyCallouts callouts={callouts} className="w-max px-14 py-14">
        <div className="flex flex-col items-center gap-6">
          <ReportLink data-anatomy="left" />
          <DocumentLink color="neutral" data-anatomy="right" />
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
