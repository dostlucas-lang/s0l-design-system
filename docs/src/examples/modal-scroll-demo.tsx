import { useRef } from "react"

import {
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"

import { StaticModal } from "../layout/overlays"
import { useScrollLoop } from "../layout/scroll-loop"
import {
  ConfirmActions,
  OverlayScreen,
  PrivacyText,
  ScaledModal,
  privacyTitle,
} from "./modal-content"

// Altura e rolagem, animado como no Drawer: no board, o texto longo aparece
// parado, com a barra de rolagem.
// - `ModalScrollDemo` (Cuidado): o Body real rola até o fim e volta, com o
//   Header e o Footer parados.
// - `PageScrollDemo` (Não fazer): o Modal passa da altura da tela e quem rola
//   é a página: o título sai por cima, e as ações só aparecem no fim. O
//   componente impede isso (`max-h-[calc(100dvh-2rem)]`): a cópia parada não
//   tem o limite.

export function ModalScrollDemo() {
  const body = useRef<HTMLDivElement>(null)
  useScrollLoop(body)

  return (
    <ScaledModal>
      {/* 505px: os 367px do board, na escala. */}
      <StaticModal className="h-[505px]">
        <ModalHeader>
          <ModalTitle>{privacyTitle}</ModalTitle>
        </ModalHeader>
        <ModalBody ref={body}>
          <PrivacyText />
        </ModalBody>
        <ModalFooter>
          <ConfirmActions label="Aceitar e continuar" />
        </ModalFooter>
      </StaticModal>
    </ScaledModal>
  )
}

export function PageScrollDemo() {
  const page = useRef<HTMLDivElement>(null)
  useScrollLoop(page)

  return (
    <OverlayScreen>
      <div
        ref={page}
        className="absolute inset-0 [scrollbar-width:thin] [scrollbar-color:var(--s0l-background-inverse-default)_var(--s0l-background-secondary)] overflow-y-auto"
      >
        <div className="flex justify-center py-4">
          <StaticModal>
            <ModalHeader>
              <ModalTitle>{privacyTitle}</ModalTitle>
            </ModalHeader>
            <ModalBody className="flex-none overflow-visible">
              <PrivacyText />
            </ModalBody>
            <ModalFooter>
              <ConfirmActions label="Aceitar e continuar" />
            </ModalFooter>
          </StaticModal>
        </div>
      </div>
    </OverlayScreen>
  )
}
