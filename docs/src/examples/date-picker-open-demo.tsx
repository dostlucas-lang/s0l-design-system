import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"

import { followTip } from "./chip-menu-demo"
import { DAY, DateField, DayPanel } from "./date-picker-content"

// Abertura e seleção, animado (pedido da pessoa, no lugar do fluxo
// desenhado no board). O campo é o DatePicker real; o painel real abre num
// portal, fora da moldura, então o painel é a cópia parada (`DayPanel`) que
// abre e fecha embaixo do campo, a 12px, como o painel real.
//
// O ciclo mostra as duas entradas que a regra pede:
// 1. a mão clica no botão do calendário e o painel abre;
// 2. clica no dia 16: o painel fecha sozinho (sem footer, escolher a data
//    fecha) e o campo mostra 16/01/2026;
// 3. clica no Clear Button: o campo fica vazio;
// 4. clica no campo e digita 16012026: a máscara põe as barras;
// 5. clica no Clear Button de novo e volta ao botão do calendário.
// O ciclo termina onde começou, com o campo vazio. A data digitada e a
// escolhida chegam ao campo pelo próprio input (o valor nativo e o evento de
// input, como o Clear Button do componente faz), e o Clear Button real é
// clicado: a máscara, o Clear Button que aparece com o campo preenchido e a
// data vêm do componente. O hover segue a ponta do dedo (`followTip`), o
// campo fica em hover com o dedo sobre ele e em Active / Focus enquanto se
// digita, e o botão do calendário, os dias e o Clear Button mostram o
// Pressed no clique. Com movimento reduzido: o campo preenchido e o painel
// aberto com o dia 16, sem a mão.

/** As partes que a mão toca (o `data-demo` de cada uma). */
type Key = "trigger" | "day" | "clear" | "input"

const parts: Record<Key, string> = {
  trigger: "[data-slot=date-picker-trigger]",
  // O botão do dia (a célula da tabela também tem o `data-day`).
  day: "button[data-day='2026-01-16']",
  clear: "[data-slot=input-clear]",
  input: "[data-slot=input-text-field] input",
}

/** As partes dentro do campo: com o dedo nelas, o campo fica em hover. */
const inField: Key[] = ["trigger", "clear", "input"]

/**
 * Marca as partes com o `data-demo` (o que o `followTip` procura). O
 * Clear Button entra e sai com o valor, que muda dentro do DatePicker (a
 * digitação), sem render da animação: marca de novo antes de cada medida.
 */
function tagParts(root: HTMLElement) {
  for (const [key, selector] of Object.entries(parts)) {
    root.querySelector(selector)?.setAttribute("data-demo", key)
  }
}

/** Onde a ponta do dedo toca a parte: no meio, um pouco abaixo. */
function measure(root: HTMLElement, key: Key) {
  tagParts(root)
  const part = root.querySelector<HTMLElement>(parts[key])
  const origin = root.getBoundingClientRect()
  if (!part) return { x: 0, y: 0 }
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  // No input, sobre o começo do texto.
  const fx = key === "input" ? 0.25 : 0.5
  return {
    x: (rect.left - origin.left + rect.width * fx) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

/** Escreve no input como a pessoa, pelo valor nativo e o evento de input. */
function typeInto(input: HTMLInputElement, text: string) {
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )?.set?.call(input, text)
  input.dispatchEvent(new Event("input", { bubbles: true }))
}

export function DatePickerOpenDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState<Date | undefined>()
  const [focused, setFocused] = useState(false)
  const [hover, setHover] = useState<Key | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  // A cada render: marca as partes com o `data-demo` (o Clear Button entra e
  // sai com o valor) e liga o hover e o Pressed forçados nelas e no campo.
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    const toggle = (el: Element | null, attr: string, on: boolean) => {
      if (on) el?.setAttribute(attr, "")
      else el?.removeAttribute(attr)
    }
    tagParts(root)
    for (const [key, selector] of Object.entries(parts)) {
      const el = root.querySelector(selector)
      toggle(el, "data-force-hover", hover === key)
      toggle(el, "data-force-active", hover === key && cursor.pressed)
    }
    const field = root.querySelector("[data-slot=input-text-field]")
    toggle(field, "data-force-hover", !focused && inField.includes(hover!))
    toggle(field, "data-force-focus-within", focused)
  })

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}
    let at: Key = "trigger"
    const input = () =>
      root.querySelector<HTMLInputElement>(parts.input) as HTMLInputElement

    /** Leva a mão até a parte (se ela não estiver lá) e clica. */
    async function press(key: Key) {
      const target = measure(root!, key)
      if (key !== at) {
        setCursor({ ...target, pressed: false })
        stopTip = followTip<Key>(root!, setHover)
        if (!(await step(550))) return false
        stopTip()
        setHover(key)
        at = key
        if (!(await step(350))) return false
      } else if (!(await step(700))) return false
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      return true
    }

    /**
     * O Clear Button real: o campo fica vazio e o botão some. O input se
     * estende até onde ele estava: o dedo passa a ficar sobre o input.
     */
    function clear() {
      root!.querySelector<HTMLElement>(parts.clear)?.click()
      setHover("input")
    }

    async function loop() {
      setOpen(false)
      setPicked(undefined)
      setFocused(false)
      typeInto(input(), "")
      // A mão aparece já sobre o botão do calendário, em hover.
      setCursor({ ...measure(root!, "trigger"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("trigger")
      while (!cancelled) {
        // Abre pelo botão do calendário e escolhe o dia 16.
        if (!(await press("trigger"))) return
        setPicked(undefined)
        setOpen(true)
        if (!(await press("day"))) return
        setPicked(DAY)
        typeInto(input(), "16/01/2026")
        if (!(await step(150))) return
        // Escolher a data fecha o painel; o dia sumiu com ele.
        setOpen(false)
        setHover(null)
        if (!(await step(1000))) return
        // Limpa e digita a mesma data.
        if (!(await press("clear"))) return
        clear()
        if (!(await press("input"))) return
        setFocused(true)
        let text = ""
        for (const digit of "16012026") {
          if (!(await step(140))) return
          text = input().value + digit
          typeInto(input(), text)
        }
        if (!(await step(900))) return
        // Limpa de novo: o ciclo volta ao começo.
        if (!(await press("clear"))) return
        clear()
        setFocused(false)
        if (!(await step(700))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced])

  const isOpen = reduced || open

  return (
    <div ref={ref} className="relative flex w-max flex-col items-start gap-3">
      <DateField defaultValue={reduced ? DAY : undefined} />
      {/* No fluxo, para a altura do box não mudar; abre e fecha como o
          Popover real (100ms, opacidade e escala a partir do campo). */}
      <div
        data-demo-closed={isOpen ? undefined : ""}
        className={cn(
          "origin-top-left transition-[opacity,scale] duration-100",
          !isOpen && "scale-95 opacity-0"
        )}
      >
        <DayPanel
          footer={false}
          // Com `onSelect`, o `selected` do DayPicker é controlado.
          calendar={{ selected: reduced ? DAY : picked, onSelect: () => {} }}
        />
      </div>
      {!reduced && shown && (
        <Cursor
          className="absolute top-0 left-0 z-50 transition-transform duration-500 ease-in-out"
          style={{
            // A ponta do dedo fica em (1, 1) do Cursor.
            transform: `translate(${cursor.x - 1}px, ${cursor.y - 1}px) scale(${cursor.pressed ? 0.85 : 1})`,
            transitionDuration: cursor.pressed ? "100ms" : undefined,
          }}
        />
      )}
    </div>
  )
}
