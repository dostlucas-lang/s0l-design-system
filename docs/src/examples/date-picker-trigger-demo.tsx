import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Calendar04Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Chip } from "@/components/ui/chip"
import { DatePicker } from "@/components/ui/date-picker"
import { HugeiconsIcon } from "@/components/ui/icon"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"

import { followTip } from "./chip-menu-demo"
import { DAY, DayPanel } from "./date-picker-content"

// Gatilho, animado (pedido da pessoa, no lugar do fluxo desenhado no board).
// O Chip é o trigger do DatePicker real (a prop `trigger`); o painel real
// abre num portal, fora da moldura, então o painel é a cópia parada
// (`DayPanel`) que abre e fecha embaixo do Chip, a 12px, como o painel real.
//
// O ciclo:
// 1. a mão clica no Chip "Data" e o painel abre;
// 2. clica no dia 16: o painel fecha sozinho (sem footer, escolher a data
//    fecha). No Fazer, o Chip mostra 16/01/2026 nos `values` e fica Active;
//    no Não fazer, fica Active com a label "Data", sem a data;
// 3. clica no Chip de novo e no dia 16, que desmarca a data (o Calendar de
//    uma data desmarca o dia já escolhido): o Chip volta ao começo.
// O hover segue a ponta do dedo (`followTip`). Os dias mostram o Pressed no
// clique; o Chip não tem Pressed no componente. Com movimento reduzido: o
// Chip com a data escolhida e o painel aberto com o dia 16, sem a mão.

/** As partes que a mão toca (o `data-demo` de cada uma). */
type Key = "chip" | "day"

const parts: Record<Key, string> = {
  chip: "[data-slot=date-picker-trigger]",
  // O botão do dia (a célula da tabela também tem o `data-day`).
  day: "button[data-day='2026-01-16']",
}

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
  // No Chip, sobre a label, que fica no mesmo lugar com ou sem a data.
  const fx = key === "chip" ? 0.35 : 0.5
  return {
    x: (rect.left - origin.left + rect.width * fx) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

const calendarIcon = <HugeiconsIcon icon={Calendar04Icon} />

export function DatePickerTriggerDemo({
  showValue,
}: {
  /** Fazer: a data nos `values` do Chip. Não fazer: só o Active. */
  showValue: boolean
}) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState<Date | undefined>()
  const [hover, setHover] = useState<Key | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  // A cada render: marca as partes e liga o hover e o Pressed forçados.
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    tagParts(root)
    for (const [key, selector] of Object.entries(parts)) {
      const el = root.querySelector(selector)
      const on = (attr: string, value: boolean) =>
        value ? el?.setAttribute(attr, "") : el?.removeAttribute(attr)
      on("data-force-hover", hover === key)
      on("data-force-active", hover === key && cursor.pressed)
    }
  })

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}
    let at: Key = "chip"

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

    /** Clica no dia 16: marca ou desmarca a data, e o painel fecha. */
    async function pickDay(date: Date | undefined) {
      if (!(await press("day"))) return false
      setPicked(date)
      if (!(await step(150))) return false
      setOpen(false)
      setHover(null)
      return true
    }

    async function loop() {
      setOpen(false)
      setPicked(undefined)
      // A mão aparece já sobre o Chip, em hover.
      setCursor({ ...measure(root!, "chip"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("chip")
      while (!cancelled) {
        // Abre pelo Chip e escolhe o dia 16.
        if (!(await press("chip"))) return
        setOpen(true)
        if (!(await pickDay(DAY))) return
        if (!(await step(1200))) return
        // Abre de novo e desmarca o dia: o Chip volta ao começo.
        if (!(await press("chip"))) return
        setOpen(true)
        if (!(await pickDay(undefined))) return
        if (!(await step(900))) return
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
  const value = reduced ? DAY : picked

  return (
    <div ref={ref} className="relative flex w-max flex-col items-start gap-3">
      <DatePicker
        showFooter={false}
        value={value}
        trigger={
          showValue ? (
            <Chip
              menu
              icon={calendarIcon}
              values={value ? ["16/01/2026"] : undefined}
            >
              Data
            </Chip>
          ) : (
            <Chip menu icon={calendarIcon} active={!!value}>
              Data
            </Chip>
          )
        }
      />
      {/* No fluxo, para a altura do box não mudar; abre e fecha como o
          Popover real (100ms, opacidade e escala a partir do Chip). */}
      <div
        data-demo-closed={isOpen ? undefined : ""}
        className={cn(
          "origin-top-left transition-[opacity,scale] duration-100",
          !isOpen && "scale-95 opacity-0"
        )}
      >
        <DayPanel
          footer={false}
          // Com `onSelect`, o `selected` do DayPicker é controlado (sem ele,
          // só vale o valor inicial).
          calendar={{ selected: value, onSelect: () => {} }}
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
