import { useLayoutEffect, useRef, type ReactNode } from "react"

import { InputArea, type InputAreaProps } from "@/components/ui/input-area"
import { cn } from "@/lib/utils"

import { useForcedStates } from "../layout/forced-states"
import { LabelTip } from "../layout/schematic"

// Conteúdo comum dos exemplos do Input Area. O board (Documentações DS IB
// (Rascunho), node 406:10009) fala de uma cobrança "referente a serviços
// prestados em agosto" e de um NDA; aqui o conteúdo é genérico: o resumo
// das entregas de uma equipe. A largura dos exemplos é a do board (280px).

export const LABEL = "Descrição"
export const VALUE = "Resumo das entregas da equipe em agosto"
export const LONG_VALUE =
  "Resumo das entregas da equipe em agosto, com os prazos cumpridos, os atrasos e os próximos passos de cada projeto. Inclui também as decisões da última reunião e os pontos que ainda dependem de aprovação."
export const REMAINING = "180 caracteres restantes"
export const TIP = "A equipe verá esse texto ao abrir o relatório."

/** O Input Area com a label "Descrição" e 280px, como no board. */
export function Field({ className, ...props }: InputAreaProps) {
  return (
    <InputArea label={LABEL} className={cn("w-70", className)} {...props} />
  )
}

/**
 * O Input Area com o Tooltip do Icon Help aberto, como cópia parada
 * (`LabelTip`, em `layout/schematic.tsx`).
 */
export function FieldWithTip({
  tip,
  className,
  ...props
}: InputAreaProps & { tip: ReactNode }) {
  return (
    <LabelTip tip={tip} className={className}>
      <Field info={tip} {...props} />
    </LabelTip>
  )
}

/**
 * Um estado fixo no campo (`data-force-hover` ou `data-force-focus-within`),
 * aplicado na borda do Input Area (as props do componente vão para o
 * `<textarea>`). Como o `ForceField` do Date Picker.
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
    const field = ref.current?.querySelector("[data-slot=input-area-field]")
    field?.setAttribute(`data-force-${state}`, "")
    return () => field?.removeAttribute(`data-force-${state}`)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
