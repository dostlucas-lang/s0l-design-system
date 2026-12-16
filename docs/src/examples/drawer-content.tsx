import type { CSSProperties, ReactNode, Ref } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { InputText } from "@/components/ui/input-text"
import {
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"
import { RadioButton, RadioGroup } from "@/components/ui/radio-button"
import { Timeline, TimelineItem } from "@/components/ui/timeline"

// Peças comuns dos exemplos do Drawer.
//
// O Drawer real abre num portal, preso à lateral da tela: não cabe na
// moldura. `StaticDrawer` é uma cópia parada com a superfície do
// `DrawerContent` (lado direito: Background/Primary, borda esquerda
// Border/Primary, Shadow/X-Large; as classes não são exportadas pelo
// componente, então ficam copiadas aqui) e as partes reais dele (Header,
// Title, Body, Footer). O `Drawer` fechado dá às partes o contexto do
// Dialog (o Title e o fechar do Header), sem abrir nada. O Modal da
// comparação é montado do mesmo jeito (`StaticModal`).
//
// Escala: o board (de outra marca, "Documentações DS IB (Rascunho)") mostra o
// Drawer de 460px reduzido a 360px (a borda de 0,783px é 1px na escala
// 360/460), e as telas com o Drawer reduzido a 240px. Aqui, o Drawer tem as
// medidas do DS (460 × 768px) e é reduzido na mesma escala do board
// (`Scaled`): as anotações e o ponteiro ficam fora da redução, no tamanho
// real, como no board.
//
// Conteúdo: o board usa "Pagadores Cadastrados" e um histórico com CPF e
// {{placeholders}}; aqui, o histórico de um documento, com pessoas
// inventadas, e o cadastro de um contato no lugar do de um pagador.

/** O Drawer do DS: 460px (`w-[min(460px,100%)]`); a altura é a da tela. */
export const DRAWER = { width: 460, height: 768 }
/** O Drawer sozinho no board: 360px de largura. */
export const DRAWER_SCALE = 360 / DRAWER.width
/** Uma tela de desktop com o Drawer: 728 × 768px (380 × 401px no board). */
export const SCREEN = { width: 728, height: 768 }
/** As telas do board mostram o Drawer com 240px de largura. */
export const SCREEN_SCALE = 240 / DRAWER.width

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

/** A superfície do `DrawerContent` no lado direito (classes copiadas). */
export const drawerSurfaceClassName =
  "flex flex-col border-l border-border-primary bg-background-primary text-text-primary shadow-xl outline-none"

/** A cópia parada do Drawer: 460px de largura, a altura de quem usa. */
export function StaticDrawer({
  children,
  className,
  style,
  ref,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLDivElement>
}) {
  return (
    <Drawer open={false}>
      <div
        data-slot="drawer-content"
        data-side="right"
        ref={ref}
        className={cn(drawerSurfaceClassName, "h-full w-115", className)}
        style={style}
      >
        {children}
      </div>
    </Drawer>
  )
}

/** A superfície do `ModalContent` (classes copiadas): 496px, cantos de 8px. */
export function StaticModal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <Modal open={false}>
      <div
        data-slot="modal-content"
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

// Histórico --------------------------------------------------------------

export const historyTitle = "Histórico"

const history = [
  ["21/01/2026 às 10h30", "Documento aprovado", "Por Mariana Lopes"],
  ["20/01/2026 às 16h45", "Comentário adicionado", "Por Rafael Costa"],
  ["20/01/2026 às 09h12", "Revisão solicitada", "Por Mariana Lopes"],
  ["19/01/2026 às 14h03", "Documento editado", "Por Rafael Costa"],
  ["18/01/2026 às 11h20", "Enviado para aprovação", "Por Rafael Costa"],
  ["15/01/2026 às 10h30", "Documento criado", "Por Rafael Costa"],
]

/** O histórico com o Timeline do DS; `count` limita os itens. */
export function HistoryTimeline({
  count = history.length,
}: {
  count?: number
}) {
  return (
    <Timeline>
      {history.slice(0, count).map(([date, title, by]) => (
        <TimelineItem key={date} date={date} title={title} headingLevel={false}>
          {by}
        </TimelineItem>
      ))}
    </Timeline>
  )
}

/**
 * O Drawer do histórico, como no board: Header com o Title e o fechar, o
 * Body com o Timeline (mais alto que o espaço: rola) e o Footer com Fechar.
 */
export function HistoryDrawer({
  className,
  style,
  bodyClassName,
  bodyRef,
  surfaceRef,
}: {
  className?: string
  style?: CSSProperties
  bodyClassName?: string
  /** O Body real, para a animação de rolagem. */
  bodyRef?: Ref<HTMLDivElement>
  /** A superfície inteira, para a rolagem sem Header e Footer fixos. */
  surfaceRef?: Ref<HTMLDivElement>
}) {
  return (
    <StaticDrawer ref={surfaceRef} className={className} style={style}>
      <DrawerHeader>
        <DrawerTitle>{historyTitle}</DrawerTitle>
      </DrawerHeader>
      <DrawerBody ref={bodyRef} className={bodyClassName}>
        <HistoryTimeline />
      </DrawerBody>
      <DrawerFooter>
        <Button>Fechar</Button>
      </DrawerFooter>
    </StaticDrawer>
  )
}

// Exportar relatório (o conteúdo curto da comparação com o Modal) -------

export const exportTitle = "Exportar relatório"

export function ExportContent() {
  return (
    <>
      <ModalDescription>
        O relatório será exportado com informações exibidas na tela
      </ModalDescription>
      <RadioGroup
        label="Selecione o formato do arquivo"
        direction="horizontal"
        defaultValue="pdf"
      >
        <RadioButton value="pdf" label="PDF" />
        <RadioButton value="csv" label="CSV" />
        <RadioButton value="xlsx" label="XLSX" />
      </RadioGroup>
    </>
  )
}

export function ExportActions() {
  return (
    <>
      <Button variant="secondary">Cancelar</Button>
      <Button>Exportar</Button>
    </>
  )
}

/** O Modal de exportação (o uso certo do Modal). */
export function ExportModal() {
  return (
    <StaticModal>
      <ModalHeader>
        <ModalTitle>{exportTitle}</ModalTitle>
      </ModalHeader>
      <ModalBody className="gap-6">
        <ExportContent />
      </ModalBody>
      <ModalFooter>
        <ExportActions />
      </ModalFooter>
    </StaticModal>
  )
}

/** O histórico num Modal (Não fazer): o conteúdo longo rola no Modal. */
export function HistoryModal() {
  return (
    <StaticModal className="h-110">
      <ModalHeader>
        <ModalTitle>{historyTitle}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <HistoryTimeline />
      </ModalBody>
      <ModalFooter>
        <Button>Fechar</Button>
      </ModalFooter>
    </StaticModal>
  )
}

/** A exportação num Drawer (Não fazer): o Body fica quase vazio. */
export function ExportDrawer() {
  return (
    <StaticDrawer className="h-192">
      <DrawerHeader>
        <DrawerTitle>{exportTitle}</DrawerTitle>
      </DrawerHeader>
      {/* A Description do Modal vira texto comum no Body do Drawer. */}
      <DrawerBody>
        <p className="text-body-medium text-text-primary">
          O relatório será exportado com informações exibidas na tela
        </p>
        <RadioGroup
          label="Selecione o formato do arquivo"
          direction="horizontal"
          defaultValue="pdf"
        >
          <RadioButton value="pdf" label="PDF" />
          <RadioButton value="csv" label="CSV" />
          <RadioButton value="xlsx" label="XLSX" />
        </RadioGroup>
      </DrawerBody>
      <DrawerFooter>
        <ExportActions />
      </DrawerFooter>
    </StaticDrawer>
  )
}

// Novo contato (o conteúdo extenso da comparação com uma nova página) ----

export const contactTitle = "Novo contato"

/** As seções do cadastro: título e campos (rótulo e valor). */
export const contactSections: { title: string; fields: [string, string][] }[] =
  [
    {
      title: "Dados pessoais",
      fields: [
        ["Nome completo", "Ana Paula Souza"],
        ["Data de nascimento", "12/05/1990"],
      ],
    },
    {
      title: "Endereço",
      fields: [
        ["CEP", "01310-100"],
        ["Logradouro", "Avenida Paulista"],
        ["Número", "1000"],
        ["Cidade", "São Paulo"],
        ["Estado", "SP"],
      ],
    },
    {
      title: "Contato",
      fields: [
        ["Telefone", "(11) 91234-5678"],
        ["E-mail", "ana.souza@email.com"],
      ],
    },
  ]

export function ContactField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return <InputText label={label} defaultValue={value} />
}

