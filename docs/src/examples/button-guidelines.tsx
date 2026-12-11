import type { ReactNode } from "react"
import {
  ArrowDown01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Atom01Icon,
  Cancel01Icon,
  CubeIcon,
  Delete01Icon,
  DnaIcon,
  FloppyDiskIcon,
  Download01Icon,
  Edit03Icon,
  FilterIcon,
  MoreHorizontalIcon,
  PuzzleIcon,
  SparklesIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { TrashIcon } from "@/components/ui/input-file"
import { cn } from "@/lib/utils"

import { AnnotationLabel, Example } from "../layout/doc"
import {
  AnnotationArrow,
  MarginFrame,
  MiniButton,
  MiniModal,
  MiniPage,
  StaticTooltip,
} from "../layout/schematic"

// Exemplos de "Fazer" / "Não fazer" do Button. Sempre que dá, são esquemáticos
// (só formas, com o Button real e uma barra no lugar da label). Labels e
// ícones reais aparecem quando são o assunto da regra: uso de ícone, apenas
// ícone, labels concisas, chevron do menu e "mais ações".

/** Ícone real de um Button, à esquerda ou (com `end`) à direita da label. */
function Icon({
  icon,
  end = false,
  className,
}: {
  icon: IconSvgElement
  end?: boolean
  className?: string
}) {
  return (
    <HugeiconsIcon
      icon={icon}
      data-icon={end ? "inline-end" : "inline-start"}
      className={className}
    />
  )
}

// Botão primário ------------------------------------------------------------

export function PrimaryDoExample() {
  return (
    <Example
      kind="do"
      label="Formulário numa janela com um único botão primário para a ação principal, seguido de um botão secundário"
    >
      <MiniPage
        actions={
          <>
            <MiniButton variant="primary" />
            <MiniButton variant="secondary" />
          </>
        }
      />
    </Example>
  )
}

export function PrimaryDontExample() {
  return (
    <Example
      kind="dont"
      label="Formulário numa janela com dois botões primários lado a lado, sem uma ação principal clara"
    >
      <MiniPage
        actions={
          <>
            <MiniButton variant="primary" />
            <MiniButton variant="primary" />
          </>
        }
      />
    </Example>
  )
}

// Uso de ícone --------------------------------------------------------------

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="Botões com ícones que reforçam a ação: Baixar com ícone de download à esquerda, Próximo com seta à direita e Filtrar com ícone de filtro à esquerda e chevron à direita"
    >
      <div className="flex flex-col items-start gap-4">
        <Button variant="primary">
          <Icon icon={Download01Icon} />
          Baixar
        </Button>
        <Button variant="secondary">
          Próximo
          <Icon icon={ArrowRight02Icon} end />
        </Button>
        <Button variant="secondary">
          <Icon icon={FilterIcon} />
          Filtrar
          <Icon icon={ArrowDown01Icon} end />
        </Button>
      </div>
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="Botões com ícones que não combinam com a ação: Salvar com ícone de brilhos, decorativo, e Enviar com ícone de peça de quebra-cabeça"
    >
      <div className="flex flex-col items-start gap-4">
        <Button variant="primary">
          <Icon icon={SparklesIcon} />
          Salvar
        </Button>
        <Button variant="secondary">
          <Icon icon={PuzzleIcon} />
          Enviar
        </Button>
      </div>
    </Example>
  )
}

// Apenas ícone --------------------------------------------------------------

// Botões secundários só com ícone. No "Fazer", cada um com um Tooltip aberto,
// fixo acima e centralizado, dizendo a ação; no "Não fazer", ícones difíceis
// de reconhecer e sem Tooltip.

const recognizable = [
  { label: "Editar", icon: Edit03Icon },
  { label: "Baixar", icon: Download01Icon },
  { label: "Excluir", icon: TrashIcon, danger: true },
]

const obscure = [
  { label: "Editar", icon: Atom01Icon },
  { label: "Baixar", icon: DnaIcon },
  { label: "Excluir", icon: CubeIcon, danger: true },
]

