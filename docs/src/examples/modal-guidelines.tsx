import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputText } from "@/components/ui/input-text"
import {
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"

import { Example, Scenario } from "../layout/doc"
import { Overlay, StaticModal } from "../layout/overlays"
import { MiniButton, MiniModal, MiniScreen } from "../layout/schematic"
import { StaticToast } from "../layout/static-toast"
import {
  ContactActions,
  ContactField,
  ExportModal,
  contactSections,
  contactTitle,
} from "./drawer-content"
import {
  ConfirmActions,
  ContactModal,
  DeleteButton,
  MODAL_SCALE,
  OverlayScreen,
  ScaledModal,
  TextModal,
  deleteDocument,
} from "./modal-content"
import { ModalScrollDemo, PageScrollDemo } from "./modal-scroll-demo"

// Regras de uso do Modal (Figma: IB, seção 1382:5196; APP, seção
// 2305:29751). Cópias paradas do componente, com as medidas do DS, reduzidas
// na escala dos boards (ver `modal-content.tsx`).

// Altura e rolagem -------------------------------------------------------

export function HeightDoExample() {
  return (
    <Example
      kind="do"
      label="Modal Cadastrar contato com uma mensagem de duas linhas, que cabe sem rolagem, e as ações Cancelar e Cadastrar"
    >
      <ScaledModal>
        <ContactModal />
      </ScaledModal>
    </Example>
  )
}

export function HeightCautionExample() {
  return (
    <Example
      kind="caution"
      label="Animação em loop: Modal Política de privacidade com um texto mais longo que o espaço. O Body rola até o fim e volta ao topo, com a barra de rolagem acompanhando, enquanto o título e as ações Cancelar e Aceitar e continuar ficam parados"
    >
      <ModalScrollDemo />
    </Example>
  )
}

export function HeightDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop, numa tela: o Modal Política de privacidade é mais alto que a tela, e a página rola no lugar dele. O título sai pela parte de cima, e as ações Cancelar e Aceitar e continuar só aparecem no fim da rolagem"
    >
      <PageScrollDemo />
    </Example>
  )
}

// Posicionamento ("Altura e posicionamento", no APP) ---------------------

// Esquemas de uma tela web e de uma mobile, só com formas (pedido da pessoa;
// no board, o Modal num celular). O Modal mobile tem 164px: os 328px do
// componente numa tela de 360px, na metade do tamanho, com 8px (16px) de cada
// lado. O board repete no Não fazer o Modal com rolagem mais alto que a tela,
// que já está em Altura e rolagem; aqui, a regra do alinhamento.

const line = "bg-[#9747ff]"

/** O Modal em miniatura, com as ações alinhadas à direita, como no DS. */
function SchematicModal({ mobile = false }: { mobile?: boolean }) {
  return (
    <MiniModal
      className={cn("max-w-none shrink-0 shadow-xl", mobile && "w-41")}
      actions={
        <>
          <MiniButton variant="secondary" size="sm" className="ml-auto" />
          <MiniButton variant="primary" size="sm" />
        </>
      }
    />
  )
}

/** A legenda da margem: branco sobre o roxo de anotação, como no board. */
function MarginBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute top-1/2 mt-2 bg-[#9747ff] px-1 text-body-small whitespace-nowrap text-white",
        className
      )}
    >
      16px
    </span>
  )
}

/** O Modal no centro, ligado por linhas às quatro bordas da tela. */
function CenteredModal({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center">
      <span className={cn("w-px flex-1", line)} />
      <div className="relative flex w-full items-center">
        <span className={cn("h-px flex-1", line)} />
        <SchematicModal mobile={mobile} />
        <span className={cn("h-px flex-1", line)} />
        {mobile && (
          <>
            <MarginBadge className="left-0 -translate-x-1/2" />
            <MarginBadge className="right-0 translate-x-1/2" />
          </>
        )}
      </div>
      <span className={cn("w-px flex-1", line)} />
    </div>
  )
}

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois esquemas de tela, com o Modal no centro. Web: linhas ligam o Modal às quatro bordas da página, com a mesma distância em cima e embaixo e dos dois lados. Mobile: o Modal ocupa a largura da tela, com 16px de margem de cada lado, e a mesma distância em cima e embaixo"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Web">
          <MiniScreen device="web">
            <CenteredModal />
          </MiniScreen>
        </Scenario>
        <Scenario title="Mobile">
          <MiniScreen device="mobile">
            <CenteredModal mobile />
          </MiniScreen>
        </Scenario>
      </div>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois esquemas de tela, com o Modal fora do centro. Web: o Modal no canto inferior direito da página. Mobile: o Modal preso à base da tela"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Web">
          <MiniScreen device="web">
            <div className="absolute right-3 bottom-3">
              <SchematicModal />
            </div>
          </MiniScreen>
        </Scenario>
        <Scenario title="Mobile">
          <MiniScreen device="mobile">
            <div className="absolute inset-x-0 bottom-2 flex justify-center">
              <SchematicModal mobile />
            </div>
          </MiniScreen>
        </Scenario>
      </div>
    </Example>
  )
}

