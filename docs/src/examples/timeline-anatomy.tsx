import { Button } from "@/components/ui/button"
import { Timeline, TimelineItem } from "@/components/ui/timeline"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Anatomia da Timeline (node 1289:3575), com conteúdo genérico.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "start",
    target: bySelector("[data-slot=timeline-bullet] > :last-child"),
  },
  {
    number: 2,
    kind: "start",
    target: bySelector("[data-slot=timeline-bullet] > :first-child > span"),
  },
  { number: 3, kind: "end", target: byText("[data-slot=timeline-date]") },
  { number: 4, kind: "start", target: byText("[data-slot=timeline-title]") },
  { number: 5, kind: "end", target: bySelector("[data-slot=timeline-tag]") },
  {
    number: 6,
    kind: "end",
    target: byText("[data-slot=timeline-description]"),
  },
  {
    number: 7,
    kind: "end",
    target: bySelector("[data-slot=timeline-actions]"),
  },
]

export function TimelineAnatomyExample() {
  return (
    <Example label="Anatomia da Timeline: 1. Linha, pontilhada, na vertical, à esquerda; 2. Marcador, um círculo no alto da linha; 3. Data; 4. Título, em negrito; 5. Tag, ao lado do título; 6. Descrição, embaixo do título; 7. Ações, dois botões no fim do evento">
      <AnatomyCallouts callouts={callouts} startColumn className="px-10">
        {/* Do tamanho do conteúdo, para o diagrama ficar no centro do box. */}
        <Timeline className="w-max min-w-0">
          <TimelineItem
            date="Date"
            title="Title"
            tag="Tag"
            actions={
              <>
                <Button>Label</Button>
                <Button variant="ghost">Label</Button>
              </>
            }
          >
            Description
          </TimelineItem>
        </Timeline>
      </AnatomyCallouts>
    </Example>
  )
}