export function ContactActions() {
  return (
    <>
      <Button variant="secondary">Cancelar</Button>
      <Button>Cadastrar contato</Button>
    </>
  )
}

/** O cadastro inteiro num Drawer (Não fazer): o Body rola por muito tempo. */
export function ContactDrawer() {
  return (
    <StaticDrawer className="h-192">
      <DrawerHeader>
        <DrawerTitle>{contactTitle}</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        {contactSections.map(({ title, fields }) => (
          <section key={title} className="flex flex-col gap-4">
            <h3 className="text-heading-small text-text-primary">{title}</h3>
            {fields.map(([label, value]) => (
              <ContactField key={label} label={label} value={value} />
            ))}
          </section>
        ))}
      </DrawerBody>
      <DrawerFooter>
        <ContactActions />
      </DrawerFooter>
    </StaticDrawer>
  )
}

// Telas ------------------------------------------------------------------

/**
 * Uma tela de desktop (728 × 768px, no tamanho real) com o fundo da página;
 * os filhos ficam por cima, posicionados por quem usa (o overlay, o Drawer
 * preso à direita).
 */
export function DesktopScreen({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-background-primary",
        className
      )}
      style={{ width: SCREEN.width, height: SCREEN.height }}
    >
      {children}
    </div>
  )
}

/** O overlay do componente (o Backdrop: Background/Overlay). */
export function Overlay({ className }: { className?: string }) {
  return (
    <span className={cn("absolute inset-0 bg-background-overlay", className)} />
  )
}
