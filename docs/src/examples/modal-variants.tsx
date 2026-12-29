import { InputText } from "@/components/ui/input-text"
import {
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"

import { AnnotationNumber, Example } from "../layout/doc"
import { StaticModal } from "../layout/overlays"
import { ConfirmActions, ContactModal, ScaledModal } from "./modal-content"

// Conteúdo (a propriedade Content do Figma do DS: Text e Custom). Não está
// nos boards; o tópico foi escrito a partir do componente e aprovado.

export function ModalContentExample() {
  return (
    <Example label="Dois tipos de conteúdo. 1. Text: Modal Cadastrar contato, com uma mensagem curta e as ações Cancelar e Cadastrar. 2. Custom: Modal Editar perfil, com os campos Nome e E-mail e as ações Cancelar e Salvar">
      <div className="grid grid-cols-[auto_auto] items-start gap-x-6 gap-y-10">
        <AnnotationNumber number={1} />
        <ScaledModal>
          <ContactModal />
        </ScaledModal>
        <AnnotationNumber number={2} />
        <ScaledModal>
          <StaticModal>
            <ModalHeader>
              <ModalTitle>Editar perfil</ModalTitle>
            </ModalHeader>
            <ModalBody className="gap-4">
              <InputText label="Nome" defaultValue="Ana Paula Souza" />
              <InputText label="E-mail" defaultValue="ana.souza@email.com" />
            </ModalBody>
            <ModalFooter>
              <ConfirmActions label="Salvar" />
            </ModalFooter>
          </StaticModal>
        </ScaledModal>
      </div>
    </Example>
  )
}
