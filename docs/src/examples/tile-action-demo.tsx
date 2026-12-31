import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft02Icon,
  Calendar03Icon,
  Download01Icon,
  File01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { ListItem } from "@/components/ui/list-item"
import { Tile } from "@/components/ui/tile"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { StaticToast } from "../layout/static-toast"
import { followTip } from "./chip-menu-demo"

// O fluxo do board (o clique → "Navega ou executa ação") com o Tile real, nos
// dois casos. A mão:
// 1. clica em Agenda: a página Agenda abre (navegação);
// 2. clica em Voltar: a tela inicial volta;
// 3. clica em Exportar: o Toast confirma a ação, sem sair da página.
// O ciclo termina onde começou, com a mão de volta a Agenda. O hover segue a
// ponta do dedo; o Tile não tem Pressed, o botão Voltar tem. As duas páginas
// ficam sempre no DOM, para a altura não mudar. Com movimento reduzido: a tela
// inicial com o Toast, sem a mão.

type Key = "agenda" | "export" | "back"

const events = [
  { label: "Reunião de equipe", description: "Hoje, 10:00" },
  { label: "Revisão do projeto", description: "Amanhã, 14:30" },
]

/** Onde a ponta do dedo toca a parte: num canto livre do Tile. */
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

export function TileActionDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState<"home" | "agenda">("home")
  const [toast, setToast] = useState(false)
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

    async function press(key: Key) {
      const target = measure(root!, key)
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      return true
    }

    async function loop() {
      setPage("home")
      setToast(false)
      // A mão aparece já sobre a Agenda, em hover.
      setCursor({ ...measure(root!, "agenda"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("agenda")
      if (!(await step(700))) return
      while (!cancelled) {
        if (!(await press("agenda"))) return
        setPage("agenda")
        setHover(null)
        if (!(await step(1200))) return
        if (!(await move("back"))) return
        if (!(await press("back"))) return
        setPage("home")
        setHover(null)
        if (!(await step(700))) return
        if (!(await move("export"))) return
        if (!(await press("export"))) return
        setToast(true)
        if (!(await step(2200))) return
        setToast(false)
        if (!(await step(500))) return
        if (!(await move("agenda"))) return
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

  const isHome = reduced || page === "home"
  const pageClass = (visible: boolean) =>
    cn(
      "absolute inset-0 flex flex-col gap-4 p-5 transition-opacity duration-200",
      !visible && "opacity-0"
    )

  return (
    <div
      ref={ref}
      className="relative h-64 w-100 overflow-hidden rounded-md bg-background-primary"
    >
      <div
        data-demo-closed={isHome ? undefined : ""}
        className={pageClass(isHome)}
      >
        <p className="flex h-8 items-center text-heading-small text-text-primary">
          Início
        </p>
        <div className="flex gap-6">
          <Tile
            icon={Calendar03Icon}
            label="Agenda"
            data-demo="agenda"
            {...forced("agenda")}
          />
          <Tile icon={File01Icon} label="Arquivos" />
          <Tile
            icon={Download01Icon}
            label="Exportar"
            data-demo="export"
            {...forced("export")}
          />
        </div>
      </div>
      <div
        data-demo-closed={isHome ? "" : undefined}
        className={pageClass(!isHome)}
      >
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
          <p className="text-heading-small text-text-primary">Agenda</p>
        </div>
        <div className="flex flex-col">
          {events.map((event) => (
            <ListItem key={event.label} type="divider" {...event} />
          ))}
        </div>
      </div>
      <div
        className={cn(
          "absolute inset-x-2.5 bottom-2.5 transition-[opacity,translate] duration-200",
          !reduced && !toast && "translate-y-2 opacity-0"
        )}
      >
        <StaticToast color="success">Relatório exportado</StaticToast>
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
