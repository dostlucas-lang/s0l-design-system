import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import {
  alerts,
  DemoBar,
  home,
  PhoneScreen,
  profile,
  Rows,
  ScreenTitle,
  sectionRows,
} from "./bottom-bar-content"
import { followTip } from "./chip-menu-demo"

// A navegação com a Bottom Bar real: a mão toca em Avisos, em Perfil e volta a
// Início, e cada seção abre na hora. O ciclo termina onde começou. O hover
// segue a ponta do dedo (o componente usa o fundo do Pressed também no hover; o
// item ativo não muda). Com movimento reduzido: a tela de Início, sem a mão.

const route = [alerts.label, profile.label, home.label]
const pages = [home.label, alerts.label, profile.label]

/** Onde a ponta do dedo toca: à direita da label, sem cobrir o ícone. */
function measure(root: HTMLElement, label: string) {
  const part = root.querySelector<HTMLElement>(`[data-demo="${label}"]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  return {
    x: (rect.left - origin.left + rect.width * 0.7) / k,
    y: (rect.top - origin.top + rect.height * 0.55) / k,
  }
}

export function BottomBarNavigationDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(home.label)
  const [hover, setHover] = useState<string | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    let stopTip = () => {}

    async function loop() {
      setPage(home.label)
      // A mão aparece já sobre Início, a seção atual.
      setCursor({ ...measure(root!, home.label), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover(home.label)
      if (!(await step(900))) return
      while (!cancelled) {
        for (const label of route) {
          const target = measure(root!, label)
          setCursor({ ...target, pressed: false })
          stopTip = followTip<string>(root!, setHover)
          if (!(await step(600))) return
          stopTip()
          setHover(label)
          if (!(await step(400))) return
          setCursor({ ...target, pressed: true })
          if (!(await step(150))) return
          setCursor({ ...target, pressed: false })
          setPage(label)
          if (!(await step(1300))) return
        }
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced])

  const current = reduced ? home.label : page

  return (
    <div ref={ref} className="relative w-90">
      <PhoneScreen
        bar={
          <DemoBar
            active={current}
            itemProps={(label) => ({
              "data-demo": label,
              "data-force-hover": !reduced && hover === label ? "" : undefined,
              "data-force-active":
                !reduced && hover === label && cursor.pressed ? "" : undefined,
            })}
          />
        }
      >
        {/* As três seções no mesmo lugar, para a altura não mudar. */}
        <div className="relative flex-1">
          {pages.map((label) => (
            <div
              key={label}
              className={cn(
                "absolute inset-0 flex flex-col gap-4",
                current !== label && "invisible"
              )}
            >
              <ScreenTitle>{label}</ScreenTitle>
              <Rows rows={sectionRows[label]} />
            </div>
          ))}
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
