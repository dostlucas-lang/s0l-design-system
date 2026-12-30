import { InformationCircleIcon, Share08Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

// Conteúdo comum dos exemplos do Tooltip: os triggers e os textos. Conteúdo
// genérico, no lugar dos termos bancários dos boards: "TED" e "CVV dinâmico" →
// "SLA"; "Saldo disponível" → "Compartilhar"; "Seu cartão virtual expira" → "O
// link expira"; "Transferências acima de R$ 5 mil…" → "Arquivos acima de 25
// MB…".

/** O ícone Info de 24px, o trigger dos boards. */
export function InfoTrigger({ focused = false }: { focused?: boolean }) {
  return (
    <span
      data-part="trigger"
      className={cn(
        "flex rounded-xs text-icon-primary",
        // O Focus do DS: 3px de traço, a 2px do ícone.
        focused &&
          "outline-3 outline-offset-2 outline-border-accent-strong outline-solid"
      )}
    >
      <HugeiconsIcon icon={InformationCircleIcon} className="size-6" />
    </span>
  )
}

/** Um botão só com ícone, de 32px (no board, o de reticências). */
export function ShareButton() {
  return (
    <Button variant="ghost" size="sm" iconOnly aria-label={SHARE}>
      <HugeiconsIcon icon={Share08Icon} />
    </Button>
  )
}

export const SHARE = "Compartilhar"
export const SLA = "Tempo máximo para responder a uma solicitação."
