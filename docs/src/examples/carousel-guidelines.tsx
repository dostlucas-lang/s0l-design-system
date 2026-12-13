import { useEffect, useRef, useState, type ReactNode } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

import { Cursor } from "../layout/cursor"
import { AnnotationLabel, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { FitWidth } from "../layout/fit-width"
import { ProjectCarousel } from "./carousel-content"

// Exemplos das regras de uso do Carousel. Figma: Documentações DS IB
// (Rascunho), nodes 844:5450 (Controles), 844:16830 (Comportamento) e
// 844:16877 (Responsividade). O board é de outra marca, com os controles
// sobre a imagem; aqui o Carousel é o real, com os controles abaixo do item,
// e os itens são Cards de projetos no lugar das fotos.

function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Animações com o Carousel real (Controles e Transição entre itens) --------
// A mão clica nas setas (ou nos indicadores, no Não fazer dos Controles), e
// o Carousel muda de item pela API do Embla. Ela fica parada sobre o alvo
// entre um clique e outro e só se move, na horizontal, para trocar de alvo;
// a seta mostra hover enquanto a mão está sobre ela (pedido da pessoa). Os
// indicadores não têm hover: no componente, não são controles. As posições
// são medidas nas peças reais. A altura do box não muda: os Cards têm a
// mesma altura. Com movimento reduzido, o Carousel fica
// parado, sem a mão.

const wait = (ms: number, timers: number[]) =>
  new Promise<void>((resolve) => {
    timers.push(window.setTimeout(resolve, ms))
  })

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return reduced
}

type Arrow = "previous" | "next"

/** Uma seta ou um indicador (pela posição, a partir de 0). */
type Target = Arrow | number

