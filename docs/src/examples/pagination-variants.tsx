import { PaginationLink, PaginationRoot } from "@/components/ui/pagination"

import { AnnotationNumber, Example } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { useForcedStates } from "../layout/forced-states"
import { Pages, SimplePages } from "./pagination-content"

// Figma: Documentações DS IB (Rascunho), Estados, Tamanhos e Tipos do
// Pagination (nodes 535:26237, 535:26267 e 535:26284).

const states = [
  {},
  { "data-force-hover": "" },
  { "data-force-focus": "" },
  { "data-force-active": "" },
  { isActive: true },
  { disabled: true },
]

// Um Button Page por estado, um embaixo do outro (pedido da pessoa). No board,
// os números pulam o 5 (1, 2, 3, 4, 6, 7); aqui seguem a lista.
export function PaginationStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do botão da página 1: 1. Default, só o número; 2. Hover, com um fundo claro; 3. Focus, com o contorno de foco; 4. Pressed, com um fundo mais forte; 5. Active, preenchido com a cor principal; 6. Disabled, apagado">
      <PaginationRoot
        size="sm"
        className="inline-grid grid-cols-[14px_auto] items-center gap-6"
      >
        {states.map((state, index) => (
          <div key={index} className="contents">
            <AnnotationNumber number={index + 1} />
            <PaginationLink {...state}>1</PaginationLink>
          </div>
        ))}
      </PaginationRoot>
    </Example>
  )
}

// O Medium (424px) passa da largura do box: só ele é reduzido.
export function PaginationSizesExample() {
  return (
    <Example label="Dois Paginations de sete páginas, com a página 1 ativa: 1. Small, com botões de 32px; 2. Medium, com botões de 40px">
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={1} />
          <FitWidth>
            <Pages page={1} pageCount={7} />
          </FitWidth>
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationNumber number={2} />
          <FitWidth>
            <Pages page={1} pageCount={7} size="md" />
          </FitWidth>
        </div>
      </div>
    </Example>
  )
}

// O número fica em cima de cada tipo, como nos Tamanhos (pedido da pessoa).
export function PaginationTypesExample() {
  return (
    <Example label="1. Buttons: as setas e os botões das páginas 1 a 7, com a 1 ativa; 2. Simple: as setas e, entre elas, o texto Página 1, 1 a 5 de 50 itens">
      <div className="flex w-max flex-col gap-10">
        <div className="flex flex-col items-start gap-6">
          <AnnotationNumber number={1} />
          <Pages page={1} pageCount={7} />
        </div>
        <div className="flex flex-col items-start gap-6">
          <AnnotationNumber number={2} />
          <SimplePages />
        </div>
      </div>
    </Example>
  )
}