export function IconOnlyDoExample() {
  return (
    <Example
      kind="do"
      label="Botões secundários só com ícone, fáceis de reconhecer, cada um com um Tooltip dizendo a ação: lápis para Editar, seta para baixo para Baixar e lixeira vermelha para Excluir"
      className="pt-28"
    >
      <div className="flex gap-12">
        {recognizable.map(({ label, icon, danger }) => (
          <StaticTooltip key={label} label={label}>
            <Button
              variant="secondary"
              iconOnly
              danger={danger}
              aria-label={label}
            >
              <HugeiconsIcon icon={icon} />
            </Button>
          </StaticTooltip>
        ))}
      </div>
    </Example>
  )
}

export function IconOnlyDontExample() {
  return (
    <Example
      kind="dont"
      label="Botões secundários só com ícones abstratos, como átomo, DNA e cubo, que não dizem qual é a ação, e sem Tooltip"
      className="pt-28"
    >
      <div className="flex gap-12">
        {obscure.map(({ label, icon, danger }) => (
          <Button
            key={label}
            variant="secondary"
            iconOnly
            danger={danger}
            aria-label={label}
          >
            <HugeiconsIcon icon={icon} />
          </Button>
        ))}
      </div>
    </Example>
  )
}

// Labels concisas -----------------------------------------------------------

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Botão com a label curta Salvar alterações, em uma linha"
    >
      <Button variant="primary">Salvar alterações</Button>
    </Example>
  )
}

export function LabelDontExample() {
  const label = "Salvar todas as alterações deste formulário"
  return (
    <Example
      kind="dont"
      label={`Botões com a label longa "${label}": em um ela quebra em duas linhas, no outro é cortada com reticências`}
    >
      <div className="flex flex-col items-start gap-4">
        <Button
          variant="primary"
          className="h-auto w-48 py-2 whitespace-normal"
        >
          {label}
        </Button>
        <Button variant="primary" className="w-48">
          <span className="min-w-0 truncate">{label}</span>
        </Button>
      </div>
    </Example>
  )
}

// Ação destrutiva -----------------------------------------------------------

/**
 * Um modal aberto, desenhado com as medidas do Modal do DS
 * (components/ui/modal.tsx): título com o botão de fechar, texto e as ações
 * alinhadas à direita. O Modal real abre num portal, centralizado na tela, e
 * não cabe dentro da moldura. Os botões são o Button real.
 */
function StaticModal({
  title,
  children,
  actions,
  stacked = false,
}: {
  title: string
  children: ReactNode
  actions: ReactNode
  /** As ações empilhadas em largura total, 16px entre elas. */
  stacked?: boolean
}) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-md border border-border-secondary bg-background-primary text-text-primary shadow-xl">
      <div className="flex items-start">
        <p className="flex-1 p-6 text-heading-small">{title}</p>
        <div className="flex py-4 pr-4">
          <Button
            variant="ghost"
            iconOnly
            aria-label="Fechar"
            className="text-icon-primary"
          >
            <HugeiconsIcon icon={Cancel01Icon} />
          </Button>
        </div>
      </div>
      <p className="px-6 pb-6 text-body-medium">{children}</p>
      <div
        className={cn(
          "flex gap-4 px-6 pb-6",
          stacked ? "flex-col *:w-full" : "flex-wrap items-center justify-end"
        )}
      >
        {actions}
      </div>
    </div>
  )
}

/** O modal de confirmação de exclusão de um contato. */
function DeleteConfirmModal({ destructive }: { destructive: ReactNode }) {
  return (
    <StaticModal
      title="Excluir contato"
      actions={
        <>
          <Button variant="secondary">Voltar</Button>
          {destructive}
        </>
      }
    >
      Tem certeza que deseja excluir este contato? Essa ação não poderá ser
      desfeita.
    </StaticModal>
  )
}

/**
 * Os dois cenários do botão destrutivo, cada um com a sua legenda: o modal de
 * confirmação e uma página em miniatura.
 */