// Modal de confirmação ---------------------------------------------------

export function ConfirmationDoExample() {
  return (
    <Example
      kind="do"
      label="Modal Aprovar relatório: Você está prestes a aprovar o relatório anual de vendas para publicação. As ações são Cancelar e, em destaque, Aprovar"
    >
      <ScaledModal>
        <TextModal
          title="Aprovar relatório"
          actions={<ConfirmActions label="Aprovar" />}
        >
          Você está prestes a aprovar o relatório anual de vendas para
          publicação.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

export function ConfirmationDontExample() {
  return (
    <Example
      kind="dont"
      label="Modal Confirmar operação, com um texto vago: Esta ação irá atualizar as informações selecionadas. A única ação é Aprovar, sem a opção de cancelar"
    >
      <ScaledModal>
        <TextModal
          title="Confirmar operação"
          actions={<Button>Aprovar</Button>}
        >
          Esta ação irá atualizar as informações selecionadas.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

// Modal destrutivo -------------------------------------------------------

export function DestructiveDoExample() {
  return (
    <Example
      kind="do"
      label="Modal Excluir projeto: O projeto será removido permanentemente da conta e deixará de receber atualizações. As ações são Cancelar e Excluir, um botão primário vermelho com o ícone de lixeira"
    >
      <ScaledModal>
        <TextModal
          title="Excluir projeto"
          actions={
            <>
              <Button variant="secondary">Cancelar</Button>
              <DeleteButton />
            </>
          }
        >
          O projeto será removido permanentemente da conta e deixará de receber
          atualizações.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

// No board, o Excluir segue primário, e a regra "não altere a hierarquia"
// fica sem exemplo: aqui, ele é secundário.
export function DestructiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Modal Remover item, com um texto ambíguo: O item selecionado será removido do sistema. A única ação é Excluir, um botão secundário vermelho, sem a opção de cancelar"
    >
      <ScaledModal>
        <TextModal
          title="Remover item"
          actions={<DeleteButton variant="secondary" />}
        >
          O item selecionado será removido do sistema.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

// Modal passivo ----------------------------------------------------------

export function PassiveDoExample() {
  return (
    <Example
      kind="do"
      label="Modal Manutenção programada: O sistema ficará indisponível no dia 15/06, das 23h às 02h, para atualização dos serviços. A única ação é Fechar"
    >
      <ScaledModal>
        <TextModal
          title="Manutenção programada"
          actions={<Button>Fechar</Button>}
        >
          O sistema ficará indisponível no dia{" "}
          <strong>15/06, das 23h às 02h</strong>, para atualização dos serviços.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

export function PassiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Modal Manutenção programada, sem data nem consequência: Em breve realizaremos uma atualização em nossos sistemas. A única ação é Fechar"
    >
      <ScaledModal>
        <TextModal
          title="Manutenção programada"
          actions={<Button>Fechar</Button>}
        >
          Em breve realizaremos uma atualização em nossos sistemas.
        </TextModal>
      </ScaledModal>
    </Example>
  )
}

// Modal de tarefa --------------------------------------------------------

export function TaskDoExample() {
  return (
    <Example
      kind="do"
      label="Modal Exportar relatório, com um texto curto, a escolha do formato do arquivo (PDF, CSV ou XLSX) e as ações Cancelar e Exportar"
    >
      <ScaledModal>
        <ExportModal />
      </ScaledModal>
    </Example>
  )
}

/** O cadastro inteiro num Modal (685px: os 497px do board, na escala). */
export function TaskDontExample() {
  return (
    <Example
      kind="dont"
      label="O cadastro Novo contato inteiro num Modal: Dados pessoais, Endereço e Contato empilhados num Body que rola por muito tempo, com as ações Cancelar e Cadastrar contato"
    >
      <ScaledModal>
        <StaticModal className="h-[685px]">
          <ModalHeader>
            <ModalTitle>{contactTitle}</ModalTitle>
          </ModalHeader>
          <ModalBody className="gap-6">
            {contactSections.map(({ title, fields }) => (
              <section key={title} className="flex flex-col gap-4">
                <h3 className="text-heading-small text-text-primary">
                  {title}
                </h3>
                {fields.map(([label, value]) => (
                  <ContactField key={label} label={label} value={value} />
                ))}
              </section>
            ))}
          </ModalBody>
          <ModalFooter>
            <ContactActions />
          </ModalFooter>
        </StaticModal>
      </ScaledModal>
    </Example>
  )
}

// Sobreposição ("Empilhamento" nos boards) -------------------------------

function ChangeModal() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-1/2">
      <TextModal
        title="Confirmar alteração"
        actions={<ConfirmActions label="Confirmar" />}
      >
        Deseja realmente alterar o limite de armazenamento para{" "}
        <strong>50 GB</strong>?
      </TextModal>
    </div>
  )
}

export function OverlapDoExample() {
  return (
    <Example
      kind="do"
      label="Numa tela coberta pelo overlay, um só Modal aberto: Confirmar alteração, com as ações Cancelar e Confirmar"
    >
      <OverlayScreen>
        <ChangeModal />
      </OverlayScreen>
    </Example>
  )
}

export function OverlapDontExample() {
  return (
    <Example
      kind="dont"
      label="Numa tela, dois Modais abertos: Alterar limite, escurecido por um segundo overlay, e por cima dele Confirmar alteração, que cobre quase todo o de trás"
    >
      <OverlayScreen>
        <div className="absolute top-1/2 left-1/2 -translate-1/2">
          <StaticModal>
            <ModalHeader>
              <ModalTitle>Alterar limite</ModalTitle>
            </ModalHeader>
            <ModalBody className="gap-4">
              <InputText label="Limite atual" defaultValue="20 GB" />
              <InputText label="Novo limite" defaultValue="50 GB" />
            </ModalBody>
            <ModalFooter>
              <ConfirmActions label="Alterar" />
            </ModalFooter>
          </StaticModal>
        </div>
        <Overlay />
        <ChangeModal />
      </OverlayScreen>
    </Example>
  )
}

// Modal ou Toast? --------------------------------------------------------

// Os dois na mesma escala, para manter o tamanho relativo do DS (o Toast tem
// 380px; nos boards, os dois aparecem com 360px).

function ScaledToast({ children }: { children: ReactNode }) {
  return (
    <ScaledModal width={380} scale={MODAL_SCALE}>
      {children}
    </ScaledModal>
  )
}

export function ModalOrToastDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Toast: a mensagem de sucesso O documento foi excluído. Modal: Excluir documento, que pergunta se a pessoa deseja realmente excluir o documento definitivamente, com as ações Cancelar e Excluir"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Toast">
          <ScaledToast>
            <StaticToast color="success">O documento foi excluído</StaticToast>
          </ScaledToast>
        </Scenario>
        <Scenario title="Modal">
          <ScaledModal>
            <TextModal
              title={deleteDocument.title}
              actions={
                <>
                  <Button variant="secondary">Cancelar</Button>
                  <DeleteButton />
                </>
              }
            >
              {deleteDocument.text}
            </TextModal>
          </ScaledModal>
        </Scenario>
      </div>
    </Example>
  )
}

export function ModalOrToastDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários, com as funções trocadas. Toast: Excluir documento, com a pergunta e as ações Excluir e Cancelar numa mensagem que some sozinha. Modal: Documento excluído, que interrompe a tela só para dizer que o documento foi excluído com sucesso, com a ação Fechar"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Toast">
          <ScaledToast>
            <StaticToast
              color="danger"
              title={deleteDocument.title}
              actions={["Excluir", "Cancelar"]}
            >
              {deleteDocument.text}
            </StaticToast>
          </ScaledToast>
        </Scenario>
        <Scenario title="Modal">
          <ScaledModal>
            <TextModal
              title="Documento excluído"
              actions={<Button>Fechar</Button>}
            >
              O documento foi excluído com sucesso.
            </TextModal>
          </ScaledModal>
        </Scenario>
      </div>
    </Example>
  )
}
