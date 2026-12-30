import { useId, type ReactNode } from "react"

import { InputText } from "@/components/ui/input-text"
import { Label } from "@/components/ui/label"
import { Slider, type SliderProps } from "@/components/ui/slider"

// Conteúdo comum dos exemplos do Slider. Figma: Documentações DS IB
// (Rascunho), seção node 941:24071, e DS APP (Rascunho), seção node
// 2284:22318, boards da BMP adaptados ao DS. Conteúdo genérico no lugar dos
// termos bancários:
// - "Limite diário para PIX (R$)" → "Orçamento (R$)";
// - "Valor mínimo para aprovação automática (R$)" → "Meta mensal (R$)";
// - "Percentual do limite utilizado (%)" → "Brilho da tela (%)".

const number = new Intl.NumberFormat("pt-BR")
export const format = (value: number) => number.format(value)

/** Os nomes dos dois handles de um intervalo. */
export const rangeLabel = (index: number) => (index === 0 ? "Mínimo" : "Máximo")

/** Um Input Text e o Slider do mesmo valor, a 32px, como no board. */
export function InputWithSlider({
  label,
  text,
  ...props
}: Omit<SliderProps, "aria-label"> & {
  label: string
  /** O texto do campo; sem ele, o valor do Slider formatado. */
  text?: string
}) {
  const value = props.value ?? props.defaultValue
  return (
    <div className="flex w-80 flex-col gap-8">
      <InputText
        label={label}
        value={text ?? (typeof value === "number" ? format(value) : "")}
      />
      <Slider scale formatScaleLabel={format} aria-label={label} {...props} />
    </div>
  )
}

/**
 * O Slider com o valor em texto acima dele, à direita, e a Label do DS à
 * esquerda. O Slider do DS não tem label nem mostra o valor.
 */
export function SliderWithValue({
  label,
  text,
  children,
}: {
  label?: string
  text: string
  /** O Slider, com o id da label para o `aria-labelledby`. */
  children: (labelId: string | undefined) => ReactNode
}) {
  const id = useId()
  return (
    <div className="flex w-80 flex-col gap-6">
      <div className="flex items-center justify-between">
        {label ? <Label id={id} label={label} /> : <span />}
        <span className="text-body-medium text-text-primary">{text}</span>
      </div>
      {children(label ? id : undefined)}
    </div>
  )
}
