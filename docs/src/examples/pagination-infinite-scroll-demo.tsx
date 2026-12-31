import { useEffect, useRef, useState, type ReactNode } from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

import { usePrefersReducedMotion, wait } from "../layout/motion"
import { scrollElement } from "../layout/scroll-loop"
import { Panel } from "./pagination-content"

// Scroll infinito, animado (pedido da pessoa; no board, a Table e um Spinner
// parados). A área de 280px rola até o fim, o Spinner aparece, os próximos
// itens entram no lugar dele, e a rolagem segue até o Spinner de novo. Depois
// volta ao topo, onde os itens carregados saem sem aparecer (estão abaixo da
// área visível), e o ciclo recomeça igual. A rolagem é a do `useScrollLoop`,
// sem ponteiro. Com movimento reduzido: parado no fim, com o Spinner à vista.

const PAGE = 4

export function InfiniteScrollDemo({
  plain = false,
  children,
}: {
  /** Sem o fundo branco: as linhas da Table já têm o delas. */
  plain?: boolean
  /** A lista, com os `count` primeiros itens: 4 e, depois de carregar, 8. */
  children: (count: number) => ReactNode
}) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(PAGE)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const end = () => el.scrollHeight - el.clientHeight
    if (reduced) {
      el.scrollTop = end()
      return
    }
    let cancelled = false
    const isCancelled = () => cancelled
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)

    async function loop() {
      el!.scrollTop = 0
      while (!cancelled) {
        setCount(PAGE)
        if (!(await step(1000))) return
        if (!(await scrollElement(el!, end(), isCancelled))) return
        if (!(await step(1000))) return
        setCount(PAGE * 2)
        if (!(await step(700))) return
        if (!(await scrollElement(el!, end(), isCancelled))) return
        if (!(await step(1200))) return
        if (!(await scrollElement(el!, 0, isCancelled))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [reduced])

  return (
    <div
      ref={ref}
      className={cn(
        "h-70 w-100 [scrollbar-width:thin] [scrollbar-color:var(--s0l-background-inverse-primary)_var(--s0l-background-secondary)] overflow-y-auto",
        !plain && "bg-background-surface"
      )}
    >
      <Panel plain={plain} className={plain ? "w-full pb-5" : "w-full"}>
        {children(reduced ? PAGE : count)}
        <Spinner size={24} />
      </Panel>
    </div>
  )
}
