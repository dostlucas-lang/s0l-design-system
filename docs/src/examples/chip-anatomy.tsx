import { Calendar03Icon } from "@hugeicons/core-free-icons"

import { Chip, ChipGroup } from "@/components/ui/chip"
import { HugeiconsIcon } from "@/components/ui/icon"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import type { AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), Anatomia do Chip (node
// 2283:7544). Como no board: o Icon, a Label e o Menu (o chevron; "Multiple"
// no board, o nome segue a prop `menu`) em cima e o Container embaixo. No
// Chip Group, o Text Help entra pelo componente (texto escrito e aprovado),
// apontado pela direita, entre a Label e os Chips. O Clear Button é o do
// próprio grupo (`clearable`, em seleção múltipla).

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const chipCallouts: Callout[] = [
  { number: 1, kind: "top", target: by("[data-slot=chip-icon] svg") },
  { number: 2, kind: "top", target: by("[data-slot=chip-label]") },
  { number: 3, kind: "top", target: by("[data-slot=chip-chevron] svg") },
  { number: 4, kind: "bottom", target: by("[data-slot=chip]") },
]

export function ChipAnatomyExample() {
  return (
    <Example label="Anatomia do Chip Período: 1. Icon, o calendário à esquerda; 2. Label, Período; 3. Menu, o chevron à direita; 4. Container, a pílula com contorno em volta de tudo">
      <AnatomyCallouts callouts={chipCallouts} className="w-max pt-14 pb-15">
        <Chip menu icon={<HugeiconsIcon icon={Calendar03Icon} aria-hidden />}>
          Período
        </Chip>
      </AnatomyCallouts>
    </Example>
  )
}

const groupCallouts: Callout[] = [
  { number: 5, kind: "top", target: by("[data-slot=chip-group] > div") },
  { number: 6, kind: "end", target: by("[data-slot=chip-group] > p") },
  { number: 7, kind: "bottom", target: by("[data-slot=chip]") },
  { number: 8, kind: "bottom", target: by("[data-slot=chip-group-clear]") },
]

export function ChipGroupAnatomyExample() {
  return (
    <Example label="Anatomia do Chip Group Tipo de arquivo: 5. Label, Tipo de arquivo, em cima; 6. Text Help, Selecione um ou mais tipos, abaixo da label; 7. Chip, Documentos marcado, seguido de Imagens e Vídeos; 8. Clear Button, o botão Limpar no fim da lista">
      <AnatomyCallouts callouts={groupCallouts} className="w-max pt-14 pb-15">
        <ChipGroup
          label="Tipo de arquivo"
          helpText="Selecione um ou mais tipos."
          selection="multiple"
          defaultValue={["Documentos"]}
          clearable
        >
          <Chip value="Documentos">Documentos</Chip>
          <Chip value="Imagens">Imagens</Chip>
          <Chip value="Vídeos">Vídeos</Chip>
        </ChipGroup>
      </AnatomyCallouts>
    </Example>
  )
}
