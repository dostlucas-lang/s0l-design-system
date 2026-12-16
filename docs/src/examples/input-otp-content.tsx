import { useContext, type ReactNode } from "react"
import { OTPInputContext } from "input-otp"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  type InputOTPProps,
} from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"

import { AnnotationLabel } from "../layout/doc"

// Conteúdo comum dos exemplos do Input OTP. Figma: Documentações DS IB
// (Rascunho), seção Doc Input OTP (node 56:43814), board da BMP adaptado ao
// componente do DS. O código de seis dígitos do board ("123456") já é
// genérico e fica.

export const CODE = "123456"
export const LABEL = "Código de verificação"

/** Um cenário com título roxo: 24px do título ao cenário. */
export function Scenario({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

type ForcedProps = {
  /** Item com o foco (o Focus Indicator e o .Type Indicator), ou nenhum. */
  active?: number | null
  /** O Hover do componente, sem o mouse em cima. */
  hovering?: boolean
  /** Caracteres no lugar dos do valor, item a item (`undefined` mantém). */
  chars?: (string | undefined)[]
  /** Duas metades com o Separator no meio. */
  separated?: boolean
  /** O .Type Indicator piscando, como no uso real (nas animações). */
  blink?: boolean
  /** Classes de um item, pelo índice. */
  slotClassName?: (index: number) => string | undefined
}

/**
 * Os itens do Input OTP com o estado fixo. O foco e o hover vêm do contexto
 * do `input-otp`, que só os liga com o foco e o mouse no `<input>`
 * escondido; num exemplo `inert` não há nenhum dos dois. Os itens são os
 * reais (`InputOTPSlot`), lendo um contexto com o estado do exemplo.
 */
function ForcedSlots({
  length,
  active = null,
  hovering = false,
  chars,
  separated,
  slotClassName,
}: ForcedProps & { length: number }) {
  const context = useContext(OTPInputContext)
  const forced = {
    ...context,
    isFocused: active != null,
    isHovering: hovering,
    slots: context.slots.map((slot, index) => ({
      ...slot,
      isActive: index === active,
      char: chars?.[index] !== undefined ? chars[index]! : slot.char,
    })),
  }
  const slots = (from: number, to: number) =>
    Array.from({ length: to - from }, (_, i) => (
      <InputOTPSlot
        key={from + i}
        index={from + i}
        className={slotClassName?.(from + i)}
      />
    ))
  const half = Math.ceil(length / 2)

  return (
    <OTPInputContext.Provider value={forced}>
      {separated ? (
        <>
          <InputOTPGroup>{slots(0, half)}</InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>{slots(half, length)}</InputOTPGroup>
        </>
      ) : (
        <InputOTPGroup>{slots(0, length)}</InputOTPGroup>
      )}
    </OTPInputContext.Provider>
  )
}

/**
 * O Input OTP real com seis itens e o estado fixo (`active`, `hovering`).
 * Sem `label`, leva o nome do campo no `aria-label`, como no board.
 */
export function Otp({
  value = "",
  maxLength = 6,
  active,
  hovering,
  chars,
  separated,
  slotClassName,
  blink,
  className,
  ...props
}: Omit<InputOTPProps, "maxLength" | "value"> &
  ForcedProps & { value?: string; maxLength?: number }) {
  // Nos exemplos parados, o .Type Indicator fica aceso, como no board: o
  // pisca-pisca chamaria atenção em todos. Nas animações, pisca (`blink`).
  return (
    <InputOTP
      aria-label={props.label ? undefined : LABEL}
      value={value}
      maxLength={maxLength}
      className={cn(
        !blink && "[&_[data-slot=input-otp-caret]]:animate-none",
        className
      )}
      {...props}
    >
      <ForcedSlots
        length={maxLength}
        active={active}
        hovering={hovering}
        chars={chars}
        separated={separated}
        slotClassName={slotClassName}
      />
    </InputOTP>
  )
}
