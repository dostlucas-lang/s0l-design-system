import type { ReactNode } from "react"
import {
  Copy01Icon,
  Download04Icon,
  Share08Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import {
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHandler,
  BottomSheetHeader,
  BottomSheetTitle,
  bottomSheetPopupClassName,
} from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
} from "@/components/ui/dropdown"
import { HugeiconsIcon } from "@/components/ui/icon"
import { InputText } from "@/components/ui/input-text"

// Peças comuns dos exemplos do Bottom Sheet.
//
// O Bottom Sheet real abre num portal, preso à base da tela: não cabe na
// moldura. `StaticSheet` é uma cópia parada com a superfície do componente
// (`bottomSheetPopupClassName`: Background/Primary, borda, cantos de 16px,
// Shadow/Large) e as partes reais dele (Handler, Header, Title, Body,
// Footer). O `Dropdown mobile` fechado dá às partes o contexto do Bottom
// Sheet (o Title e o fechar do Header) e o do Dropdown (os itens de Actions e
// Selection), sem abrir nada.
//
// Conteúdo: as imagens de referência usam boletos, PIX/TED/Boleto e contas
// Escrow/Garantidora; aqui, opções genéricas, que servem a qualquer produto.

/** Cor de anotação do Figma (não é token). */
export const ANNOTATION = "#9747ff"

export function StaticSheet({
  children,
  handler = true,
  className,
}: {
  children: ReactNode
  handler?: boolean
  className?: string
}) {
  return (
    <Dropdown mobile open={false}>
      <div
        data-slot="bottom-sheet-content"
        className={cn(bottomSheetPopupClassName, "relative w-90", className)}
      >
        {handler && <BottomSheetHandler />}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {children}
        </div>
      </div>
    </Dropdown>
  )
}

/** O Header real: o Title e o botão de fechar. */
export function SheetHeader({
  title = "Title",
  titleClassName,
}: {
  title?: string
  titleClassName?: string
}) {
  return (
    <BottomSheetHeader>
      <BottomSheetTitle className={titleClassName}>{title}</BottomSheetTitle>
    </BottomSheetHeader>
  )
}

/** O Slot do Figma: a área tracejada roxa do conteúdo livre do Body. */
export function SlotPlaceholder({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-10 shrink-0 items-center justify-center border border-dashed border-[#9747ff] bg-[#9747ff]/20 px-4 py-2 text-body-medium leading-[1.5] text-[#9747ff]",
        className
      )}
    >
      Slot
    </span>
  )
}

/**
 * Conteúdo genérico do Bottom Sheet Custom (fora da Anatomia, que mostra o
 * Slot): um formulário curto com o Input Text do DS, como na criação de uma
 * lista. O título que combina com ele é `customTitle`.
 */
export const customTitle = "Nova lista"

export function GenericBody({ className }: { className?: string }) {
  return (
    <BottomSheetBody className={cn("gap-4", className)}>
      <InputText label="Nome" placeholder="Ex.: Compras do mês" />
      <InputText label="Categoria" placeholder="Ex.: Casa" />
    </BottomSheetBody>
  )
}

/** As ações do Footer, como no componente: Limpar à esquerda. */
export function SheetFooter({
  reset = "Limpar",
  stacked = false,
}: {
  reset?: string
  stacked?: boolean
}) {
  if (stacked) {
    // Transbordo: as ações empilhadas em largura total, a principal em cima.
    return (
      <BottomSheetFooter className="flex-col items-stretch">
        <Button size="md">Aplicar</Button>
        <Button variant="secondary" size="md">
          Voltar
        </Button>
        <Button variant="ghost" size="md">
          {reset}
        </Button>
      </BottomSheetFooter>
    )
  }
  return (
    <BottomSheetFooter>
      <Button variant="ghost" size="sm" className="mr-auto">
        {reset}
      </Button>
      <Button variant="secondary" size="sm">
        Voltar
      </Button>
      <Button size="sm">Aplicar</Button>
    </BottomSheetFooter>
  )
}

const icon = (svg: typeof Share08Icon) => <HugeiconsIcon icon={svg} />