function DestructiveScenarios({
  modalLabel,
  modalAction,
  pageLabel,
  pageActions,
}: {
  modalLabel: string
  modalAction: ReactNode
  pageLabel: string
  pageActions: ReactNode
}) {
  return (
    <div className="flex w-90 flex-col gap-10">
      <div className="flex flex-col gap-6">
        <AnnotationLabel>{modalLabel}</AnnotationLabel>
        <DeleteConfirmModal destructive={modalAction} />
      </div>
      <div className="flex flex-col gap-6">
        <AnnotationLabel>{pageLabel}</AnnotationLabel>
        <MiniPage actions={pageActions} />
      </div>
    </div>
  )
}

export function DestructiveDoExample() {
  return (
    <Example
      kind="do"
      label="Num modal de confirmação para excluir um contato, a ação destrutiva Excluir é o botão primário vermelho, com ícone de lixeira, ao lado de Voltar. Numa página com um formulário, a ação destrutiva é um botão ghost vermelho, ao lado do botão primário"
    >
      <DestructiveScenarios
        modalLabel="Confirmação → Botão destrutivo primário"
        modalAction={
          <Button variant="primary" danger>
            <Icon icon={Delete01Icon} />
            Excluir
          </Button>
        }
        pageLabel="Outros cenários → Botão destrutivo ghost"
        pageActions={
          <>
            <MiniButton variant="primary" />
            <MiniButton variant="ghost" danger />
          </>
        }
      />
    </Example>
  )
}

export function DestructiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Num modal de confirmação para excluir um contato, a ação destrutiva Excluir aparece como botão ghost. Numa página com um formulário, a ação destrutiva aparece como botão primário vermelho"
    >
      <DestructiveScenarios
        modalLabel="Confirmação → Botão destrutivo ghost"
        modalAction={
          <Button variant="ghost" danger>
            <Icon icon={Delete01Icon} />
            Excluir
          </Button>
        }
        pageLabel="Outros cenários → Botão destrutivo primário"
        pageActions={
          <>
            <MiniButton variant="secondary" />
            <MiniButton variant="primary" danger />
          </>
        }
      />
    </Example>
  )
}

// Botão com menu ------------------------------------------------------------

/**
 * O ponteiro do mouse da animação. É a seta do sistema, não uma peça do DS:
 * preto com contorno branco, para aparecer sobre qualquer fundo.
 */
export function Cursor({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 24"
      width={16}
      height={24}
      aria-hidden
      className={className}
    >
      <path
        d="M1 1v19.5l5-4.8 3.3 7.3 3-1.3-3.3-7.2H16z"
        fill="#000"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  )
}

const exportOptions = ["PDF", "Planilha (CSV)", "Imagem (PNG)"]

/**
 * Um menu aberto, com as medidas do Dropdown do DS
 * (components/ui/dropdown.tsx): o Dropdown real abre num portal, fora da
 * moldura. A posição vem em `className`, 12px abaixo do botão.
 */
function DemoMenu({
  options,
  className,
}: {
  options: string[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "absolute left-0 flex w-67 origin-top-left flex-col gap-2 rounded-md border border-border-secondary bg-background-primary p-2 shadow-md",
        className
      )}
    >
      {options.map((option) => (
        <span
          key={option}
          className="flex items-center rounded-md px-3 py-2 text-body-medium text-text-primary"
        >
          {option}
        </span>
      ))}
    </div>
  )
}

export function MenuDoExample() {
  // Animação em loop (classes menu-demo-* em index.css): o ponteiro passa
  // sobre o botão, clica, o menu abre com 3 opções, o ponteiro clica fora e o
  // menu fecha. Com movimento reduzido, mostra só o menu aberto.
  return (
    <Example
      kind="do"
      label="Animação em loop: o ponteiro do mouse clica no botão Exportar, que tem um chevron para baixo à direita da label, e abre logo abaixo um menu com as opções PDF, Planilha (CSV) e Imagem (PNG). Depois o ponteiro clica fora e o menu fecha"
    >
      <div className="relative h-64 w-80">
        <Button variant="secondary" className="absolute top-6 left-0">
          {/* Hover e pressed do Button, que só aparecem com o mouse real. */}
          <span className="menu-demo-hover pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-hover" />
          <span className="menu-demo-pressed pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-pressed" />
          Exportar
          <Icon icon={ArrowDown01Icon} end className="menu-demo-chevron" />
        </Button>

        <DemoMenu
          options={exportOptions}
          className="menu-demo-menu top-[76px]"
        />

        <Cursor className="menu-demo-cursor absolute top-0 left-0 z-10" />
      </div>
    </Example>
  )
}

