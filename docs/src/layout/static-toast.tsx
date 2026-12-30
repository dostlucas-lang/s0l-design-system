import type { ReactNode } from "react"
import {
  Alert02Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"

// Usado no Modal ("Modal ou Toast?") e no Tile (a ação executada).

const toastStyles = {
  success: {
    icon: CheckmarkCircle02Icon,
    text: "text-toast-icon-success",
    ribbon: "bg-toast-icon-success",
  },
  danger: {
    icon: Alert02Icon,
    text: "text-toast-icon-danger",
    ribbon: "bg-toast-icon-danger",
  },
}

/**
 * Uma cópia parada do Toast (380px): o real só aparece na região de
 * notificações da tela. As classes são as de `components/ui/toast.tsx`.
 */
export function StaticToast({
  color,
  title,
  children,
  actions = [],
}: {
  color: keyof typeof toastStyles
  title?: string
  children: ReactNode
  actions?: string[]
}) {
  const { icon, text, ribbon } = toastStyles[color]
  return (
    <div
      data-slot="toast"
      className="flex w-95 items-stretch overflow-hidden rounded-md bg-background-inverse-default text-text-inverse"
    >
      <span className={cn("w-1.5 shrink-0 self-stretch", ribbon)} />
      <div className="flex min-w-0 flex-1 items-start gap-3 p-4">
        <span className="flex min-h-6 shrink-0 items-center">
          <HugeiconsIcon icon={icon} className={cn("size-5", text)} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex min-h-6 flex-col justify-center">
            {title && (
              <p className="text-body-medium font-(--s0l-text-font-weight-bold)">
                {title}
              </p>
            )}
            <p className="text-body-medium">{children}</p>
          </div>
          {actions.length > 0 && (
            <div className="flex gap-4">
              {actions.map((action) => (
                <span
                  key={action}
                  className="inline-flex min-h-5 items-center text-label-medium"
                >
                  {action}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-start py-2 pr-2">
        <Button
          variant="inverse"
          size="sm"
          iconOnly
          aria-label="Fechar notificação"
        >
          <HugeiconsIcon icon={Cancel01Icon} />
        </Button>
      </div>
    </div>
  )
}
