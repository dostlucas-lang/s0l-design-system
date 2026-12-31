import { useEffect, useRef, useState } from "react"

import { Cursor } from "../layout/cursor"
import { Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, useSequence } from "../layout/motion"
import { Field, VALUE } from "./input-password-content"

// Fazer de "Mostrar e ocultar senha": a mão, parada sobre o Button View, mostra
// a senha e a oculta de novo, em loop. O botão recebe os cliques de verdade
// (`click()`): o texto e o ícone mudam pelo componente. O alvo é um só, então
// o hover fica ligado o tempo todo, e o Pressed, durante cada clique. Com
// movimento reduzido: o campo parado, com a senha oculta e sem a mão.

export function ViewDoExample() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [pressed, setPressed] = useState(false)

  const view = () =>
    ref.current?.querySelector<HTMLElement>("[data-slot=input-password-view]")

  useEffect(() => {
    view()?.toggleAttribute("data-force-hover", !reduced)
    view()?.toggleAttribute("data-force-active", !reduced && pressed)
  }, [reduced, pressed])

  const press = () => setPressed(true)
  const release = () => {
    view()?.click()
    setPressed(false)
  }
  // Dois cliques: mostra e oculta. O ciclo termina no estado inicial.
  useSequence(
    [
      [1600, press],
      [150, release],
      [2000, press],
      [150, release],
    ],
    !reduced
  )

  return (
    <Example
      kind="do"
      label={`Animação do Input Password Senha: com a senha oculta, a mão clica no Button View, o texto ${VALUE} aparece e o ícone vira um olho riscado; outro clique oculta a senha de novo`}
    >
      <div ref={ref} className="relative w-70">
        <Field />
        {!reduced && (
          // O Button View tem 32px, a 4px da direita e de baixo do campo: a
          // ponta do dedo fica no meio dele, um pouco abaixo.
          <span className="absolute right-5 bottom-4 size-0">
            <Cursor
              className="transition-transform duration-100"
              style={{ transform: pressed ? "scale(0.85)" : undefined }}
            />
          </span>
        )}
      </div>
    </Example>
  )
}
