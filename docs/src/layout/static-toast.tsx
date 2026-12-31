import type { ReactNode } from "react"
import {
  Alert02Icon,
  AlertCircleIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"

// Usado na página do Toast, no Modal ("Modal ou Toast?"), no Tile (a ação
// executada) e no Input Text (Ação interna).

const toastStyles = {
  neutral: { icon: InformationCircleIcon, text: "text-icon-inverse-primary" },
  accent: {
    icon: InformationCircleIcon,
    text: "text-toast-icon-accent",
    ribbon: "bg-toast-icon-accent",
  },
  info: {
    icon: InformationCircleIcon,
    text: "text-toast-icon-info",
    ribbon: "bg-toast-icon-info",
  },
  success: {
    icon: CheckmarkCircle02Icon,
    text: "text-toast-icon-success",
    ribbon: "bg-toast-icon-success",
  },
  warning: {
    icon: AlertCircleIcon,
    text: "text-toast-icon-warning",
    ribbon: "bg-toast-icon-warning",
  },
  danger: {
    icon: Alert02Icon,
    text: "text-toast-icon-danger",
    ribbon: "bg-toast-icon-danger",
  },
} satisfies Record<
  string,
  { icon: IconSvgElement; text: string; ribbon?: string }
>

export type StaticToastProps = {
  color?: keyof typeof toastStyles | "loading"
  title?: string
  children: ReactNode
  actions?: readonly string[]
  /** Outro ícone. No componente, só o Neutral troca (`data.icon`). */
  icon?: IconSvgElement
  /** Decoration=Avatar: um Avatar de 32px. */
  avatar?: ReactNode
  /** Decoration=Image: o endereço da imagem. */
  image?: string
  dismissable?: boolean
  className?: string
}

/**
 * Uma cópia parada do Toast (380px): o real só aparece na região de
 * notificações da tela. As classes são as de `components/ui/toast.tsx`.
 */
export function StaticToast({
  color = "neutral",
  title,
  children,
  actions = [],
  icon,
  avatar,
  image,
  dismissable = true,
  className,
}: StaticToastProps) {
  const style: { icon: IconSvgElement; text: string; ribbon?: string } | null =
    color === "loading" ? null : toastStyles[color]
  return (
    <div
      data-slot="toast"
      className={cn(
        "flex w-95 items-stretch overflow-hidden rounded-md bg-background-inverse-primary text-text-inverse-primary",
        className
      )}
    >
      {image ? (
        <img
          src={image}
          alt=""
          className="w-20 shrink-0 self-stretch object-cover"
        />
      ) : (
        style?.ribbon && (
          <span className={cn("w-1.5 shrink-0 self-stretch", style.ribbon)} />
        )
      )}
      <div className="flex min-w-0 flex-1 items-start gap-3 p-4">
        {image ? null : avatar ? (
          <span className="flex shrink-0">{avatar}</span>
        ) : (
          <span
            data-slot="toast-icon"
            className="flex min-h-6 shrink-0 items-center"
          >
            {style ? (
              <HugeiconsIcon
                icon={icon ?? style.icon}
                className={cn("size-5", style.text)}
              />
            ) : (
              <Spinner size={20} className="text-icon-inverse-primary" />
            )}
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div
            className={cn(
              "flex flex-col justify-center",
              avatar && !image ? "min-h-8" : "min-h-6"
            )}
          >
            {title && (
              <p
                data-slot="toast-title"
                className="text-body-medium font-(--s0l-text-font-weight-bold)"
              >
                {title}
              </p>
            )}
            <p data-slot="toast-description" className="text-body-medium">
              {children}
            </p>
          </div>
          {actions.length > 0 && (
            <div className="flex gap-4">
              {actions.map((action) => (
                <span
                  key={action}
                  data-slot="toast-action"
                  className="inline-flex min-h-5 items-center text-label-medium"
                >
                  {action}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      {dismissable && (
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
      )}
    </div>
  )
}