export function MenuDontExample() {
  return (
    <Example
      kind="dont"
      label="Botão Exportar com o ícone de reticências à esquerda da label, em vez do chevron para baixo à direita, com o menu aberto logo abaixo com as opções PDF, Planilha (CSV) e Imagem (PNG)"
    >
      <div className="relative h-64 w-80">
        <Button variant="secondary" className="absolute top-6 left-0">
          <Icon icon={MoreHorizontalIcon} />
          Exportar
        </Button>
        <DemoMenu options={exportOptions} className="top-[76px]" />
      </div>
    </Example>
  )
}

// Botão "mais ações" --------------------------------------------------------

const moreActions = ["Editar", "Duplicar", "Arquivar"]

export function MoreActionsDoExample() {
  // Animação em loop (classes more-demo-* em index.css): o ponteiro entra no
  // botão (hover e Tooltip "Mais ações", que fica enquanto ele está no botão),
  // clica e o menu abre com 3 ações; o ponteiro sai para o lado, clica fora
  // e o menu fecha. Com movimento reduzido, mostra só o menu aberto.
  return (
    <Example
      kind="do"
      label="Animação em loop: o ponteiro do mouse passa sobre o botão só com o ícone de três pontos horizontais, que mostra o Tooltip Mais ações, e clica nele. Abre logo abaixo um menu com as ações Editar, Duplicar e Arquivar. Depois o ponteiro clica fora e o menu fecha"
    >
      <div className="relative h-68 w-80">
        <span className="absolute top-14 left-0">
          <StaticTooltip
            label="Mais ações"
            tooltipClassName="more-demo-tooltip"
          >
            <Button variant="ghost" iconOnly aria-label="Mais ações">
              {/* Hover e pressed do Button, que só aparecem com o mouse real. */}
              <span className="more-demo-hover pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-hover" />
              <span className="more-demo-pressed pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-pressed" />
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </Button>
          </StaticTooltip>
        </span>
        <DemoMenu
          options={moreActions}
          className="more-demo-menu top-[108px]"
        />
        <Cursor className="more-demo-cursor absolute top-0 left-0 z-10" />
      </div>
    </Example>
  )
}

export function MoreActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Botão só com o ícone de chevron para baixo, em vez dos três pontos horizontais, com o ponteiro do mouse sobre ele, o Tooltip Mais ações e o menu aberto logo abaixo com as ações Editar, Duplicar e Arquivar"
    >
      <div className="relative h-68 w-80">
        <span className="absolute top-14 left-0">
          <StaticTooltip label="Mais ações">
            <Button variant="ghost" iconOnly aria-label="Mais ações">
              {/* Em hover: o ponteiro está em cima. */}
              <span className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-hover" />
              <HugeiconsIcon icon={ArrowDown01Icon} />
            </Button>
          </StaticTooltip>
        </span>
        <DemoMenu options={moreActions} className="top-[108px]" />
        {/* No mesmo ponto em que o ponteiro clica na animação do "Fazer". */}
        <Cursor className="absolute top-0 left-0 z-10 translate-x-6 translate-y-20" />
      </div>
    </Example>
  )
}

// Lista de ações ------------------------------------------------------------

// No formato do Figma: cada cenário com a legenda, as margens do container e
// uma seta na ordem de leitura dos botões. Alinhada à esquerda, a ordem vai
// da esquerda para a direita; à direita, da direita para a esquerda. O "Mais
// ações" fica sempre na ponta direita, fora da ordem.

