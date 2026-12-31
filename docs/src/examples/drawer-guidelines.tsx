import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import {
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalBody,
} from "@/components/ui/modal"

import { AnnotationLabel, Example } from "../layout/doc"
import { Overlay, Scaled, StaticModal } from "../layout/overlays"
import { Trail } from "./breadcrumb-trail"
import {
  ContactActions,
  ContactDrawer,
  ContactField,
  DRAWER,
  DRAWER_SCALE,
  DesktopScreen,
  ExportDrawer,
  ExportModal,
  HistoryDrawer,
  HistoryModal,
  SCREEN,
  SCREEN_SCALE,
  contactSections,
  contactTitle,
} from "./drawer-content"
import { DrawerMotionDemo } from "./drawer-motion-demo"
import { DrawerScrollDemo } from "./drawer-scroll-demo"

// Regras de uso do Drawer (Figma: seção 1398:4788). Os exemplos são cópias
// paradas do componente (ver `drawer-content.tsx`), com as medidas do DS e
// reduzidas na escala do board; as anotações ficam no tamanho real.

// Altura e rolagem -------------------------------------------------------

/** O Drawer de 360px do board (o de 460px reduzido). */
function ScaledDrawer({
  children,
  scale = DRAWER_SCALE,
}: {
  children: React.ReactNode
  scale?: number
}) {
  return (
    <Scaled width={DRAWER.width} height={DRAWER.height} scale={scale}>
      {children}
    </Scaled>
  )
}

export function HeightDoExample() {
  return (
    <Example
      kind="do"
      label="Animação em loop: Drawer Histórico com a lista mais longa que o espaço. O Body rola até o fim e volta ao topo, com a barra de rolagem acompanhando, enquanto o Header, com o título, e o Footer, com o botão Fechar, ficam parados"
    >
      <DrawerScrollDemo />
    </Example>
  )
}

export function HeightDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop: Drawer Histórico com a lista mais longa que o espaço. O Drawer inteiro rola até o fim e volta ao topo: o Header, com o título, sai pela parte de cima e o Footer, com o botão Fechar, só aparece no fim da lista"
    >
      <DrawerScrollDemo fixed={false} />
    </Example>
  )
}

// Sobreposição ("Empilhamento" no board) --------------------------------

function ScaledScreen({ children }: { children: React.ReactNode }) {
  return (
    <Scaled width={SCREEN.width} height={SCREEN.height} scale={SCREEN_SCALE}>
      <DesktopScreen>{children}</DesktopScreen>
    </Scaled>
  )
}

export function OverlapDoExample() {
  return (
    <Example
      kind="do"
      label="Numa tela, um Drawer Histórico aberto à direita, escurecido por um segundo overlay, e por cima dele um Modal As alterações não foram salvas, com Voltar e Sair"
    >
      <ScaledScreen>
        <Overlay />
        <HistoryDrawer className="absolute inset-y-0 right-0" />
        <Overlay />
        <div className="absolute top-1/2 left-1/2 -translate-1/2">
          <StaticModal>
            <ModalHeader>
              <ModalTitle>As alterações não foram salvas</ModalTitle>
            </ModalHeader>
            <ModalBody>
              <ModalDescription>
                Deseja realmente sair sem salvar as alterações?
              </ModalDescription>
            </ModalBody>
            <ModalFooter>
              <Button variant="secondary">Voltar</Button>
              <Button>Sair</Button>
            </ModalFooter>
          </StaticModal>
        </div>
      </ScaledScreen>
    </Example>
  )
}

export function OverlapDontExample() {
  return (
    <Example
      kind="dont"
      label="Numa tela, dois Drawers Histórico abertos à direita: o de trás, escurecido por um segundo overlay, aparece um pouco à esquerda do da frente"
    >
      <ScaledScreen>
        <Overlay />
        {/* O de trás, deslocado (50px no board, na escala da tela). */}
        <HistoryDrawer className="absolute inset-y-0 right-24" />
        <Overlay />
        <HistoryDrawer className="absolute inset-y-0 right-0" />
      </ScaledScreen>
    </Example>
  )
}

// Movimento --------------------------------------------------------------

export function MotionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação em loop, numa tela: o ponteiro clica no botão Ver histórico, no centro, e o Drawer Histórico entra pela direita, sobre o overlay. Depois o ponteiro clica no botão de fechar e o Drawer sai pela direita"
    >
      <DrawerMotionDemo motion="slide" />
    </Example>
  )
}

