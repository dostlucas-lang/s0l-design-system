import { InformationCircleIcon } from "@hugeicons/core-free-icons"

import { Tag } from "@/components/ui/tag"

import { AnnotationLabel, AnnotationNumber, Example } from "../layout/doc"
import { noop, statuses, tagIcon } from "./tag-content"

// Estados, Cor e ênfase e Tamanhos da Tag. Os números ficam à esquerda, com
// 24px entre as linhas, como nos boards.

// Figma: nodes 427:45016 (IB) e 2179:18968 (APP). "Pagamento recorrente", do
// APP, virou "Relatório mensal".
export function TagStatesExample() {
  return (
    <Example label="Estados da Tag Relatório mensal, com o X de remover: 1. Default, texto e X escuros; 2. Disabled, texto e X apagados">
      <div className="inline-grid grid-cols-[14px_auto] items-center gap-6">
        <AnnotationNumber number={1} />
        <Tag onDismiss={noop}>Relatório mensal</Tag>
        <AnnotationNumber number={2} />
        <Tag onDismiss={noop} disabled>
          Relatório mensal
        </Tag>
      </div>
    </Example>
  )
}

// Figma: node 2179:18761 (APP). O IB só tem uma ênfase.
export function TagColorsExample() {
  return (
    <Example label="Cores da Tag, nas colunas Soft, com fundo claro, e Strong, com fundo forte: 1. Neutral, Rascunho; 2. Accent, Aguardando; 3. Info, Em análise; 4. Success, Concluído; 5. Warning, Pendente; 6. Danger, Atrasado">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center gap-6">
        <span />
        <AnnotationLabel>Soft</AnnotationLabel>
        <AnnotationLabel>Strong</AnnotationLabel>
        {statuses.map(({ color, label, icon }, i) => (
          <div key={color} className="contents">
            <AnnotationNumber number={i + 1} />
            {(["soft", "strong"] as const).map((emphasis) => (
              <Tag
                key={emphasis}
                color={color}
                emphasis={emphasis}
                icon={tagIcon(icon)}
              >
                {label}
              </Tag>
            ))}
          </div>
        ))}
      </div>
    </Example>
  )
}

// Figma: node 427:44977 (IB). O APP só tem um tamanho.
export function TagSizesExample() {
  return (
    <Example label="Tamanhos da Tag, com a label Rascunho e só com ícone: 1. Small, com 24px de altura; 2. Medium, com 32px">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center gap-6">
        {(["sm", "md"] as const).map((size, i) => (
          <div key={size} className="contents">
            <AnnotationNumber number={i + 1} />
            <Tag size={size}>Rascunho</Tag>
            <Tag size={size} iconOnly icon={tagIcon(InformationCircleIcon)} />
          </div>
        ))}
      </div>
    </Example>
  )
}
