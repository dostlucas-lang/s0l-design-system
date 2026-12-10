import { useEffect, useRef, useState, type RefObject } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

import cursorDefault from "../assets/cursor-default.svg"

import { Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Exemplos de "Fazer" / "Não fazer" do Accordion. Todos usam o Accordion real
// no estilo padrão (Divider), com as perguntas de uma central de ajuda.
// Fazer e Não fazer mostram o mesmo cenário, mudando só a regra.

const faq = [
  {
    value: "entrega",
    title: "Prazos de entrega",
    content:
      "Pedidos chegam em até 5 dias úteis nas capitais e em até 10 dias úteis nas demais cidades.",
  },
  {
    value: "trocas",
    title: "Trocas e devoluções",
    content:
      "Você pode devolver um produto em até 30 dias após o recebimento, sem custo de envio.",
  },
  {
    value: "pagamento",
    title: "Formas de pagamento",
    content: "Aceitamos cartão de crédito, Pix e boleto bancário.",
  },
]

/** As perguntas frequentes, com os itens de `open` expandidos. */
function FaqAccordion({ open = [] }: { open?: string[] }) {
  return (
    <Accordion defaultValue={open} className="w-full">
      {faq.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

// Rolagem -------------------------------------------------------------------
// Duas animações em loop. Fazer: os três itens abertos numa área visível de
// altura fixa, e a página rola até o fim e volta. Não fazer: um item aberto
// com texto longo numa caixa de altura fixa, que rola dentro do item. Nas
// duas, a barra de rolagem acompanha.
// A distância é medida no conteúdo real, então vale para qualquer largura.
// Com movimento reduzido, ficam paradas no topo.

// O ritmo, como numa roda de mouse ou num trackpad: um único impulso, que
// arranca rápido e desacelera, desce até o fim; outro volta ao topo.
// `to` é a fração da distância total; sem `to`, é uma pausa.
const scrollRhythm: { to?: number; ms: number }[] = [
  { ms: 1000 },
  { to: 1, ms: 1000 },
  { ms: 1200 },
  { to: 0, ms: 1000 },
]

/** Arranque rápido e parada suave, como o momento de uma rolagem real. */
const flick = "cubic-bezier(0.15, 0.75, 0.3, 1)"

const SCROLL_DURATION = scrollRhythm.reduce((sum, step) => sum + step.ms, 0)

/** Os keyframes do ritmo, para um deslocamento final de `end` px. */
function scrollFrames(end: number): Keyframe[] {
  const frames: Keyframe[] = []
  let elapsed = 0
  let at = 0
  for (const step of scrollRhythm) {
    const moving = step.to !== undefined
    frames.push({
      transform: `translateY(${at * end}px)`,
      offset: elapsed / SCROLL_DURATION,
      easing: moving ? flick : "linear",
    })
    elapsed += step.ms
    if (moving) at = step.to!
  }
  frames.push({ transform: `translateY(${at * end}px)`, offset: 1 })
  return frames
}

/**
 * Rola `content` dentro de uma área de `view` px de altura, em loop, e move
 * o `thumb` da `ScrollBar` de cima a baixo da barra, junto. Devolve a altura
 * do thumb, proporcional à parte visível do conteúdo.
 */
function useScrollLoop(
  content: RefObject<HTMLElement | null>,
  thumb: RefObject<HTMLElement | null>,
  view: number
) {
  const reduced = usePrefersReducedMotion()
  const track = view - SCROLL_BAR_INSET * 2
  const [thumbHeight, setThumbHeight] = useState(track)

  useEffect(() => {
    const c = content.current
    const t = thumb.current
    if (!c || !t) return
    let animations: Animation[] = []

    const start = () => {
      animations.forEach((a) => a.cancel())
      animations = []
      const distance = Math.max(0, c.offsetHeight - view)
      const bar = Math.min(track, (track * view) / c.offsetHeight)
      setThumbHeight(bar)
      if (reduced || distance === 0) return
      const timing = { duration: SCROLL_DURATION, iterations: Infinity }
      animations = [
        c.animate(scrollFrames(-distance), timing),
        t.animate(scrollFrames(track - bar), timing),
      ]
    }

    start()
    // Recomeça quando a largura muda a altura do conteúdo.
    const observer = new ResizeObserver(start)
    observer.observe(c)
    return () => {
      observer.disconnect()
      animations.forEach((a) => a.cancel())
    }
  }, [content, thumb, view, track, reduced])

  return thumbHeight
}

// A barra de rolagem do Figma (.Scroll Bar Vertical): coluna de 12px com
// 4px de respiro em cima e embaixo, e o thumb em pílula de 6px de largura,
// na cor inversa a 30%. A altura do thumb e o movimento vêm do
// `useScrollLoop`.
const SCROLL_BAR_INSET = 4

function ScrollBar({
  thumb,
  height,
  className,
}: {
  thumb: RefObject<HTMLSpanElement | null>
  height: number
  className: string
}) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute inset-y-0 flex w-3 justify-center py-1",
        className
      )}
    >
      <span
        ref={thumb}
        className="block w-1.5 rounded-full bg-background-inverse-default opacity-30"
        style={{ height }}
      />
    </span>
  )
}