export function MotionDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop, numa tela: o ponteiro clica no botão Ver histórico e o Drawer Histórico surge já no lugar, sem entrar pela lateral. Depois o ponteiro clica no botão de fechar e o Drawer some do mesmo jeito"
    >
      <DrawerMotionDemo motion="instant" />
    </Example>
  )
}

// Drawer ou Modal? -------------------------------------------------------

// Os dois na mesma escala (a do Drawer sozinho no board), para manter o
// tamanho relativo do DS: o Modal tem 496px e o Drawer, 460px (no board,
// os dois aparecem com 360px).
const MODAL = { width: 496 }

function ModalScenario({
  height,
  children,
}: {
  height: number
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>Modal</AnnotationLabel>
      <Scaled width={MODAL.width} height={height} scale={DRAWER_SCALE}>
        {children}
      </Scaled>
    </div>
  )
}

function DrawerScenario({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>Drawer</AnnotationLabel>
      <ScaledDrawer>{children}</ScaledDrawer>
    </div>
  )
}

export function ModalOrDrawerDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Modal: Exportar relatório, com um texto curto, a escolha do formato (PDF, CSV ou XLSX) e as ações Cancelar e Exportar. Drawer: Histórico, com a lista longa de eventos de um documento, que rola, e o botão Fechar"
    >
      <div className="flex flex-col gap-10">
        <ModalScenario height={272}>
          <ExportModal />
        </ModalScenario>
        <DrawerScenario>
          <HistoryDrawer />
        </DrawerScenario>
      </div>
    </Example>
  )
}

export function ModalOrDrawerDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Modal: o Histórico, com a lista longa de eventos espremida e rolando dentro do Modal. Drawer: Exportar relatório, com o texto curto e a escolha do formato no alto e o resto do Drawer vazio até as ações Cancelar e Exportar"
    >
      <div className="flex flex-col gap-10">
        <ModalScenario height={440}>
          <HistoryModal />
        </ModalScenario>
        <DrawerScenario>
          <ExportDrawer />
        </DrawerScenario>
      </div>
    </Example>
  )
}

// Drawer ou nova página? -------------------------------------------------

/** A página do cadastro: 960 × 896px, reduzida a 400px como no board. */
const PAGE = { width: 960, height: 896 }
const PAGE_SCALE = 400 / PAGE.width

/**
 * Uma página do produto em miniatura, com o cadastro inteiro: o Breadcrumb
 * real, o título com o voltar e o formulário em colunas, com as ações no
 * fim. Sem a barra lateral do board (pedido da pessoa).
 */
function ContactPage() {
  return (
    <div className="flex size-full bg-background-primary">
      <div className="flex min-w-0 flex-1 flex-col gap-6 p-10">
        <Trail links={["Contatos"]} page={contactTitle} />
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="md" iconOnly aria-label="Voltar">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </Button>
          <h2 className="text-heading-medium text-text-primary">
            {contactTitle}
          </h2>
        </div>
        {contactSections.map(({ title, fields }) => (
          <section key={title} className="flex flex-col gap-4">
            <h3 className="text-heading-small text-text-primary">{title}</h3>
            <div className="grid grid-cols-3 gap-4">
              {fields.map(([label, value]) => (
                <ContactField key={label} label={label} value={value} />
              ))}
            </div>
          </section>
        ))}
        <div className="mt-auto flex justify-end gap-4">
          <ContactActions />
        </div>
      </div>
    </div>
  )
}

export function PageDoExample() {
  return (
    <Example
      kind="do"
      label="Uma página inteira para o cadastro Novo contato: o Breadcrumb Contatos > Novo contato, o título com o botão de voltar e o formulário em colunas, com Dados pessoais, Endereço e Contato, e as ações Cancelar e Cadastrar contato no fim"
    >
      <Scaled width={PAGE.width} height={PAGE.height} scale={PAGE_SCALE}>
        <ContactPage />
      </Scaled>
    </Example>
  )
}

export function PageDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo cadastro Novo contato num Drawer: Dados pessoais, Endereço e Contato empilhados num Body que rola por muito tempo, com Cancelar e Cadastrar contato no Footer"
    >
      <ScaledDrawer>
        <ContactDrawer />
      </ScaledDrawer>
    </Example>
  )
}
