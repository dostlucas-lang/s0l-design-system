import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

import { usePrefersReducedMotion, wait } from "../layout/motion"
import { CODE, Otp } from "./input-otp-content"

// Preenchimento (board node 413:4490, "Comportamento" no board): os fluxos do
// board viram animações com o Input OTP real, com o foco e o valor de cada
// passo fixos pelo contexto (`Otp`).
// - A digitação aparece sozinha (o caractere entra e o foco anda), então o
//   selo "Digitou" e a seta do board saíram.
// - A colagem não tem gesto visível: o selo "Colou" do board aparece no
//   momento da colagem (aprovado), embaixo do componente (pedido da pessoa;
//   no board, em cima).
// - O .Type Indicator pisca, como no uso real.
// Os Não fazer são montados com as peças reais: o componente já avança o
// foco e aceita a colagem.

type Frame = {
  value: string
  active: number | null
  /** O selo "Colou" aceso. */
  pasted?: boolean
  /** O componente apagado, para voltar ao começo sem salto. */
  hidden?: boolean
  /** Quanto o passo fica na tela, em ms. */
  ms: number
}

function useFrames(frames: Frame[], still: number) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    let cancelled = false
    const timers: number[] = []
    void (async () => {
      for (let i = 0; !cancelled; i = (i + 1) % frames.length) {
        setIndex(i)
        await wait(frames[i].ms, timers)
      }
    })()
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [reduced, frames])

  return frames[reduced ? still : index]
}

/** O selo de interação do board ("Colou"), abaixo do Input OTP. */
function PasteBadge({ on }: { on?: boolean }) {
  // Cor de anotação do Figma (#9747FF), não é token do DS.
  return (
    <span
      aria-hidden
      className={cn(
        "self-center rounded-sm bg-[#9747ff] px-1 text-body-small text-white transition-opacity duration-200",
        on ? "opacity-100" : "opacity-0"
      )}
    >
      Colou
    </span>
  )
}

function Player({ frames, still }: { frames: Frame[]; still: number }) {
  const frame = useFrames(frames, still)
  return (
    <div
      className={cn(
        "flex flex-col gap-6 transition-opacity duration-300",
        frame.hidden && "opacity-0"
      )}
    >
      <Otp value={frame.value} active={frame.active} blink />
      {frames.some((f) => f.pasted) && <PasteBadge on={frame.pasted} />}
    </div>
  )
}

// Fazer -----------------------------------------------------------------------

/** Ao digitar: o 3 entra e o foco avança; ao apagar, o foco volta. */
const typing: Frame[] = [
  { value: "12", active: 2, ms: 1200 },
  { value: "123", active: 3, ms: 1600 },
]

/** Ao colar: o código inteiro preenche os seis itens. */
const pasting: Frame[] = [
  { value: "", active: 0, ms: 1200 },
  { value: "", active: 0, pasted: true, ms: 300 },
  { value: CODE, active: 5, pasted: true, ms: 900 },
  { value: CODE, active: 5, ms: 1500 },
  { value: CODE, active: 5, hidden: true, ms: 300 },
  { value: "", active: 0, hidden: true, ms: 300 },
]

export function TypingDemo() {
  return <Player frames={typing} still={1} />
}

export function PasteDemo() {
  return <Player frames={pasting} still={2} />
}

// Não fazer -------------------------------------------------------------------

/** O 3 entra, e o foco fica no mesmo item. */
const stuck: Frame[] = [
  { value: "12", active: 2, ms: 1200 },
  { value: "123", active: 2, ms: 1600 },
]

/** A colagem não preenche nada. */
const blocked: Frame[] = [
  { value: "", active: 0, ms: 1200 },
  { value: "", active: 0, pasted: true, ms: 1200 },
]

export function StuckFocusDemo() {
  return <Player frames={stuck} still={1} />
}

export function BlockedPasteDemo() {
  return <Player frames={blocked} still={1} />
}
