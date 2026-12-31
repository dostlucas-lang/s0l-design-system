import { ProgressBar } from "@/components/ui/progress-bar"
import { Button } from "@/components/ui/button"
import { Card, CardMoreActions, type CardProps } from "@/components/ui/card"

// Conteúdo comum dos exemplos do Card (fora da Anatomia, que usa o conteúdo
// genérico). O board usa contas bancárias ("XPTO Brasil Tecnologia Ltda.",
// CNPJ, "296621-6 | Escrow", saldo na Tag, "Ir para a conta"); trocadas por
// projetos de uma equipe, que servem a qualquer produto.

export const noop = () => {}

export type Project = {
  label: string
  description: string
  details: string
  tag: string
}

export const projects = {
  site: {
    label: "Site institucional",
    description: "Equipe de Marketing",
    details: "12 tarefas | 3 pendentes",
    tag: "Em andamento",
  },
  app: {
    label: "Aplicativo de agendamento",
    description: "Equipe de Produto",
    details: "28 tarefas | 9 pendentes",
    tag: "Em revisão",
  },
  // O título longo do Transbordo.
  campaigns: {
    label: "Planejamento de campanhas e eventos regionais",
    description: "Equipe de Comunicação",
    details: "40 tarefas | 15 pendentes",
    tag: "Em andamento",
  },
} satisfies Record<string, Project>

/**
 * Um Card de projeto. `actions` liga o More Actions e o Footer com "Abrir
 * projeto" (os Buttons não disparam o Card). `repeated`: um de vários Cards,
 * com o botão Secondary no lugar do Primary.
 */
export function ProjectCard({
  project = projects.site,
  actions = false,
  repeated = false,
  ...props
}: {
  project?: Project
  actions?: boolean
  repeated?: boolean
} & Omit<CardProps, "label" | "description" | "details" | "tag">) {
  return (
    <Card
      label={project.label}
      description={project.description}
      details={project.details}
      tag={project.tag}
      moreActions={actions && <CardMoreActions />}
      footer={
        actions && (
          <Button variant={repeated ? "secondary" : "primary"}>
            Abrir projeto
          </Button>
        )
      }
      {...props}
    />
  )
}

/**
 * Conteúdo do Custom (o Slot só aparece na Anatomia): o progresso de um
 * projeto, com a Progress Bar do DS.
 */
export function ProgressContent() {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-col">
        <span className="text-label-medium text-text-primary">
          Tarefas concluídas
        </span>
        <span className="text-body-medium text-text-secondary">
          Site institucional
        </span>
      </div>
      <ProgressBar
        className="w-full"
        value={75}
        labelLeft="9 de 12"
        labelRight="75%"
        showLabelLeft
        showLabelRight
      />
    </div>
  )
}
