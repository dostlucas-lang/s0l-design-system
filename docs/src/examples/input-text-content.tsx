import { useLayoutEffect, useRef, type ReactNode } from "react"

import { InputText, type InputTextProps } from "@/components/ui/input-text"
import { cn } from "@/lib/utils"

import { useForcedStates } from "../layout/forced-states"

// Conteúdo comum dos exemplos do Input Text. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Text (node 354:24961), board da BMP adaptado ao
// componente do DS (a label fica acima do campo; no board, dentro dele).
// Conteúdo genérico no lugar dos termos da BMP (aprovado): o e-mail
// "amanda.lima@bmp.com.br" virou "amanda.lima@email.com", e a busca por
// "favorecido cadastrado", por "pessoa cadastrada". Os nomes inventados do
// board (Amanda Lima, Nome completo, Usuário) ficam. A largura dos exemplos
// é a do board (280px; 320px no Action Inset).

export const LABEL = "E-mail"
export const VALUE = "amanda.lima@email.com"
export const PLACEHOLDER = "nome@email.com"
export const ERROR =
  "E-mail já cadastrado. Tente um e-mail diferente ou faça login com o e-mail inserido."

export const NAME = { label: "Nome completo", value: "Amanda Lima" }
export const USER = { label: "Usuário", value: "Amanda Lima" }
export const PASSWORD = { label: "Senha", value: "senhasegura123" }
export const SEARCH = "Buscar pessoa cadastrada"

/** O Input Text "E-mail" com 280px, como no board. */
export function Field({ className, ...props }: InputTextProps) {
  return (
    <InputText
      type="email"
      label={LABEL}
      placeholder={PLACEHOLDER}
      defaultValue={VALUE}
      className={cn("w-70", className)}
      {...props}
    />
  )
}

/**
 * Um estado fixo no campo (`data-force-hover` ou `data-force-focus-within`),
 * aplicado na borda do Input Text, como o `ForcedState` do Input Area. Vale
 * também para o Input Search e o Input Password, feitos sobre o Input Text.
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
    const field = ref.current?.querySelector("[data-slot=input-text-field]")
    field?.setAttribute(`data-force-${state}`, "")
    return () => field?.removeAttribute(`data-force-${state}`)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
