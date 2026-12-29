import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { Pages, SimplePages } from "./pagination-content"

// Figma: Documentações DS IB (Rascunho), Anatomia do Pagination (node
// 535:26220): o tipo Buttons, com os números por cima. O segundo diagrama, do
// tipo Simple, não está no board: mostra a parte que só ele tem, o Summary.
// As setas mantêm o número nos dois.

const top = (number: number, slot: string): Callout => ({
  number,
  kind: "top",
  target: bySelector(`[data-slot=${slot}]`),
  length: 32,
})

const buttons = [
  top(1, "pagination-previous"),
  top(2, "pagination-next"),
  top(3, "pagination-link"),
  top(4, "pagination-ellipsis"),
]

const simple = [
  top(1, "pagination-previous"),
  top(5, "pagination-summary"),
  top(2, "pagination-next"),
]

export function PaginationAnatomyExample() {
  return (
    <Example label="Anatomia do Pagination. No tipo Buttons, com as páginas 1 a 5, um ellipsis e a página 10: 1. Button Previous, a seta para a esquerda; 2. Button Next, a seta para a direita; 3. Button Page, o número 1; 4. Ellipsis, os três pontos entre 5 e 10. No tipo Simple, entre as mesmas setas: 5. Summary, o texto Página 1, 1 a 5 de 50 itens">
      <div className="flex w-max flex-col items-center gap-10">
        {/* pt-15: os números e as linhas, acima do componente. */}
        <AnatomyCallouts callouts={buttons} className="pt-15">
          <Pages page={1} />
        </AnatomyCallouts>
        <AnatomyCallouts callouts={simple} className="pt-15">
          <SimplePages />
        </AnatomyCallouts>
      </div>
    </Example>
  )
}
