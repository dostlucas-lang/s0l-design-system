import { AnnotationNumber, Example } from "../layout/doc"
import { MembersEmpty } from "./empty-state-content"

// Direção: não é tópico nos boards. Vem da prop `direction` do componente e
// da regra "Use botões empilhados em espaços menores" (Largura e layout).
// O mesmo Empty State nas duas direções, com 320px e duas ações.

export function EmptyStateDirectionExample() {
  return (
    <Example label="Direções do Empty State Nenhum membro na equipe, com as ações Convidar e Importar lista: 1. Inline, com as ações lado a lado; 2. Stacked, com as ações empilhadas em toda a largura">
      <div className="grid w-[354px] grid-cols-[14px_1fr] items-center gap-x-5 gap-y-10">
        <AnnotationNumber number={1} />
        <MembersEmpty direction="inline" two className="w-80" />
        <AnnotationNumber number={2} />
        <MembersEmpty direction="stacked" two className="w-80" />
      </div>
    </Example>
  )
}
