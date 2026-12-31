import { Fragment, type ReactNode } from "react"

import { Stats } from "@/components/ui/stats"

import { AnnotationNumber, Example } from "../layout/doc"
import { metrics } from "./stats-content"

// Exemplos das propriedades do Stats. Sem board no Figma: textos escritos a
// partir do componente e aprovados pela pessoa.

/** Um item por linha, com o número à esquerda. */
function Numbered({ children }: { children: ReactNode[] }) {
  return (
    <div className="inline-grid w-max grid-cols-[14px_auto] gap-x-6 gap-y-10">
      {children.map((child, index) => (
        <Fragment key={index}>
          <AnnotationNumber number={index + 1} />
          {child}
        </Fragment>
      ))}
    </div>
  )
}

const [files, , tasks] = metrics

export function StatsSizesExample() {
  return (
    <Example label="Tamanhos do Stats, com Arquivos enviados, 1.248, Últimos 30 dias. Só o tamanho do número muda: 1. Small; 2. Medium; 3. Large">
      <Numbered>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Stats
            key={size}
            size={size}
            label={files.label}
            value={files.value}
            description="Últimos 30 dias"
          />
        ))}
      </Numbered>
    </Example>
  )
}

export function StatsTrendExample() {
  return (
    <Example label="Tendência do Stats: 1. Positive, Arquivos enviados, 1.248, com a seta para cima e 12% em verde; 2. Negative, Tarefas concluídas, 94%, com a seta para baixo e 3% em vermelho">
      <Numbered>
        {[files, tasks].map((metric) => (
          <Stats key={metric.label} size="md" {...metric} />
        ))}
      </Numbered>
    </Example>
  )
}