/** Body de Actions: itens do Dropdown com ícone. */
export function ActionsBody() {
  return (
    <BottomSheetBody role="menu" aria-label="Ações" className="gap-2">
      <DropdownItem icon={icon(Share08Icon)}>Compartilhar</DropdownItem>
      <DropdownItem icon={icon(Download04Icon)}>Baixar PDF</DropdownItem>
      <DropdownItem icon={icon(Copy01Icon)}>Copiar link</DropdownItem>
    </BottomSheetBody>
  )
}

export const singleOptions = ["Mais recentes", "Mais antigos", "Nome (A–Z)"]

/**
 * Body de Selection Single: uma opção marcada. `itemClassName` recebe a
 * posição da opção (as animações marcam o hover e o pressed de cada uma).
 */
export function SingleBody({
  itemClassName,
}: {
  itemClassName?: (index: number) => string | undefined
}) {
  return (
    <BottomSheetBody role="menu" aria-label="Ordenar por" className="gap-2">
      <DropdownRadioGroup value={singleOptions[0]}>
        {singleOptions.map((option, index) => (
          <DropdownRadioItem
            key={option}
            value={option}
            className={itemClassName?.(index)}
          >
            {option}
          </DropdownRadioItem>
        ))}
      </DropdownRadioGroup>
    </BottomSheetBody>
  )
}

const multipleOptions = [
  { label: "Concluídas", checked: true },
  { label: "Pendentes", checked: true },
  { label: "Canceladas", checked: false },
]

/** Body de Selection Multiple: duas opções marcadas. */
export function MultipleBody() {
  return (
    <BottomSheetBody role="menu" aria-label="Status" className="gap-2">
      {multipleOptions.map(({ label, checked }) => (
        <DropdownCheckboxItem key={label} checked={checked}>
          {label}
        </DropdownCheckboxItem>
      ))}
    </BottomSheetBody>
  )
}

/** Body de Date Picker: o Calendar real, como no Date Picker mobile. */
export function DatePickerBody() {
  return (
    <BottomSheetBody data-slot="date-picker-body">
      <Calendar
        mobile
        defaultMonth={new Date(2026, 0, 1)}
        selected={new Date(2026, 0, 16)}
      />
    </BottomSheetBody>
  )
}

/**
 * Uma tela de celular em miniatura: o fundo da página coberto pelo overlay
 * do componente (Background/Overlay) e o Bottom Sheet preso à base.
 */
export function PhoneScreen({
  children,
  className,
  page = false,
}: {
  children: ReactNode
  className?: string
  /** Sem overlay: a página branca, sem nada aberto. */
  page?: boolean
}) {
  return (
    <div
      className={cn(
        "relative flex w-90 shrink-0 flex-col justify-end overflow-hidden",
        page ? "bg-background-primary" : "bg-background-overlay",
        className
      )}
    >
      {children}
    </div>
  )
}

export function ArrowHead({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      viewBox="0 0 10 6"
      width={10}
      height={6}
      aria-hidden
      className={cn("-my-px", direction === "up" && "rotate-180")}
    >
      <path d="M1 1l4 4 4-4" fill="none" stroke={ANNOTATION} />
    </svg>
  )
}

/**
 * Uma cota vertical de anotação ao lado de uma tela: uma linha com marcas
 * nas pontas, da altura de quem mede, e a legenda à direita, no meio.
 * `arrow` troca as marcas por uma seta (o "move in" / "move out").
 */
export function VerticalMeasure({
  label,
  arrow,
  className,
}: {
  label: string
  arrow?: "up" | "down"
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="relative flex h-full w-2.5 flex-col items-center">
        {arrow === "up" ? (
          <ArrowHead direction="up" />
        ) : (
          !arrow && <span className="h-px w-2 bg-[#9747ff]" />
        )}
        <span className="w-px flex-1 bg-[#9747ff]" />
        {arrow === "down" ? (
          <ArrowHead direction="down" />
        ) : (
          !arrow && <span className="h-px w-2 bg-[#9747ff]" />
        )}
      </span>
      <span className="text-body-medium leading-[1.5] whitespace-nowrap text-[#9747ff]">
        {label}
      </span>
    </div>
  )
}
