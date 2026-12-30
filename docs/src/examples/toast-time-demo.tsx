import { useState } from "react"

import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { Scenario } from "../layout/doc"
import { usePrefersReducedMotion, useSequence } from "../layout/motion"
import { StaticToast } from "../layout/static-toast"

// Tempo de exibição, com os tempos reais e o movimento do componente (sobe de
// baixo e some em opacidade, em 300ms). No Fazer, os dois Toasts aparecem
// juntos: o primeiro some em 5s; no segundo, a mão pausa o tempo aos 3,5s, e
// ele só some depois que ela sai, quando acaba o 1,5s que faltava, como no
// componente. No Não fazer, o Toast some aos 5s com a mão em cima. Com
// movimento reduzido: os Toasts parados, com a mão.

type Hand = "away" | "over"

function TimedToast({ visible, hand }: { visible: boolean; hand?: Hand }) {
  return (
    <div className="relative">
      <div
        data-visible={visible}
        className={cn(
          "transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !visible && "opacity-0"
        )}
      >
        <StaticToast color="info">
          Aguarde alguns minutos enquanto validamos os dados.
        </StaticToast>
      </div>
      {hand && (
        <Cursor
          className={cn(
            "absolute top-1/2 left-1/2 transition-[translate,opacity] duration-500 ease-in-out",
            // Fora do Toast, a mão espera embaixo dele.
            hand === "away" ? "translate-y-10 opacity-0" : "translate-y-2"
          )}
        />
      )}
    </div>
  )
}

export function TimeDoDemo() {
  const reduced = usePrefersReducedMotion()
  const [first, setFirst] = useState(false)
  const [second, setSecond] = useState(false)
  const [hand, setHand] = useState<Hand>("away")

  useSequence(
    [
      [
        800,
        () => {
          setFirst(true)
          setSecond(true)
        },
      ],
      // A mão leva 0,5s para chegar: em cima do Toast aos 3,5s.
      [3000, () => setHand("over")],
      [2000, () => setFirst(false)],
      [3000, () => setHand("away")],
      [1500, () => setSecond(false)],
      [700, () => {}],
    ],
    !reduced
  )

  return (
    <div className="flex flex-col gap-10">
      <Scenario title="Duração: 5 segundos">
        <TimedToast visible={reduced || first} />
      </Scenario>
      <Scenario title="Duração: enquanto o cursor estiver em cima">
        <TimedToast
          visible={reduced || second}
          hand={reduced ? "over" : hand}
        />
      </Scenario>
    </div>
  )
}

export function TimeDontDemo() {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hand, setHand] = useState<Hand>("away")

  useSequence(
    [
      [800, () => setVisible(true)],
      [3000, () => setHand("over")],
      [2000, () => setVisible(false)],
      [1500, () => setHand("away")],
      [700, () => {}],
    ],
    !reduced
  )

  // Parado, o Toast sumindo com a mão em cima, como no board.
  if (reduced)
    return (
      <div className="relative">
        <div className="opacity-50">
          <TimedToast visible />
        </div>
        <Cursor className="absolute top-1/2 left-1/2 translate-y-2" />
      </div>
    )
  return <TimedToast visible={visible} hand={hand} />
}