const save = (
  <Button key="save" variant="primary">
    Salvar
  </Button>
)
const edit = (
  <Button key="edit" variant="secondary">
    Editar
  </Button>
)

/**
 * Uma lista de ações dentro das margens do container, com o "Mais ações"
 * sempre na ponta direita. Com `arrow`, mostra a seta da ordem de leitura.
 */
function ActionListRow({
  align,
  buttons,
  arrow = false,
}: {
  align: "start" | "end"
  buttons: ReactNode[]
  arrow?: boolean
}) {
  const start = align === "start"
  return (
    <MarginFrame align={align}>
      <div className="relative flex items-center gap-2">
        {/* Alinhada à esquerda, a seta passa por toda a lista; à direita,
            só pelos botões ordenados, sem o "Mais ações". */}
        {arrow && (
          <AnnotationArrow
            direction={start ? "right" : "left"}
            className={cn(
              "absolute -top-4 left-0",
              start ? "right-0" : "right-12"
            )}
          />
        )}
        {buttons}
        <Button variant="ghost" iconOnly aria-label="Mais ações">
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </Button>
      </div>
    </MarginFrame>
  )
}

/** Um cenário do "Fazer": a legenda com a direção e a lista com a seta. */
function ActionListScenario({
  align,
  buttons,
}: {
  align: "start" | "end"
  buttons: ReactNode[]
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>
        {align === "start" ? "Esquerda → Direita" : "Direita → Esquerda"}
      </AnnotationLabel>
      <ActionListRow align={align} buttons={buttons} arrow />
    </div>
  )
}

export function ActionListDoExample() {
  return (
    <Example
      kind="do"
      label="Lista alinhada à esquerda, ordenada da esquerda para a direita: Salvar (primário), Editar (secundário) e Mais ações. Lista alinhada à direita, ordenada da direita para a esquerda: Salvar (primário) e Editar (secundário) à esquerda dele, com Mais ações sempre na ponta direita"
    >
      <div className="flex flex-col gap-10">
        <ActionListScenario align="start" buttons={[save, edit]} />
        <ActionListScenario align="end" buttons={[edit, save]} />
      </div>
    </Example>
  )
}

export function ActionListDontExample() {
  // Como no Figma: as duas listas com a ordem invertida, sem legenda nem seta,
  // separadas por um "ou" de anotação.
  return (
    <Example
      kind="dont"
      label="Ordem invertida em relação ao alinhamento: uma lista alinhada à esquerda com Editar (secundário) antes de Salvar (primário), ou uma lista alinhada à direita com Salvar (primário) à esquerda de Editar (secundário)"
    >
      <div className="flex flex-col items-center gap-10">
        <ActionListRow align="start" buttons={[edit, save]} />
        <AnnotationLabel>ou</AnnotationLabel>
        <ActionListRow align="end" buttons={[save, edit]} />
      </div>
    </Example>
  )
}

// Ações de rodapé -----------------------------------------------------------

/**
 * Os dois cenários das ações de rodapé, como no Figma: na horizontal, uma
 * página em miniatura e a mesma página com um modal em miniatura aberto;
 * empilhadas, um modal real com as três ações em largura total.
 */
function FooterScenarios({
  horizontal,
  stacked,
}: {
  horizontal: ReactNode
  stacked: ReactNode
}) {
  return (
    <div className="flex w-90 flex-col gap-10">
      <div className="flex flex-col gap-6">
        <AnnotationLabel>Horizontal</AnnotationLabel>
        {horizontal}
      </div>
      <div className="flex flex-col gap-6">
        <AnnotationLabel>Empilhado</AnnotationLabel>
        {stacked}
      </div>
    </div>
  )
}

/** O modal Publicar relatório, com as três ações empilhadas. */
function PublishModal({ actions }: { actions: ReactNode }) {
  return (
    <StaticModal title="Publicar relatório" stacked actions={actions}>
      O relatório ficará visível para todas as pessoas do time. Você pode
      publicá-lo agora ou agendar a publicação.
    </StaticModal>
  )
}

