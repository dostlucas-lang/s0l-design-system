import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import {
  LevelIndicator,
  LevelIndicatorGroup,
} from "@/components/ui/level-indicator"

import { AnnotationNumber, Example } from "../layout/doc"
import { DemoLevel } from "./level-indicator-content"

// Tamanhos, Cor, Grupos e Posição da label: as propriedades do componente, na
// ordem dele. Os itens são pequenos: um por linha, com o número à esquerda.

function NumberedRows({
  rows,
  className,
}: {
  rows: ReactNode[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "grid w-max grid-cols-[14px_auto] items-center gap-6",
        className
      )}
    >
      {rows.map((row, index) => (
        <div key={index} className="contents">
          <AnnotationNumber number={index + 1} />
          {row}
        </div>
      ))}
    </div>
  )
}

const sizes = ["small", "medium", "large"] as const

export function LevelIndicatorSizesExample() {
  return (
    <Example label="Tamanhos do Level Indicator, com três de cinco itens ativos: 1. Small, itens de 6px de largura; 2. Medium, de 16px; 3. Large, de 28px. A altura é a mesma nos três">
      <NumberedRows
        rows={sizes.map((size) => (
          <DemoLevel key={size} size={size} count={5} active={3} />
        ))}
      />
    </Example>
  )
}

const colors = ["accent", "info", "success", "warning", "danger"] as const

export function LevelIndicatorColorsExample() {
  return (
    <Example label="Cores do Level Indicator, com três de cinco itens ativos: 1. Accent, a cor de destaque da marca; 2. Info, azul; 3. Success, verde; 4. Warning, laranja; 5. Danger, vermelho. Os itens inativos são sempre cinza">
      <NumberedRows
        rows={colors.map((color) => (
          <DemoLevel key={color} color={color} count={5} active={3} />
        ))}
      />
    </Example>
  )
}

// O mesmo nível (4 de 6) nas três divisões: cada grupo é uma faixa da escala.
const ACTIVE = 4
const ITEMS = 6

export function LevelIndicatorGroupsExample() {
  return (
    <Example label="Grupos do Level Indicator, sempre com quatro de seis itens ativos: 1. Um grupo, com os seis itens juntos; 2. Dois grupos, com três itens cada; 3. Três grupos, com dois itens cada. Há um espaço maior entre os grupos">
      <NumberedRows
        rows={[1, 2, 3].map((groups) => {
          const count = ITEMS / groups
          return (
            <LevelIndicator key={groups}>
              {Array.from({ length: groups }, (_, index) => (
                // O componente limita o `active` entre 0 e `count`.
                <LevelIndicatorGroup
                  key={index}
                  count={count}
                  active={ACTIVE - index * count}
                />
              ))}
            </LevelIndicator>
          )
        })}
      />
    </Example>
  )
}

const positions = ["top", "bottom", "side"] as const

export function LevelIndicatorLabelPositionExample() {
  return (
    <Example label="Posições da label do Level Indicator Satisfação, com quatro de cinco itens ativos e o nível Boa: 1. Top, o texto e o nível acima dos itens; 2. Bottom, os dois abaixo dos itens; 3. Side, o texto à esquerda e o nível à direita, na mesma linha dos itens">
      <NumberedRows
        // As labels ficam entre as linhas: mais espaço para separar os itens.
        className="gap-y-10"
        rows={positions.map((position) => (
          <DemoLevel
            key={position}
            position={position}
            size="large"
            label="Satisfação"
            value="Boa"
            count={5}
            active={4}
          />
        ))}
      />
    </Example>
  )
}