/** Onde a ponta do dedo toca o alvo. */
function measureTarget(root: HTMLElement, target: Target) {
  const part =
    typeof target === "number"
      ? root.querySelectorAll("[data-slot=carousel-indicator]")[target]
      : root.querySelector(`[data-slot=carousel-${target}]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // A animação pode estar reduzida com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  // A ponta do dedo fica abaixo e à direita do ícone ou do ponto, para não
  // cobri-lo.
  const at = 0.75
  const x = (rect.left - origin.left + rect.width * at) / k
  const y = (rect.top - origin.top + rect.height * at) / k
  return { x, y }
}

/**
 * Liga o hover da seta em que a ponta do dedo está, a cada quadro, lendo a
 * posição animada do Cursor. Devolve a função que para o acompanhamento.
 */
function followTip(root: HTMLElement, setHover: (arrow: Arrow | null) => void) {
  let frame = 0
  const track = () => {
    const cursor = root.querySelector<HTMLElement>("img[aria-hidden]")
    if (cursor) {
      const origin = root.getBoundingClientRect()
      const k = origin.width / root.offsetWidth
      // O translate do Cursor já está no tamanho de layout; a ponta fica em
      // (1, 1) dele.
      const m = new DOMMatrix(getComputedStyle(cursor).transform)
      const tip = { x: m.e + 1, y: m.f + 1 }
      const over = (["previous", "next"] as const).find((arrow) => {
        const button = root.querySelector(`[data-slot=carousel-${arrow}]`)
        if (!button) return false
        const rect = button.getBoundingClientRect()
        const left = (rect.left - origin.left) / k
        const top = (rect.top - origin.top) / k
        return (
          tip.x > left &&
          tip.x < left + rect.width / k &&
          tip.y > top &&
          tip.y < top + rect.height / k
        )
      })
      setHover(over ?? null)
    }
    frame = requestAnimationFrame(track)
  }
  frame = requestAnimationFrame(track)
  return () => cancelAnimationFrame(frame)
}

function NavigationDemo({
  sequence,
  abrupt = false,
  controls = "arrows",
}: {
  /** Os alvos clicados em cada ciclo, em ordem. */
  sequence: Target[]
  /** Só os indicadores, sem as setas (o Não fazer dos Controles). */
  controls?: "arrows" | "indicators"
  /** Troca o item de uma vez, sem deslizar (o Cuidado da Transição). */
  abrupt?: boolean
}) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [api, setApi] = useState<CarouselApi>()
  const [hover, setHover] = useState<Arrow | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root || !api) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    // O acompanhamento do hover em andamento, parado também ao desmontar.
    let stopTip = () => {}

    async function loop() {
      // A mão aparece já sobre o primeiro alvo (com o hover, numa seta).
      const hoverOf = (target: Target) =>
        typeof target === "number" ? null : target
      let current = sequence[0]
      setCursor({ ...measureTarget(root!, current), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover(hoverOf(current))
      while (!cancelled) {
        for (const arrow of sequence) {
          const target = measureTarget(root!, arrow)
          if (arrow !== current) {
            // Troca de seta: durante o movimento, o hover segue a ponta do
            // dedo, quadro a quadro (desliga ao sair de uma seta e liga ao
            // entrar na outra).
            setCursor({ ...target, pressed: false })
            stopTip = followTip(root!, setHover)
            if (!(await step(550))) return
            stopTip()
            setHover(hoverOf(arrow))
            current = arrow
            if (!(await step(400))) return
          } else if (!(await step(900))) return
          setCursor({ ...target, pressed: true })
          if (!(await step(150))) return
          setCursor({ ...target, pressed: false })
          if (arrow === "next") api!.scrollNext(abrupt)
          else if (arrow === "previous") api!.scrollPrev(abrupt)
          else api!.scrollTo(arrow, abrupt)
          if (!(await step(500))) return
        }
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced, api, abrupt, sequence])

  // Hover enquanto a mão está sobre a seta; Pressed (o :active do Button)
  // enquanto ela aperta, como no clique real.
  const forced = (arrow: Arrow) =>
    ({
      "data-force-hover": hover === arrow && !reduced ? "" : undefined,
      "data-force-active":
        hover === arrow && cursor.pressed && !reduced ? "" : undefined,
    }) as object

  return (
    <div ref={ref} className="relative w-80">
      <ProjectCarousel
        setApi={setApi}
        controls={controls}
        previousProps={forced("previous")}
        nextProps={forced("next")}
      />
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

// Controles -----------------------------------------------------------------
// O board desenha o fluxo (o clique na seta, uma seta "Navega para o próximo
// item" e o Carousel no item seguinte); a pessoa pediu uma animação no
// lugar. A mão avança dois itens pela seta de próximo e volta dois pela de
// anterior, e o indicador destacado acompanha: o ciclo termina no primeiro
// item, sem salto no loop. As duas regras de contraste do board saíram
// (decisão da pessoa): no componente, os controles nunca ficam sobre o
// conteúdo e têm cores fixas. Por isso o Não fazer tem um cenário só, sem
// título.
//
// O Não fazer (regra reescrita pela pessoa: no board, "Não use indicadores
// sem permitir navegação") é o Carousel sem as setas, navegado por cliques
// nos indicadores: a mão clica no 3º, no 5º e no 1º, e o Carousel vai até o
// item (`scrollTo` da API do Embla; no componente, os indicadores não são
// clicáveis). O ciclo termina no primeiro item, sem salto no loop.

const controlsSequence: Target[] = ["next", "next", "previous", "previous"]
const indicatorsSequence: Target[] = [2, 4, 0]

export function ControlsDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: num Carousel de projetos, a mão clica duas vezes na seta de próximo e duas na de anterior; a cada clique o item muda e o indicador destacado avança ou volta, terminando no primeiro item"
    >
      <NavigationDemo sequence={controlsSequence} />
    </Example>
  )
}

export function ControlsDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação: um Carousel de projetos sem as setas, só com os indicadores; a mão clica no terceiro, no quinto e no primeiro indicador, e a cada clique o Carousel vai até o item correspondente"
    >
      <NavigationDemo sequence={indicatorsSequence} controls="indicators" />
    </Example>
  )
}

// Transição entre itens -----------------------------------------------------
// No board, "Comportamento". A mão clica na seta de próximo, e o Carousel
// passa ao item seguinte: no Fazer, deslizando (a transição do componente);
// no Cuidado (um Não fazer no board, trocado pela pessoa), de uma vez
// (`scrollNext(true)` da API do Embla, o salto que o componente só usa com
// movimento reduzido). O ciclo segue pelos cinco itens: o Carousel dá a
// volta (loop).

const transitionSequence: Target[] = ["next"]

export function TransitionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: a mão clica na seta de próximo de um Carousel de projetos, e o item seguinte entra deslizando da direita, enquanto o atual sai pela esquerda; o indicador destacado avança junto"
    >
      <NavigationDemo sequence={transitionSequence} />
    </Example>
  )
}

export function TransitionCautionExample() {
  return (
    <Example
      kind="caution"
      label="Animação: a mão clica na seta de próximo de um Carousel de projetos, e o item seguinte aparece de uma vez, sem deslizar, como acontece com o movimento reduzido ativado no sistema"
    >
      <NavigationDemo sequence={transitionSequence} abrupt />
    </Example>
  )
}

// Responsividade ------------------------------------------------------------
// O componente mostra um item por vez e não muda a quantidade sozinho: o
// exemplo aplica a regra por classes no item (`basis-1/3`, `basis-1/2`), como
// quem usa o componente faria (a revisar no componente). As larguras são as
// do contêiner em cada tela: 600px, 440px e 320px (a largura padrão dos
// exemplos). Cada Carousel é reduzido na proporção sozinho (`FitWidth`),
// quando não cabe; os títulos ficam no tamanho real (pedido da pessoa). O swipe já funciona no
// componente (arrastar, do Embla); o board marca o gesto com um selo
// "Swipe", que aqui ficou no título do cenário. Os títulos não dizem
// quantos itens cada tela mostra, porque isso varia conforme a necessidade
// (pedido da pessoa); a quantidade continua visível nos Carousels.

export function ResponsiveDoExample() {
  return (
    <Example
      kind="do"
      label="O mesmo Carousel de projetos em três larguras de tela: Tela grande, com 3 itens por vez; Tela média, com 2 itens por vez; Tela pequena, com 1 item por vez e navegação por swipe"
    >
      {/* w-full + max-w-max: centralizado quando cabe; quando não cabe, a
          coluna fica na largura do box, e cada Carousel encolhe nela. */}
      <div className="flex w-full max-w-max flex-col gap-10">
        <Scenario title="Tela grande">
          <FitWidth>
            <ProjectCarousel itemClassName="basis-1/3" className="w-150" />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela média">
          <FitWidth>
            <ProjectCarousel itemClassName="basis-1/2" className="w-110" />
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena, com swipe">
          <FitWidth>
            <ProjectCarousel />
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

export function ResponsiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Um Carousel de projetos com 320px, a largura de um celular, mostrando 3 itens por vez, com os Cards estreitos e os textos espremidos"
    >
      {/* Sem título (pedido da pessoa): o Carousel sozinho, com 320px. */}
      <ProjectCarousel itemClassName="basis-1/3" />
    </Example>
  )
}
