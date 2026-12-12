import type { ReactNode } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Figma: Documentações DS IB (Rascunho), Estados do Breadcrumb (node
// 450:2774). Um item por linha, numerado, com 24px entre as linhas: os links
// em Default, Hover e Focus (fixos com data-force-*), a página atual
// (Active) e o link Disabled. Cores e traço do componente real; no board, o
// link é branco e a página atual é azul, o contrário do componente.

/** Um item sozinho num Breadcrumb, para mostrar um estado. */
function SingleItem({ children }: { children: ReactNode }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>{children}</BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

// "Extrato" no board; trocado por um nível genérico.
const label = "Configurações"

export function BreadcrumbStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do item do Breadcrumb Configurações: 1. Default; 2. Hover, com um traço embaixo; 3. Focus, com o contorno de foco; 4. Active, a página atual, em outra cor; 5. Disabled, apagado">
      <div className="inline-grid grid-cols-[14px_auto] items-center gap-6">
        <AnnotationNumber number={1} />
        <SingleItem>
          <BreadcrumbLink href="#">{label}</BreadcrumbLink>
        </SingleItem>
        <AnnotationNumber number={2} />
        <SingleItem>
          <BreadcrumbLink href="#" data-force-hover="">
            {label}
          </BreadcrumbLink>
        </SingleItem>
        <AnnotationNumber number={3} />
        <SingleItem>
          <BreadcrumbLink href="#" data-force-focus="">
            {label}
          </BreadcrumbLink>
        </SingleItem>
        <AnnotationNumber number={4} />
        <SingleItem>
          <BreadcrumbPage>{label}</BreadcrumbPage>
        </SingleItem>
        <AnnotationNumber number={5} />
        <SingleItem>
          <BreadcrumbLink href="#" disabled>
            {label}
          </BreadcrumbLink>
        </SingleItem>
      </div>
    </Example>
  )
}
