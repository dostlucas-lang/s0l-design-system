import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { Scaled } from "../layout/overlays"

import { followTip } from "./chip-menu-demo"
import {
  DesktopScreen,
  HistoryDrawer,
  SCREEN,
  SCREEN_SCALE,
} from "./drawer-content"

// Movimento, animado (o fluxo do board: as setas Move-In e Move-Out no
// Fazer, "Instant" no Não fazer; Figma: nós 1405:23129 e 1405:23371). O
// Drawer real abre num portal, fora da moldura: aqui é a cópia parada
// (`HistoryDrawer`) numa tela de desktop reduzida na escala do board, com a
// transição do `DrawerContent` copiada:
// - `slide` (Fazer): entra pela direita (2.5rem) e aparece, e sai do mesmo
//   jeito, em 200ms `ease-in-out`; o overlay aparece e some em 150ms, como
//   o Backdrop.
// - `instant` (Não fazer): o Drawer e o overlay surgem e somem no lugar.
// O ciclo: a mão aparece sobre o botão Ver histórico, no centro da tela, e
// clica; o Drawer abre; a mão vai até o fechar do Header e clica; o Drawer
// fecha e a mão volta ao botão. O ciclo termina onde começou. O botão e o
// fechar mostram o hover com a ponta do dedo sobre eles (`followTip`) e o
// Pressed no clique. Com movimento reduzido: o Drawer aberto, sem a mão.

type Key = "trigger" | "close"

const parts: Record<Key, string> = {
  trigger: "[data-part=trigger]",
  close: "[data-slot=drawer-close]",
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
  // O fechar é medido no lugar final: se a entrada do Drawer ainda não
  // terminou (a propriedade `translate` da transição), o deslocamento é descontado.
  const wrap = root.querySelector<HTMLElement>("[data-part=drawer-wrap]")
  const shift =
    key === "close" && wrap
      ? (parseFloat(getComputedStyle(wrap).translate) || 0) * SCREEN_SCALE
      : 0
  return {
    x: (rect.left - origin.left + rect.width * 0.6) / k - shift,
    y: (rect.top - origin.top + rect.height * 0.65) / k,
  }
}

export function DrawerMotionDemo({ motion }: { motion: "slide" | "instant" }) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<Key | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  // Liga o hover e o Pressed forçados na parte sob a ponta do dedo.
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    tagParts(root)
    for (const [key, selector] of Object.entries(parts)) {
      const el = root.querySelector(selector)
      const on = hover === key
      if (on) el?.setAttribute("data-force-hover", "")
      else el?.removeAttribute("data-force-hover")
      if (on && cursor.pressed) el?.setAttribute("data-force-active", "")
      else el?.removeAttribute("data-force-active")
    }
  })

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}
    let at: Key = "trigger"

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

    async function loop() {
      setOpen(false)
      // A mão aparece já sobre o botão, em hover.
      setCursor({ ...measure(root!, "trigger"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("trigger")
      // A cada volta, o press do botão leva a mão de volta do fechar até
      // ele: o ciclo termina onde começou.
      while (!cancelled) {
        if (!(await press("trigger"))) return
        setOpen(true)
        // O overlay cobre o botão: sem hover nele.
        setHover(null)
        if (!(await step(1000))) return
        if (!(await press("close"))) return
        setOpen(false)
        // O fechar sumiu com o Drawer.
        setHover(null)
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
  const slide = motion === "slide"

  return (
    <div ref={ref} className="relative w-max">
      <Scaled width={SCREEN.width} height={SCREEN.height} scale={SCREEN_SCALE}>
        <DesktopScreen>
          <div
            data-part="trigger-wrap"
            data-demo-closed={isOpen ? "" : undefined}
            className="absolute top-1/2 left-1/2 -translate-1/2"
          >
            <Button data-part="trigger" variant="secondary">
              Ver histórico
            </Button>
          </div>
          <span
            className={cn(
              "absolute inset-0 bg-background-overlay",
              slide && "transition-opacity duration-150",
              !isOpen && "opacity-0"
            )}
          />
          <div
            data-part="drawer-wrap"
            data-demo-closed={isOpen ? undefined : ""}
            className={cn(
              "absolute inset-y-0 right-0",
              slide && "transition duration-200 ease-in-out",
              !isOpen && (slide ? "translate-x-10 opacity-0" : "invisible")
            )}
          >
            <HistoryDrawer />
          </div>
        </DesktopScreen>
      </Scaled>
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
