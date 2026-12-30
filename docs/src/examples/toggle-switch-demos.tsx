import { useState } from "react"

import { Divider } from "@/components/ui/divider"
import { ToggleSwitch } from "@/components/ui/toggle-switch"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { usePrefersReducedMotion, useSequence } from "../layout/motion"
import { StaticToast } from "../layout/static-toast"
import { messages } from "./toggle-switch-content"

// As animações do Toggle Switch: a seleção binária e o efeito imediato. Os
// boards são parados; aqui, as regras são de comportamento. O Toggle Switch
// não tem Hover nem Pressed, então o clique só encolhe a mão. Os dois loops
// terminam onde começam. Com movimento reduzido: o estado parado do board.

/** A mão na metade direita do controle; `y` é o meio da linha apontada. */
function Hand({ y, pressed }: { y: number; pressed: boolean }) {
  return (
    <Cursor
      className="absolute top-0 left-0 transition-transform duration-300 ease-in-out"
      style={{
        transform: `translate(30px, ${y}px) scale(${pressed ? 0.85 : 1})`,
      }}
    />
  )
}

const PRESS = 150

// O principal e os itens: de estados variados (principal desligado), um
// clique liga todos, outro desliga todos, e o clique no e-mail volta ao
// começo. As linhas têm 24px; o Divider fica a 24px das duas partes.

const MAIN_Y = 12
const FIRST_ITEM_Y = 24 + 24 + 1 + 24 + 12

const mixed = [true, false, false]

export function BinaryDemo() {
  const reduced = usePrefersReducedMotion()
  const [items, setItems] = useState(mixed)
  const [y, setY] = useState(MAIN_Y)
  const [pressed, setPressed] = useState(false)
  const press = () => setPressed(true)
  const release = (next: boolean[]) => () => {
    setPressed(false)
    setItems(next)
  }

  useSequence(
    [
      [1500, press],
      [PRESS, release([true, true, true])],
      [1800, press],
      [PRESS, release([false, false, false])],
      [1500, () => setY(FIRST_ITEM_Y)],
      [700, press],
      [PRESS, release(mixed)],
      [1000, () => setY(MAIN_Y)],
      [300, () => {}],
    ],
    !reduced
  )

  return (
    <div className="relative flex w-70 flex-col gap-6">
      <div className="flex">
        <ToggleSwitch label="Todos" checked={items.every(Boolean)} />
      </div>
      <Divider />
      <div className="flex flex-col items-start gap-6">
        {messages.map((message, index) => (
          <ToggleSwitch key={message} label={message} checked={items[index]} />
        ))}
      </div>
      {!reduced && <Hand y={y} pressed={pressed} />}
    </div>
  )
}

// Cada clique no SMS muda o estado na hora, e um Toast de 5s confirma.

const SMS_Y = 24 + 24 + 12

export function ImmediateDemo() {
  const reduced = usePrefersReducedMotion()
  const [sms, setSms] = useState(false)
  const [toast, setToast] = useState(false)
  const [pressed, setPressed] = useState(false)
  // Separado do `sms`: o texto não muda enquanto o Toast some.
  const [text, setText] = useState("ativadas")
  const press = () => setPressed(true)
  const release = (on: boolean) => () => {
    setPressed(false)
    setSms(on)
    setText(on ? "ativadas" : "desativadas")
    setToast(true)
  }

  useSequence(
    [
      [1500, press],
      [PRESS, release(true)],
      [5000, () => setToast(false)],
      [1500, press],
      [PRESS, release(false)],
      [5000, () => setToast(false)],
    ],
    !reduced
  )

  const checked = [true, reduced || sms, false]
  return (
    <div className="relative flex w-95 flex-col gap-8">
      <div className="flex flex-col items-start gap-6">
        {messages.map((message, index) => (
          <ToggleSwitch
            key={message}
            label={message}
            checked={checked[index]}
          />
        ))}
      </div>
      <div
        className={cn(
          "transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !reduced && !toast && "translate-y-4 opacity-0"
        )}
      >
        <StaticToast color="success">Mensagens via SMS {text}.</StaticToast>
      </div>
      {!reduced && <Hand y={SMS_Y} pressed={pressed} />}
    </div>
  )
}
