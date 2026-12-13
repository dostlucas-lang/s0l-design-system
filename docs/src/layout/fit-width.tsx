import { useLayoutEffect, useRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Reduz na proporção só uma parte do exemplo, quando ela é mais larga que o
 * espaço disponível; o resto do box (títulos, anotações) fica no tamanho
 * real. É o mesmo cálculo do `Example`, num nível abaixo: o filho tem a
 * largura dele (fixa, como `w-150`), e o `FitWidth` ocupa a largura do
 * contêiner (`w-full`).
 *
 * O `overflow-hidden` guarda a largura natural do filho: sem ele, ela
 * contaria no `scrollWidth` do box, e o `Example` reduziria tudo de novo.
 * As medidas são aplicadas direto no DOM, sem render, para não piscar.
 */
export function FitWidth({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const fit = () => {
      const available = o.clientWidth
      const natural = i.offsetWidth
      const k = natural > available + 0.5 ? available / natural : 1
      i.style.transform = k < 1 ? `scale(${k})` : ""
      o.style.height = k < 1 ? `${i.offsetHeight * k}px` : ""
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(o)
    observer.observe(i)
    let active = true
    document.fonts?.ready.then(() => active && fit())
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={outer}
      className={cn("w-full min-w-0 overflow-hidden", className)}
    >
      <div ref={inner} className="w-max origin-top-left">
        {children}
      </div>
    </div>
  )
}
