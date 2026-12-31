import type { ReactNode } from "react"

import {
  LevelIndicator,
  LevelIndicatorGroup,
  type LevelIndicatorGroupProps,
  LevelIndicatorLabel,
  type LevelIndicatorLabelPosition,
  type LevelIndicatorProps,
} from "@/components/ui/level-indicator"

// Conteúdo comum dos exemplos do Level Indicator. O componente não tem board
// de documentação no Figma: as escalas (prioridade, força da senha,
// satisfação e nota) foram criadas para esta página.

export type Level = Pick<
  LevelIndicatorGroupProps,
  "count" | "active" | "color"
> & {
  /** O que é medido (Label Left). */
  label?: ReactNode
  /** O nível atual em texto (Label Right). */
  value?: ReactNode
}

/** Os níveis de prioridade: a cor e os itens ativos mudam juntos. */
export const priority = {
  low: { value: "Baixa", active: 1, color: "success" },
  medium: { value: "Média", active: 2, color: "warning" },
  high: { value: "Alta", active: 3, color: "danger" },
} satisfies Record<string, Level>

/** O Level Indicator real, de um grupo, com as labels que houver. */
export function DemoLevel({
  label,
  value,
  size,
  position = "side",
  ...group
}: Level & {
  size?: LevelIndicatorProps["size"]
  position?: LevelIndicatorLabelPosition
}) {
  return (
    <LevelIndicatorLabel
      labelPosition={position}
      labelLeft={label}
      labelRight={value}
    >
      <LevelIndicator size={size}>
        <LevelIndicatorGroup {...group} />
      </LevelIndicator>
    </LevelIndicatorLabel>
  )
}
