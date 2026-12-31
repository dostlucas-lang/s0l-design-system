import { useEffect, useRef, useState } from "react"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { ListItem } from "@/components/ui/list-item"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import {
  alerts,
  DemoBar,
  PhoneScreen,
  ScreenTitle,
  sectionRows,
} from "./bottom-bar-content"
import { followTip } from "./chip-menu-demo"

// O item ativo na página da seção e na página interna (pedido da pessoa, no
// lugar de duas telas paradas): a mão abre "Reunião de equipe" na lista de
// Avisos e volta pelo botão Voltar. A barra é uma só e não muda: Avisos
// continua ativo o tempo todo. O ciclo termina onde começou. Com movimento
// reduzido: a página interna, sem a mão.

type Key = "meeting" | "back"

const [meeting, ...otherAlerts] = sectionRows.Avisos

/** Onde a ponta do dedo toca: à direita do texto da linha, ou no botão. */
function measure(root: HTMLElement, key: Key) {
  const part = root.querySelector<HTMLElement>(`[data-demo="${key}"]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  const at = key === "back" ? { x: 0.6, y: 0.6 } : { x: 0.7, y: 0.55 }
  return {
    x: (rect.left - origin.left + rect.width * at.x) / k,
    y: (rect.top - origin.top + rect.height * at.y) / k,
  }
}

export function BottomBarActiveDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState<"section" | "inner">("section")
  const [hover, setHover] = useState<Key | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}

    /** Leva a mão até a parte. */
    async function move(key: Key) {
      setCursor({ ...measure(root!, key), pressed: false })
      stopTip = followTip<Key>(root!, setHover)
      if (!(await step(600))) return false
      stopTip()
      setHover(key)
      return step(500)
    }

    /** Clica na parte sob a mão e abre a página. */
    async function press(key: Key, next: "section" | "inner") {
      const target = measure(root!, key)
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      setHover(null)
      setPage(next)
      return step(1400)
    }

    async function loop() {
      setPage("section")
      // A mão aparece já sobre a linha, em hover.
      setCursor({ ...measure(root!, "meeting"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("meeting")
      if (!(await step(1000))) return
      while (!cancelled) {
        if (!(await press("meeting", "inner"))) return
        if (!(await move("back"))) return
        if (!(await press("back", "section"))) return
        if (!(await move("meeting"))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced])

  const forced = (key: Key) =>
    reduced
      ? {}
      : {
          "data-force-hover": hover === key ? "" : undefined,
          "data-force-active": hover === key && cursor.pressed ? "" : undefined,
        }

  const isInner = reduced || page === "inner"
  // As duas páginas no mesmo lugar, para a altura não mudar.
  const pageProps = (visible: boolean) => ({
    "data-demo-closed": visible ? undefined : "",
    className: cn(
      "absolute inset-0 flex flex-col gap-4",
      !visible && "invisible"
    ),
  })

  return (
    <div ref={ref} className="relative w-90">
      <PhoneScreen bar={<DemoBar active={alerts.label} />}>
        <div className="relative flex-1">
          <div {...pageProps(!isInner)}>
            <ScreenTitle>Avisos</ScreenTitle>
            <div className="flex flex-col">
              <ListItem
                type="divider"
                clickable
                {...meeting}
                data-demo="meeting"
                {...forced("meeting")}
              />
              {otherAlerts.map((row) => (
                <ListItem key={row.label} type="divider" clickable {...row} />
              ))}
            </div>
          </div>
          <div {...pageProps(isInner)}>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Voltar"
                data-demo="back"
                {...forced("back")}
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} />
              </Button>
              <ScreenTitle>{meeting.label}</ScreenTitle>
            </div>
            <p className="text-body-medium text-text-secondary">
              Hoje, às 10:00, na sala principal. Traga as novidades do projeto.
            </p>
          </div>
        </div>
      </PhoneScreen>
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
