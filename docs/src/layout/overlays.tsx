import type { ReactNode, Ref } from "react"

import { cn } from "@/lib/utils"
import { Modal } from "@/components/ui/modal"

// Peças dos exemplos com overlays, usadas em mais de uma página (Drawer e
// Modal): a redução fixa na escala do board, a cópia parada do Modal e o
// overlay. O Modal real abre num portal, centralizado na tela: não cabe na
// moldura. O `Modal` fechado dá às partes o contexto do Dialog, sem abrir
// nada.

/**
 * Reduz o conteúdo (de `width` × `height`, no tamanho real) na escala
 * `scale`, ocupando só o tamanho reduzido no layout. É a redução fixa do
 * board (como a moldura do contêiner no Alert); o `Example` ainda reduz o
 * box inteiro se ele não couber.
 */
export function Scaled({
  width,
  height,
  scale,
  children,
  className,
  innerClassName,
}: {
  width: number
  height: number
  scale: number
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  return (
    <div
      className={cn("relative shrink-0", className)}
      style={{ width: width * scale, height: height * scale }}
    >
      <div
        className={cn("absolute top-0 left-0 origin-top-left", innerClassName)}
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

/** A superfície do `ModalContent` (classes copiadas): 496px, cantos de 8px. */
export function StaticModal({
  children,
  className,
  ref,
}: {
  children: ReactNode
  className?: string
  ref?: Ref<HTMLDivElement>
}) {
  return (
    <Modal open={false}>
      <div
        data-slot="modal-content"
        ref={ref}
        className={cn(
          "flex w-124 flex-col overflow-hidden rounded-md border border-border-secondary bg-background-primary text-text-primary shadow-xl",
          className
        )}
      >
        {children}
      </div>
    </Modal>
  )
}

/** O overlay do componente (o Backdrop: Background/Overlay). */
export function Overlay({ className }: { className?: string }) {
  return (
    <span className={cn("absolute inset-0 bg-background-overlay", className)} />
  )
}
