import { useEffect, useRef, useState } from "react"
import { Copy01Icon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { InputAction } from "@/components/ui/input-base"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, useSequence } from "../layout/motion"
import { StaticToast } from "../layout/static-toast"
import { Field, LABEL, VALUE } from "./input-text-content"

// Fazer de "Ação interna": a mão, parada sobre a ação Copiar, clica, e o Toast
// aparece em seguida, em loop; ele some sozinho, como o real. O ícone não muda
// (pedido da pessoa). O alvo é um só, então o hover fica ligado o tempo todo, e
// o Pressed, durante o clique. O Toast (`StaticToast`, uma cópia parada) ocupa
// o lugar dele também quando está invisível: o box não muda de altura. Com
// movimento reduzido: o campo e o Toast parados, sem a mão.

export function ActionDoExample() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [pressed, setPressed] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const action = ref.current?.querySelector("[data-slot=input-action]")
    action?.toggleAttribute("data-force-hover", !reduced)
    action?.toggleAttribute("data-force-active", !reduced && pressed)
  }, [reduced, pressed])

  useSequence(
    [
      [1400, () => setPressed(true)],
      [150, () => setPressed(false)],
      [150, () => setCopied(true)],
      [2800, () => setCopied(false)],
    ],
    !reduced
  )

  const shown = reduced || copied

  return (
    <Example
      kind="do"
      label={`Animação do Input Text ${LABEL} com ${VALUE}: a mão clica na ação Copiar, no fim do campo, e o Toast de sucesso E-mail copiado aparece em seguida, abaixo do campo; depois, ele some`}
    >
      <div ref={ref} className="flex w-80 flex-col gap-6">
        <div className="relative">
          <Field
            className="w-80"
            action={
              <InputAction aria-label="Copiar e-mail">
                <HugeiconsIcon icon={Copy01Icon} />
              </InputAction>
            }
          />
          {!reduced && (
            // A ação tem 32px, a 4px da direita e de baixo do campo: a ponta
            // do dedo fica no meio dela, um pouco abaixo.
            <span className="absolute right-5 bottom-4 z-10 size-0">
              <Cursor
                className="transition-transform duration-100"
                style={{ transform: pressed ? "scale(0.85)" : undefined }}
              />
            </span>
          )}
        </div>
        <div
          className={cn(
            "transition duration-300 ease-out",
            shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          )}
        >
          <StaticToast color="success" className="w-full">
            E-mail copiado.
          </StaticToast>
        </div>
      </div>
    </Example>
  )
}
