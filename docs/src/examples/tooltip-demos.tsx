import { useState } from "react"

import { cn } from "@/lib/utils"

import { Cursor, TouchPoint } from "../layout/cursor"
import { Scenario } from "../layout/doc"
import { usePrefersReducedMotion, useSequence } from "../layout/motion"
import { StaticTooltip } from "../layout/schematic"
import { InfoTrigger, SLA } from "./tooltip-content"

// Interação: como o Tooltip abre e fecha. Os boards são parados, com o selo do
// gesto (Hover, Click, Tocar…); aqui, o gesto é a animação, e o selo virou o
// título do cenário. O Tooltip real abre num portal: aqui, o `StaticTooltip`
// aparece e some em 150ms. Com movimento reduzido: aberto, como no board.

type Hand = { at: "away" | "over"; pressed?: boolean }

/** O dedo numa tela sem mouse: só aparece enquanto encosta nela. */
type Finger = { at: "away" | "over"; down: boolean }

function Demo({
  open,
  focused,
  hand,
  finger,
}: {
  open: boolean
  focused?: boolean
  hand?: Hand
  finger?: Finger
}) {
  return (
    // 48px do Tooltip de duas linhas (44px) e a folga, mais 16px.
    <div className="flex w-60 justify-center pt-15 pb-4">
      <StaticTooltip
        label={SLA}
        tooltipClassName={cn(
          "transition-opacity duration-150",
          !open && "opacity-0"
        )}
      >
        <InfoTrigger focused={focused} />
        {hand && (
          <Cursor
            className="absolute top-1/2 left-1/2 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translate(${hand.at === "away" ? 56 : 0}px, 0px) scale(${hand.pressed ? 0.85 : 1})`,
              transitionDuration: hand.pressed ? "150ms" : undefined,
            }}
          />
        )}
        {finger && (
          <TouchPoint
            className={cn(
              "absolute top-1/2 transition-[opacity,scale] duration-200",
              !finger.down && "scale-125 opacity-0"
            )}
            style={{
              left: finger.at === "away" ? "calc(50% + 64px)" : "50%",
            }}
          />
        )}
      </StaticTooltip>
    </div>
  )
}

const away: Hand = { at: "away" }
const over: Hand = { at: "over" }
const pressed: Hand = { at: "over", pressed: true }
const touching = (at: Finger["at"]): Finger => ({ at, down: true })
const lifted = (at: Finger["at"]): Finger => ({ at, down: false })

export function InteractionDoDemo() {
  const reduced = usePrefersReducedMotion()
  const [hover, setHover] = useState(false)
  const [mouse, setMouse] = useState<Hand>(away)
  const [focus, setFocus] = useState(false)
  const [touch, setTouch] = useState(false)
  const [finger, setFinger] = useState<Finger>(lifted("over"))

  useSequence(
    [
      [1000, () => setMouse(over)],
      // A mão entra no ícone perto do fim do caminho.
      [
        400,
        () => {
          setHover(true)
          setFocus(true)
        },
      ],
      [300, () => setFinger(touching("over"))],
      [
        300,
        () => {
          setFinger(lifted("over"))
          setTouch(true)
        },
      ],
      [2500, () => setMouse(away)],
      [
        150,
        () => {
          setHover(false)
          setFocus(false)
        },
      ],
      [700, () => setFinger(touching("away"))],
      [
        300,
        () => {
          setFinger(lifted("away"))
          setTouch(false)
        },
      ],
      [800, () => {}],
    ],
    !reduced
  )

  return (
    <div className="flex flex-col gap-10">
      <Scenario title="Hover">
        <Demo open={reduced || hover} hand={reduced ? over : mouse} />
      </Scenario>
      <Scenario title="Foco, pelo teclado">
        <Demo open={reduced || focus} focused={reduced || focus} />
      </Scenario>
      <Scenario title="Toque, em telas sem mouse">
        <Demo
          open={reduced || touch}
          finger={reduced ? touching("over") : finger}
        />
      </Scenario>
    </div>
  )
}

export function InteractionDontDemo() {
  const reduced = usePrefersReducedMotion()
  const [click, setClick] = useState(false)
  const [mouse, setMouse] = useState<Hand>(away)
  const [hold, setHold] = useState(false)
  const [finger, setFinger] = useState<Finger>(lifted("over"))

  useSequence(
    [
      [1000, () => setMouse(over)],
      // A mão fica sobre o ícone, e nada aparece.
      [
        1500,
        () => {
          setMouse(pressed)
          setFinger(touching("over"))
        },
      ],
      [
        150,
        () => {
          setMouse(over)
          setClick(true)
        },
      ],
      // O dedo continua apertando por mais 1s.
      [1000, () => setHold(true)],
      [
        2000,
        () => {
          setMouse(away)
          setFinger(lifted("over"))
          setHold(false)
        },
      ],
      [150, () => setClick(false)],
      [1000, () => {}],
    ],
    !reduced
  )

  return (
    <div className="flex flex-col gap-10">
      <Scenario title="Só com clique">
        <Demo open={reduced || click} hand={reduced ? over : mouse} />
      </Scenario>
      <Scenario title="Tocar e segurar">
        <Demo
          open={reduced || hold}
          finger={reduced ? touching("over") : finger}
        />
      </Scenario>
      <Scenario title="Fixo na tela">
        <Demo open />
      </Scenario>
    </div>
  )
}
