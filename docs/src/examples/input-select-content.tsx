import { useLayoutEffect, useRef, type ReactNode } from "react"

import {
  InputSelect,
  InputSelectItem,
  type InputSelectProps,
} from "@/components/ui/input-select"
import { cn } from "@/lib/utils"

import { useForcedStates } from "../layout/forced-states"

// Conteúdo comum dos exemplos do Input Select. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Select (node 1346:3553), e Documentações DS APP
// (Rascunho) (node 369:21238), boards da BMP adaptados ao componente do DS (a
// label fica acima do campo; no board IB, dentro dele). Conteúdo genérico no
// lugar dos termos bancários do board (aprovado): "Conta de origem" →
// "Departamento", "Escrow principal" → "Financeiro". A largura dos exemplos
// é a do board (280px).

export const LABEL = "Departamento"
export const VALUE = "Financeiro"

export const ERROR = "Selecione um departamento para continuar."

export const departments = [
  "Financeiro",
  "Jurídico",
  "Marketing",
  "Operações",
  "Recursos Humanos",
  "Planejamento estratégico e novos negócios",
]

/** O Input Select "Departamento" com 280px e as opções da página. */
export function Field({
  className,
  ...props
}: Omit<InputSelectProps<string>, "children">) {
  return (
    <InputSelect
      label={LABEL}
      placeholder="Selecione"
      defaultValue={VALUE}
      className={cn("w-70", className)}
      {...props}
    >
      {departments.map((department) => (
        <InputSelectItem key={department} value={department}>
          {department}
        </InputSelectItem>
      ))}
    </InputSelect>
  )
}

/**
 * Um estado fixo no campo real. Hover: `data-force-hover` na borda do campo,
 * como o `ForcedState` do Input Number. Active: o Input Select mostra o
 * contorno de foco e o Chevron Up com a lista aberta (`data-popup-open` no
 * trigger); o atributo é posto à mão, sem abrir a lista, que é um overlay.
 */
export function ForcedState({
  state,
  children,
}: {
  state: "hover" | "active"
  children: ReactNode
}) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = ref.current
    const target =
      state === "hover"
        ? root?.querySelector("[data-slot=input-select-field]")
        : root?.querySelector("[data-slot=input-select-trigger]")
    const attribute = state === "hover" ? "data-force-hover" : "data-popup-open"
    target?.setAttribute(attribute, "")
    return () => target?.removeAttribute(attribute)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
