import { useEffect, useRef } from "react"

import { usePrefersReducedMotion, wait } from "../layout/motion"

import { DRAWER, DRAWER_SCALE, HistoryDrawer, Scaled } from "./drawer-content"

// Altura e rolagem, animado (pedido da pessoa, no lugar das marcações
// "Fixo" do board): o Body real do Drawer rola até o fim e volta ao topo,
// com a barra de rolagem do próprio Body acompanhando, enquanto o Header e
// o Footer ficam parados. A rolagem muda o `scrollTop` do `DrawerBody`, sem
// ponteiro (como a rolagem da página no Accordion): um impulso que arranca
// rápido e desacelera (~1s) para descer, uma pausa e outro para subir. A
// distância é medida (`scrollHeight - clientHeight`). Com movimento
// reduzido: o Drawer parado no topo.
//
// No Não fazer (`fixed={false}`), a mesma rolagem, mas da superfície
// inteira: o Body perde a rolagem própria e o Header e o Footer rolam junto
// com a lista, saindo da área visível. A barra de rolagem fina, nas cores
// do Body, passa para a superfície.

/** Desacelera como o `cubic-bezier(0.15, 0.75, 0.3, 1)` do Accordion. */
const easeOut = (t: number) => 1 - (1 - t) ** 4

const SCROLL_DURATION = 1000

export function DrawerScrollDemo({ fixed = true }: { fixed?: boolean }) {
  const reduced = usePrefersReducedMotion()
  const body = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = fixed ? body.current : surface.current
    if (reduced || !el) return
    let cancelled = false
    let frame = 0
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)

    /** Rola de `from` até `to` em `SCROLL_DURATION`, quadro a quadro. */
    const scroll = (from: number, to: number) =>
      new Promise<boolean>((resolve) => {
        const start = performance.now()
        const tick = (now: number) => {
          if (cancelled) return resolve(false)
          const t = Math.min(1, (now - start) / SCROLL_DURATION)
          el.scrollTop = from + (to - from) * easeOut(t)
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve(true)
        }
        frame = requestAnimationFrame(tick)
      })

    async function loop() {
      el!.scrollTop = 0
      while (!cancelled) {
        if (!(await step(1000))) return
        const distance = el!.scrollHeight - el!.clientHeight
        if (!(await scroll(0, distance))) return
        if (!(await step(1200))) return
        if (!(await scroll(distance, 0))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      cancelAnimationFrame(frame)
      el.scrollTop = 0
    }
  }, [reduced, fixed])

  return (
    <Scaled width={DRAWER.width} height={DRAWER.height} scale={DRAWER_SCALE}>
      {fixed ? (
        <HistoryDrawer bodyRef={body} />
      ) : (
        <HistoryDrawer
          surfaceRef={surface}
          className="[scrollbar-width:thin] [scrollbar-color:var(--s0l-background-inverse-default)_var(--s0l-background-secondary)] overflow-y-auto"
          bodyClassName="flex-none overflow-visible"
        />
      )}
    </Scaled>
  )
}
