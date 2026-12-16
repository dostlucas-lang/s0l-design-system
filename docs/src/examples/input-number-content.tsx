import { useLayoutEffect, useRef, type ReactNode } from "react"

import {
  InputNumber,
  type InputNumberProps,
} from "@/components/ui/input-number"
import { cn } from "@/lib/utils"

import { useForcedStates } from "../layout/forced-states"

// Conteúdo comum dos exemplos do Input Number. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Number (node 406:13684), board da BMP adaptado
// ao componente do DS (a label fica acima do campo; no board, dentro dele).
// A quantidade "3" do board já é genérica e fica; a largura dos exemplos é a
// do board (280px).

export const LABEL = "Quantidade"
export const VALUE = 3

/** O Input Number "Quantidade" com 280px, como no board. */
export function Field({ className, ...props }: InputNumberProps) {
  return (
    <InputNumber
      label={LABEL}
      defaultValue={VALUE}
      className={cn("w-70", className)}
      {...props}
    />
  )
}

/**
 * Um estado fixo no campo (`data-force-hover` ou
 * `data-force-focus-within`), aplicado na borda do Input Number, como o
 * `ForcedState` do Input Area.
 */
export function ForcedState({
  state,
  children,
}: {
  state: "hover" | "focus-within"
  children: ReactNode
}) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const field = ref.current?.querySelector("[data-slot=input-number-field]")
    field?.setAttribute(`data-force-${state}`, "")
    return () => field?.removeAttribute(`data-force-${state}`)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
