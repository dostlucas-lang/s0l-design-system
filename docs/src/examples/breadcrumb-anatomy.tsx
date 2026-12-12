import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

import { Trail } from "./breadcrumb-trail"

// Figma: Documentações DS IB (Rascunho), Anatomia do Breadcrumb (node
// 450:2795). A trilha de três níveis com o 1 (Item) chegando por cima do
// primeiro link e o 2 (Separator) e o 3 (Current item) por baixo, no
// primeiro separador e na página atual. Breadcrumb real.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "top",
    target: bySelector("[data-slot=breadcrumb-link]"),
    length: 28,
  },
  {
    number: 2,
    kind: "bottom",
    target: bySelector("[data-slot=breadcrumb-separator]"),
    length: 32,
  },
  {
    number: 3,
    kind: "bottom",
    target: bySelector("[data-slot=breadcrumb-page]"),
    length: 32,
  },
]

export function BreadcrumbAnatomyExample() {
  return (
    <Example label="Anatomia do Breadcrumb com a trilha Configurações, Usuários e Editar perfil: 1. Item, no item Configurações; 2. Separator, a seta entre Configurações e Usuários; 3. Current item, a página atual Editar perfil">
      {/* pt-14 e pb-15: o espaço dos números e das linhas acima e abaixo.
          w-max e a lista sem quebra: a trilha fica numa linha só e, sem
          espaço, o Example a reduz na proporção. */}
      <AnatomyCallouts callouts={callouts} className="w-max pt-14 pb-15">
        <Trail listClassName="flex-nowrap" />
      </AnatomyCallouts>
    </Example>
  )
}
