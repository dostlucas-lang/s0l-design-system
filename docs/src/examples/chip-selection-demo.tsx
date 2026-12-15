import { useEffect, useRef, useState } from "react"

import { Chip, ChipGroup } from "@/components/ui/chip"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { fileTypes } from "./chip-content"
import { followTip } from "./chip-menu-demo"

// Não fazer da Seleção única e múltipla, animado (pedido da pessoa; no
// board, um fluxo parado com o antes e o depois). No grupo Tipo de arquivo,
// o mesmo grupo se comporta ora como seleção única, ora como múltipla:
// 1. Imagens e Vídeos estão marcados; a mão clica em Documentos, que fica
//    marcado, e os outros dois são desmarcados (única);
// 2. a mão clica em Imagens, e Documentos é desmarcado (única);
// 3. a mão clica em Vídeos, que fica marcado junto com Imagens (múltipla).
// O ciclo termina como começou, com Imagens e Vídeos marcados, e a mão volta
// a Documentos: o loop não tem salto.
//
// O componente impede esse erro (com `selection`, o grupo tem um tipo só de
// seleção): o grupo é montado sem `selection`, com o `active` de cada Chip
// controlado pela animação, como quem misturasse os dois faria.
//
// A mão aparece já sobre Documentos e só se move para trocar de Chip, na
// horizontal; o hover segue a ponta do dedo (o Chip não tem Pressed). Com
// movimento reduzido: o grupo depois do primeiro clique, só com Documentos
// marcado, sem a mão.

type Name = (typeof fileTypes)[number]

/** Os cliques do ciclo e a seleção depois de cada um. */
const clicks: { chip: Name; selected: Name[] }[] = [
  { chip: "Documentos", selected: ["Documentos"] },
  { chip: "Imagens", selected: ["Imagens"] },
  { chip: "Vídeos", selected: ["Imagens", "Vídeos"] },
]

const start: Name[] = ["Imagens", "Vídeos"]

/** A ponta do dedo sobre o Chip, a 60% da largura e da altura. */
function measure(root: HTMLElement, chip: Name) {
  const part = root.querySelector<HTMLElement>(`[data-demo="${chip}"]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  return {
    x: (rect.left - origin.left + rect.width * 0.6) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

export function SelectionMixDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Name[]>(start)
  const [hover, setHover] = useState<Name | null>(null)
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
      setSelected(start)
      // A mão aparece já sobre o primeiro Chip, em hover.
      let at: Name = clicks[0].chip
      setCursor({ ...measure(root!, at), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover(at)
      while (!cancelled) {
        for (const { chip, selected: next } of clicks) {
          const target = measure(root!, chip)
          if (chip !== at) {
            // Troca de Chip: durante o movimento, o hover segue a ponta do
            // dedo, quadro a quadro.
            setCursor({ ...target, pressed: false })
            stopTip = followTip<Name>(root!, setHover)
            if (!(await step(550))) return
            stopTip()
            setHover(chip)
            at = chip
            if (!(await step(450))) return
          } else if (!(await step(900))) return
          setCursor({ ...target, pressed: true })
          if (!(await step(150))) return
          setCursor({ ...target, pressed: false })
          setSelected(next)
          // Parado sobre o Chip, para a troca ser lida.
          if (!(await step(900))) return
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

  const current = reduced ? clicks[0].selected : selected

  return (
    <div ref={ref} className="relative w-90">
      <ChipGroup label="Tipo de arquivo" overflow="wrap">
        {fileTypes.map((name) => (
          <Chip
            key={name}
            active={current.includes(name)}
            data-demo={name}
            // Hover enquanto a ponta do dedo está sobre o Chip.
            data-force-hover={!reduced && hover === name ? "" : undefined}
          >
            {name}
          </Chip>
        ))}
      </ChipGroup>
      {!reduced && shown && (
        <Cursor
          className="absolute top-0 left-0 transition-transform duration-500 ease-in-out"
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
