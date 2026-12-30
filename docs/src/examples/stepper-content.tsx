import { Stepper, type StepperStep } from "@/components/ui/stepper"

// Conteúdo comum dos exemplos do Stepper: a criação de um projeto em três
// etapas. Nos boards são o cadastro de um token (Celular, E-mail, Instalar
// token) e uma cobrança (Pagadores e beneficiários, Dados da cobrança,
// Identificação e descrição), de um negócio específico.

/** Só com a label, para o Horizontal. */
export const steps: StepperStep[] = [
  { label: "Detalhes" },
  { label: "Equipe" },
  { label: "Revisão" },
]

/** Com a description, para o Vertical. */
export const describedSteps: StepperStep[] = [
  {
    label: "Detalhes",
    description: "Defina o nome, o prazo e o objetivo do projeto.",
  },
  {
    label: "Equipe",
    description: "Convide as pessoas que vão participar e defina os papéis.",
  },
  {
    label: "Revisão",
    description: "Confira as informações antes de publicar o projeto.",
  },
]

/**
 * O erro do acesso livre: a etapa 2 ativa sem a 1 concluída. O componente
 * marca como Success tudo o que vem antes da etapa atual, então aqui são dois
 * Steppers reais emendados: a primeira etapa vem de um que ainda não começou,
 * e as outras, de um que está na etapa 2.
 */
export function SkippedStepper({
  type = "horizontal",
  steps,
}: {
  type?: "horizontal" | "vertical"
  steps: StepperStep[]
}) {
  return type === "horizontal" ? (
    <div className="flex w-full items-center gap-4">
      <Stepper
        steps={steps}
        currentStep={0}
        className="w-auto [&>li:not(:first-child)]:hidden"
      />
      <Stepper
        steps={steps}
        currentStep={2}
        className="flex-1 [&>li:first-child]:hidden"
      />
    </div>
  ) : (
    <div className="flex w-full flex-col">
      <Stepper
        type="vertical"
        steps={steps}
        currentStep={0}
        className="[&>li:not(:first-child)]:hidden"
      />
      <Stepper
        type="vertical"
        steps={steps}
        currentStep={2}
        className="[&>li:first-child]:hidden"
      />
    </div>
  )
}