/** Altura da área visível da página, no Fazer. */
const PAGE_VIEW = 320

export function ScrollDoExample() {
  const content = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLSpanElement>(null)
  const thumbHeight = useScrollLoop(content, thumb, PAGE_VIEW)
  return (
    <Example
      kind="do"
      label="Animação em loop: Accordion de perguntas com Prazos de entrega, Trocas e devoluções e Formas de pagamento expandidos. O conteúdo passa da área visível, e a página rola até o fim e volta ao topo, com a barra de rolagem à direita acompanhando"
    >
      <div className="relative w-80" style={{ height: PAGE_VIEW }}>
        <div className="h-full overflow-hidden">
          <div ref={content}>
            <FaqAccordion open={faq.map((item) => item.value)} />
          </div>
        </div>
        {/* A barra de rolagem da página, à direita do Accordion. */}
        <ScrollBar thumb={thumb} height={thumbHeight} className="-right-4" />
      </div>
    </Example>
  )
}

/** Altura da caixa de texto com rolagem interna, no Não fazer. */
const BODY_VIEW = 120

const longDelivery = [
  "Pedidos chegam em até 5 dias úteis nas capitais e em até 10 dias úteis nas demais cidades.",
  "O prazo começa a contar depois da confirmação do pagamento. No boleto, a confirmação leva até 2 dias úteis.",
  "Pedidos com itens de estoques diferentes podem chegar em entregas separadas, cada uma com o seu código de rastreio.",
  "Em feriados e períodos promocionais, os prazos podem aumentar em até 3 dias úteis.",
]

