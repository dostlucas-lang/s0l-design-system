import { useEffect, useState } from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

import { usePrefersReducedMotion, wait } from "../layout/motion"

// Não fazer de "Carregamento indeterminado": o Spinner com uma porcentagem que
// avança. Os boards desenham os quadros lado a lado (25%, 50% e 75%); aqui eles
// são os passos de um loop. O 100% fecha o processo, e a porcentagem some antes
// de recomeçar, para não voltar de 100% a 25% de uma vez.

const steps = [25, 50, 75, 100]

export function SpinnerProgressDemo() {
  const reduced = usePrefersReducedMotion()
  const [percent, setPercent] = useState(steps[0])
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reduced) return
    const timers: number[] = []
    let active = true
    const run = async () => {
      while (active) {
        for (const step of steps) {
          setPercent(step)
          setVisible(true)
          await wait(1200, timers)
          if (!active) return
        }
        setVisible(false)
        await wait(400, timers)
      }
    }
    void run()
    return () => {
      active = false
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [reduced])

  return (
    // Largura fixa: o Spinner não se move quando o texto muda de tamanho.
    <div className="flex w-14 flex-col items-center gap-4 text-label-medium text-text-primary">
      <Spinner size={40} />
      <span
        className={cn(
          "transition-opacity duration-200",
          !reduced && !visible && "opacity-0"
        )}
      >
        {reduced ? 50 : percent}%
      </span>
    </div>
  )
}