const publishNow = <Button variant="primary">Publicar agora</Button>
const schedule = <Button variant="secondary">Agendar publicação</Button>
const preview = (
  <Button variant="ghost">
    <Icon icon={ViewIcon} />
    Visualizar prévia
  </Button>
)

export function FooterDoExample() {
  // Na horizontal, o ghost no canto esquerdo e o primário no direito, com o
  // secundário ao lado; empilhadas, o primário em cima e o ghost embaixo.
  const actions = (size?: "sm") => (
    <>
      <MiniButton variant="ghost" size={size} />
      <span className="flex-1" />
      <MiniButton variant="secondary" size={size} />
      <MiniButton variant="primary" size={size} />
    </>
  )
  return (
    <Example
      kind="do"
      label="Na horizontal, numa página e num modal aberto sobre ela, o botão ghost no canto esquerdo e o secundário e o primário no canto direito. Empilhadas, num modal Publicar relatório, as ações em largura total de cima para baixo: Publicar agora (primário), Agendar publicação (secundário) e Visualizar prévia (ghost, com ícone)"
    >
      <FooterScenarios
        horizontal={
          <div className="flex flex-col gap-6">
            <MiniPage actions={actions()} />
            <MiniPage
              actions={actions()}
              overlay={<MiniModal actions={actions("sm")} />}
            />
          </div>
        }
        stacked={
          <PublishModal
            actions={
              <>
                {publishNow}
                {schedule}
                {preview}
              </>
            }
          />
        }
      />
    </Example>
  )
}

export function FooterDontExample() {
  return (
    <Example
      kind="dont"
      label="Na horizontal, numa página, a ordem invertida: primário e secundário no canto esquerdo e o ghost no canto direito. Empilhadas, num modal Publicar relatório, a ordem invertida: Visualizar prévia (ghost) em cima, Agendar publicação (secundário) e Publicar agora (primário) embaixo"
    >
      <FooterScenarios
        horizontal={
          <MiniPage
            actions={
              <>
                <MiniButton variant="primary" />
                <MiniButton variant="secondary" />
                <span className="flex-1" />
                <MiniButton variant="ghost" />
              </>
            }
          />
        }
        stacked={
          <PublishModal
            actions={
              <>
                {preview}
                {schedule}
                {publishNow}
              </>
            }
          />
        }
      />
    </Example>
  )
}

// Largura total -------------------------------------------------------------

/** Botões em largura total, numa coluna de 320px, com 12px entre eles. */
function FullWidthStack({ children }: { children: ReactNode }) {
  return <div className="flex w-80 flex-col gap-3">{children}</div>
}

export function FullWidthDoExample() {
  return (
    <Example
      kind="do"
      label="Botões em largura total, numa coluna de 320px, com as labels centralizadas: Salvar (primário), Voltar (secundário) e Excluir (ghost destrutivo, com ícone de lixeira)"
    >
      <FullWidthStack>
        <Button variant="primary" className="w-full">
          Salvar
        </Button>
        <Button variant="secondary" className="w-full">
          Voltar
        </Button>
        <Button variant="ghost" danger className="w-full">
          <Icon icon={Delete01Icon} />
          Excluir
        </Button>
      </FullWidthStack>
    </Example>
  )
}

export function FullWidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Botões só de ícone esticados em largura total, numa coluna de 320px: disquete (primário), seta para a esquerda (secundário) e lixeira (ghost destrutivo)"
    >
      <FullWidthStack>
        <Button
          variant="primary"
          iconOnly
          aria-label="Salvar"
          className="w-full"
        >
          <HugeiconsIcon icon={FloppyDiskIcon} />
        </Button>
        <Button
          variant="secondary"
          iconOnly
          aria-label="Voltar"
          className="w-full"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} />
        </Button>
        <Button
          variant="ghost"
          danger
          iconOnly
          aria-label="Excluir"
          className="w-full"
        >
          <HugeiconsIcon icon={Delete01Icon} />
        </Button>
      </FullWidthStack>
    </Example>
  )
}
