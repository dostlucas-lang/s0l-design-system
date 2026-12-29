import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  Alert02Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Delete01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import {
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"

import { Overlay, Scaled, StaticModal } from "../layout/overlays"

// Peças comuns dos exemplos do Modal.
//
// Escala: os dois boards ("Documentações DS IB" e "DS APP", rascunhos de
// outra marca) mostram o Modal de 496px reduzido a 360px, e a 320px nas
// telas do IB. Aqui, o Modal tem as medidas do DS e é reduzido nas mesmas
// escalas (`ScaledModal`).
//
// Conteúdo: os boards usam pagadores, pagamentos, chaves e limites Pix e o
// Internet Banking; aqui, contatos, documentos, projetos e um sistema
// qualquer.

/** O Modal do DS: 496px de largura (`w-[min(496px,…)]`). */
export const MODAL_WIDTH = 496
/** O Modal sozinho no board: 360px de largura. */
export const MODAL_SCALE = 360 / MODAL_WIDTH
/** O Modal nas telas do board: 320px, numa tela de 400px. */
export const SCREEN_SCALE = 320 / MODAL_WIDTH

/** Reduz o conteúdo (de `width`) na escala do board, com a altura dele. */
export function ScaledModal({
  children,
  width = MODAL_WIDTH,
  scale = MODAL_SCALE,
}: {
  children: ReactNode
  width?: number
  scale?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Scaled width={width} height={height} scale={scale}>
      <div ref={ref}>{children}</div>
    </Scaled>
  )
}

/** Um Modal de texto (Content=Text): o título, a mensagem e as ações. */
export function TextModal({
  title,
  children,
  actions,
  className,
}: {
  title: string
  children: ReactNode
  actions: ReactNode
  className?: string
}) {
  return (
    <StaticModal className={className}>
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <ModalDescription>{children}</ModalDescription>
      </ModalBody>
      <ModalFooter>{actions}</ModalFooter>
    </StaticModal>
  )
}

/** Cancelar (Secondary) e a ação principal (Primary), como no board. */
export function ConfirmActions({ label }: { label: string }) {
  return (
    <>
      <Button variant="secondary">Cancelar</Button>
      <Button>{label}</Button>
    </>
  )
}

/** A ação destrutiva, com o ícone de excluir. */
export function DeleteButton({ variant }: { variant?: "secondary" }) {
  return (
    <Button danger variant={variant}>
      <HugeiconsIcon icon={Delete01Icon} data-icon="inline-start" />
      Excluir
    </Button>
  )
}

/** O cadastro de um contato ("Cadastrar pagador" no board). */
export function ContactModal({ className }: { className?: string }) {
  return (
    <TextModal
      title="Cadastrar contato"
      actions={<ConfirmActions label="Cadastrar" />}
      className={className}
    >
      O novo contato será cadastrado e adicionado à lista disponível para envio
      de mensagens.
    </TextModal>
  )
}

/** Excluir um documento: a decisão crítica da comparação com o Toast. */
export const deleteDocument = {
  title: "Excluir documento",
  text: "Deseja realmente excluir o documento definitivamente? Essa ação não poderá ser desfeita.",
}

/** O texto longo dos exemplos de rolagem. */
export const privacyTitle = "Política de privacidade"

const privacy = [
  "A sua privacidade é importante para nós. É nossa política respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar neste site e em outros sites que possuímos e operamos.",
  "Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemos isso por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.",
  "Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, nós os protegemos por meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.",
  "Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.",
  "Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.",
]

export function PrivacyText() {
  return (
    <ModalDescription render={<div />}>
      {privacy.map((text) => (
        <p key={text} className="not-first:mt-6">
          {text}
        </p>
      ))}
    </ModalDescription>
  )
}

/** Uma tela de desktop coberta pelo overlay (400px no board). */
export const DESKTOP = { width: 400 / SCREEN_SCALE, height: 290 / SCREEN_SCALE }

export function OverlayScreen({ children }: { children: ReactNode }) {
  return (
    <Scaled width={DESKTOP.width} height={DESKTOP.height} scale={SCREEN_SCALE}>
      <div className="relative size-full overflow-hidden bg-background-primary">
        <Overlay />
        {children}
      </div>
    </Scaled>
  )
}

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