export function ScrollDontExample() {
  const content = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLSpanElement>(null)
  const thumbHeight = useScrollLoop(content, thumb, BODY_VIEW)
  const [first, ...rest] = faq
  return (
    <Example
      kind="dont"
      label="Animação em loop: Accordion de perguntas com só o item Prazos de entrega expandido. O texto do item é longo e fica numa caixa de altura fixa, que rola até o fim e volta ao topo dentro do próprio item, com uma barra de rolagem própria"
    >
      <Accordion defaultValue={[first.value]} className="w-80">
        <AccordionItem value={first.value}>
          <AccordionTrigger>{first.title}</AccordionTrigger>
          <AccordionContent>
            {/* Altura fixa no Body: o texto passa dela e rola por dentro. */}
            <div
              className="relative overflow-hidden pr-4"
              style={{ height: BODY_VIEW }}
            >
              <div ref={content}>
                {longDelivery.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ScrollBar
                thumb={thumb}
                height={thumbHeight}
                className="right-0"
              />
            </div>
          </AccordionContent>
        </AccordionItem>
        {rest.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

// Área de interação ---------------------------------------------------------
// Figma: [S0L] Design System Documentação, frames "Click Area Do" (57:4032)
// e "Click Area Don't" (57:4031). Um item expandido, com a área de
// interação pintada em roxo #9747FF a 30% (cor de anotação, não é token) e o
// cursor do Figma (Cursors / General) sobre ela.

/** O cursor do Figma (24 × 24px), posicionado por `className`. */
function Cursor({ className }: { className: string }) {
  return (
    <img
      src={cursorDefault}
      alt=""
      width={24}
      height={24}
      className={cn(
        "pointer-events-none absolute size-6 max-w-none",
        className
      )}
    />
  )
}

/** O item "Prazos de entrega" expandido, com classes no trigger. */
function DeliveryItem({ triggerClassName }: { triggerClassName: string }) {
  const [item] = faq
  return (
    <Accordion defaultValue={[item.value]} className="w-full">
      <AccordionItem value={item.value}>
        <AccordionTrigger className={triggerClassName}>
          {item.title}
        </AccordionTrigger>
        <AccordionContent>{item.content}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function InteractionAreaDoExample() {
  return (
    <Example
      kind="do"
      label="Item Prazos de entrega expandido, com a área de interação marcada cobrindo todo o header, do título ao chevron, e o cursor do mouse sobre o título"
    >
      <div className="relative w-80">
        {/* O trigger ocupa o header inteiro (320 × 64px): a área o cobre. */}
        <DeliveryItem triggerClassName="relative rounded-none after:pointer-events-none after:absolute after:inset-0 after:bg-[#9747ff]/30" />
        <Cursor className="top-5 left-[131px]" />
      </div>
    </Example>
  )
}

export function InteractionAreaDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo item Prazos de entrega expandido, mas a área de interação marcada cobre só o chevron, à direita do título, com o cursor do mouse sobre ele"
    >
      <div className="relative w-80">
        {/* A área é só o chevron (20 × 20px). */}
        <DeliveryItem triggerClassName="[&_[data-slot=accordion-trigger-icon]]:bg-[#9747ff]/30" />
        {/* No Figma, 1px à direita e 11px abaixo do canto do chevron. */}
        <Cursor className="top-[33px] -right-[5px]" />
      </div>
    </Example>
  )
}

// Expansão de itens ---------------------------------------------------------

// Animações Múltiplo (Fazer) e Único (Cuidado): o Accordion real, controlado por
// uma sequência em loop. O cursor (o do Figma) vai até o primeiro item,
// que fica em Hover, e clica: o item abre. Depois vai ao segundo e clica:
// no Múltiplo os dois ficam abertos; no Único, o primeiro fecha. No fim,
// tudo fecha e o cursor volta ao ponto de partida. As posições do cursor
// são medidas nos headers reais, então acompanham o layout.
// Com movimento reduzido, mostra o estado final parado, sem cursor.

type DemoMode = "multiple" | "single"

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

/** Onde o cursor para: sobre o título, a 40% do header, no meio da altura. */
function pointOnHeader(root: HTMLElement, index: number) {
  const header = root.querySelectorAll("[data-slot=accordion-trigger]")[index]
  const origin = root.getBoundingClientRect()
  const rect = header.getBoundingClientRect()
  // A animação é reduzida com `scale`: as medidas da tela voltam ao
  // tamanho de layout, em que o cursor é posicionado.
  const k = origin.width / root.offsetWidth
  return {
    x: (rect.left - origin.left + rect.width * 0.4) / k,
    y: (rect.top - origin.top + rect.height / 2) / k,
  }
}

/**
 * O ponto de partida: à direita do Accordion, na altura do primeiro header.
 * Fica na margem do exemplo, sem ocupar altura abaixo dos itens.
 */
function restingPoint(root: HTMLElement) {
  const header = root.querySelector("[data-slot=accordion-trigger]")!
  const origin = root.getBoundingClientRect()
  const rect = header.getBoundingClientRect()
  const k = origin.width / root.offsetWidth
  return {
    x: root.offsetWidth + 16,
    y: (rect.top - origin.top + rect.height / 2) / k,
  }
}

function AccordionDemo({ mode }: { mode: DemoMode }) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [first, second] = faq
  const finalValue =
    mode === "multiple" ? [first.value, second.value] : [second.value]
  const [value, setValue] = useState<string[]>([])
  const [hovered, setHovered] = useState<string | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })
  // O cursor só aparece depois de chegar ao ponto de partida, para não
  // entrar deslizando do canto na primeira vez.
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)
    const moveTo = (point: { x: number; y: number }) =>
      setCursor({ ...point, pressed: false })
    const click = async () => {
      setCursor((c) => ({ ...c, pressed: true }))
      if (!(await step(150))) return false
      setCursor((c) => ({ ...c, pressed: false }))
      return true
    }

    async function loop() {
      // Medido uma vez, com tudo recolhido: no fim do ciclo os itens ainda
      // estão fechando quando o cursor volta.
      const rest = restingPoint(root!)
      moveTo(rest)
      if (!(await step(650))) return
      setShown(true)
      while (!cancelled) {
        if (!(await step(800))) return
        moveTo(pointOnHeader(root!, 0))
        if (!(await step(600))) return
        setHovered(first.value)
        if (!(await step(400))) return
        if (!(await click())) return
        setValue([first.value])
        if (!(await step(1000))) return
        setHovered(null)
        // O primeiro já abriu: o segundo header desceu.
        moveTo(pointOnHeader(root!, 1))
        if (!(await step(600))) return
        setHovered(second.value)
        if (!(await step(400))) return
        if (!(await click())) return
        setValue(finalValue)
        if (!(await step(1800))) return
        setHovered(null)
        setValue([])
        if (!(await step(300))) return
        moveTo(rest)
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
    // finalValue muda a cada render, mas só depende de `mode`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, mode])

  const items = () =>
    faq.map((item) => (
      <AccordionItem
        key={item.value}
        value={item.value}
        data-force-hover={hovered === item.value ? "" : undefined}
      >
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent>{item.content}</AccordionContent>
      </AccordionItem>
    ))

  return (
    // Cópias invisíveis dos estados da animação, na mesma célula do grid,
    // reservam a altura do maior deles (no Único, só o primeiro aberto é
    // mais alto que o estado final). O Accordion animado fica por cima, fora
    // do fluxo, então nem a transição entre itens muda a altura da moldura.
    <div className="grid w-full">
      {[[first.value], finalValue].map((open) => (
        <Accordion
          key={open.join()}
          aria-hidden
          value={open}
          allowMultiple
          className="invisible col-start-1 row-start-1 w-full"
        >
          {items()}
        </Accordion>
      ))}
      <div ref={ref} className="relative col-start-1 row-start-1 w-full">
        <div className="absolute inset-x-0 top-0">
          <Accordion
            value={reduced ? finalValue : value}
            allowMultiple={mode === "multiple"}
            className="w-full"
          >
            {items()}
          </Accordion>
        </div>
        {!reduced && shown && (
          <img
            src={cursorDefault}
            alt=""
            width={24}
            height={24}
            className="pointer-events-none absolute top-0 left-0 size-6 max-w-none origin-[8px_5px] transition-transform duration-[600ms] ease-in-out"
            style={{
              // A ponta da seta fica em (8, 5) no desenho de 24 × 24px.
              transform: `translate(${cursor.x - 8}px, ${cursor.y - 5}px) scale(${cursor.pressed ? 0.85 : 1})`,
              transitionDuration: cursor.pressed ? "100ms" : undefined,
            }}
          />
        )}
      </div>
    </div>
  )
}

export function BehaviorDoExample() {
  return (
    <Example
      kind="do"
      label="Animação em loop com as perguntas Prazos de entrega, Trocas e devoluções e Formas de pagamento, que começam recolhidas. O cursor passa sobre Prazos de entrega e clica, e o item abre; depois clica em Trocas e devoluções, que abre também, e os dois ficam abertos"
    >
      <div className="w-80">
        <AccordionDemo mode="multiple" />
      </div>
    </Example>
  )
}

export function BehaviorCautionExample() {
  return (
    <Example
      kind="caution"
      label="Animação em loop com as perguntas Prazos de entrega, Trocas e devoluções e Formas de pagamento, que começam recolhidas. O cursor passa sobre Prazos de entrega e clica, e o item abre; depois clica em Trocas e devoluções, que abre, e Prazos de entrega fecha"
    >
      <div className="w-80">
        <AccordionDemo mode="single" />
      </div>
    </Example>
  )
}
