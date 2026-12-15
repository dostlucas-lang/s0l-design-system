import { Chip, type ChipProps } from "@/components/ui/chip"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Figma: Documentações DS APP (Rascunho), Estados do Chip (node 2283:7992).
// Duas colunas, como no board: o Chip simples e o Chip com Menu. Hover e
// Focus são os do componente, ligados por `data-force-hover` e
// `data-force-focus` (useForcedStates). No Active, o Chip com Menu mostra
// as opções escolhidas como o componente faz ("Escrow +1" no board).
// Conteúdo genérico aprovado: "PIX" → "Documentos", "Tipo de conta" →
// "Responsável".

const rows: ChipProps[] = [
  {},
  { "data-force-hover": "" } as ChipProps,
  { active: true },
  { "data-force-focus": "" } as ChipProps,
  { disabled: true },
]

export function ChipStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Chip, cada um com o Chip Documentos e o Chip com Menu Responsável: 1. Default, com contorno; 2. Hover, com o fundo claro sob o contorno; 3. Active, preenchidos, o Chip com Menu mostrando Ana Souza, Bruno Lima; 4. Focus, com o contorno de foco; 5. Disabled, mais claros">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center justify-items-start gap-6">
        {rows.map((row, i) => (
          <div key={i} className="contents">
            <AnnotationNumber number={i + 1} />
            <Chip {...row}>Documentos</Chip>
            <Chip
              menu
              values={row.active ? ["Ana Souza", "Bruno Lima"] : undefined}
              {...row}
            >
              Responsável
            </Chip>
          </div>
        ))}
      </div>
    </Example>
  )
}

// Tamanhos: tópico novo, da prop `size` (texto escrito e aprovado).

export function ChipSizesExample() {
  return (
    <Example label="Tamanhos do Chip, com o Chip Documentos e o Chip com Menu Responsável: 1. Small, com 24px de altura; 2. Medium, com 32px">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center justify-items-start gap-6">
        {(["sm", "md"] as const).map((size, i) => (
          <div key={size} className="contents">
            <AnnotationNumber number={i + 1} />
            <Chip size={size}>Documentos</Chip>
            <Chip size={size} menu>
              Responsável
            </Chip>
          </div>
        ))}
      </div>
    </Example>
  )
}
