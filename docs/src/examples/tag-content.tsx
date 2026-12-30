import {
  Alert02Icon,
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  File01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import type { TagProps } from "@/components/ui/tag"

// Conteúdo comum dos exemplos da Tag: os status dos boards, um para cada cor.
// "Recebível" (APP), de um negócio específico, virou "Rascunho", o do IB. "Em
// análise" é da cor Info, que os boards não têm.

export type Status = {
  color: NonNullable<TagProps["color"]>
  label: string
  icon: typeof Clock01Icon
}

export const statuses: Status[] = [
  { color: "neutral", label: "Rascunho", icon: File01Icon },
  { color: "accent", label: "Aguardando", icon: Clock01Icon },
  { color: "info", label: "Em análise", icon: InformationCircleIcon },
  { color: "success", label: "Concluído", icon: CheckmarkCircle02Icon },
  { color: "warning", label: "Pendente", icon: AlertCircleIcon },
  { color: "danger", label: "Atrasado", icon: Alert02Icon },
]

export const tagIcon = (icon: Status["icon"]) => <HugeiconsIcon icon={icon} />

/** Os exemplos são `inert`: o X só precisa aparecer. */
export const noop = () => {}
