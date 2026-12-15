import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import {
  Dropdown,
  DropdownCheckboxItem,
  dropdownBodyClassName,
  dropdownPopupClassName,
} from "@/components/ui/dropdown"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { menuOptions } from "./chip-content"

// Chip com Menu no Dropdown (pedido da pessoa: no lugar do Bottom Sheet do
// board, e animado no lugar do fluxo desenhado).
//
// O Dropdown real abre num portal, fora da moldura: `MenuDropdown` é uma
// cópia parada com a superfície do componente (`dropdownPopupClassName`),
// os itens reais (`DropdownCheckboxItem`, no contexto de um `Dropdown`
// fechado) e o rodapé Limpar / Voltar / Aplicar com as classes do
// `DropdownContent`. 320px, como a cópia do Checkbox: o rodapé cabe inteiro
// (o mínimo do componente é 268px).

/** As partes que a mão toca; cada uma tem o `data-demo` com a chave. */
type Key = "chip" | "clear" | "back" | "apply" | `item-${number}`

type Forced = (key: Key) => object

const notForced: Forced = () => ({})

export function MenuDropdown({
  options = menuOptions,
  checked,
  clear = true,
  forced = notForced,
  className,
}: {
  options?: readonly string[]
  checked: readonly string[]
  /** Sem o Limpar: o Não fazer. */
  clear?: boolean
  /** Hover e Pressed forçados em cada parte, pela animação. */
  forced?: Forced
  className?: string
}) {
  return (
    <Dropdown mobile open={false}>
      <div
        data-slot="dropdown-content"
        className={cn(dropdownPopupClassName, "w-80", className)}
      >
        <div
          data-slot="dropdown-body"
          role="menu"
          aria-label="Tipo de arquivo"
          className={dropdownBodyClassName}
        >
          {options.map((option, index) => (
            <DropdownCheckboxItem
              key={option}
              checked={checked.includes(option)}
              data-demo={`item-${index}`}
              {...forced(`item-${index}`)}
            >
              {option}
            </DropdownCheckboxItem>
          ))}
        </div>
        <div
          data-slot="dropdown-footer"
          className="flex shrink-0 items-center justify-end gap-4 border-t border-border-primary px-4 py-3"
        >
          {clear && (
            <Button
              variant="ghost"
              size="sm"
              className="mr-auto"
              data-demo="clear"
              {...forced("clear")}
            >
              Limpar
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            data-demo="back"
            {...forced("back")}
          >
            Voltar
          </Button>
          <Button size="sm" data-demo="apply" {...forced("apply")}>
            Aplicar
          </Button>
        </div>
      </div>
    </Dropdown>
  )
}

// A animação --------------------------------------------------------------------
// Um Chip Group de filtros com o Chip com Menu "Tipo de arquivo" e o Chip
// "Favoritos" (Chips com e sem menu no mesmo grupo). A mão:
// 1. clica no Chip (o chevron indica o Menu) e o Dropdown abre embaixo;
// 2. marca Apresentações, Planilhas, Imagens e Vídeos e clica em Aplicar: o
//    Dropdown fecha e o Chip fica marcado, com "Apresentações, Planilhas,
//    Imagens +1" (as opções separadas por vírgula até 40 caracteres e o
//    contador para as demais) no lugar da label;
// 3. abre o Menu de novo, clica em Limpar e em Aplicar: o Chip volta à label.
// O ciclo termina onde começou, com a mão sobre o Chip. As opções marcadas só
// valem no Aplicar, como no rodapé do board. A mão aparece já sobre o Chip e
// só se move para trocar de alvo; o hover segue a ponta do dedo, e os itens
// e os botões mostram o Pressed no clique (o Chip não tem Pressed). O
// Dropdown fica no fluxo, invisível quando fechado, para a altura do box não
// mudar. Com movimento reduzido: o Menu aberto com as opções marcadas e o
// Chip com elas, sem a mão.
//
// O grupo tem 384px: o Chip Group limita cada Chip a ¾ dele (288px), e o
// Chip com as opções (277px) cabe sem truncar.

/** As opções marcadas no ciclo, na ordem dos cliques (a do Menu). */
const picks = menuOptions.slice(1)

/** Onde a ponta do dedo toca a parte, na fração (fx, fy) dela. */
function measure(root: HTMLElement, key: Key) {
  const part = root.querySelector<HTMLElement>(`[data-demo="${key}"]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  // Nos itens, sobre o texto, à direita do Checkbox.
  const fx = key.startsWith("item-") ? 0.35 : 0.6
  return {
    x: (rect.left - origin.left + rect.width * fx) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

/**
 * Liga o hover da parte em que a ponta do dedo está, a cada quadro, lendo a
 * posição animada do Cursor. As partes são os `[data-demo]` do `root`; as
 * que estão dentro de um `[data-demo-closed]` (o Dropdown fechado) não
 * contam. Devolve a função que para o acompanhamento. Usado também pela
 * animação da Seleção única e múltipla.
 */
export function followTip<K extends string>(
  root: HTMLElement,
  setHover: (key: K | null) => void
) {
  let frame = 0
  const track = () => {
    const cursor = root.querySelector<HTMLElement>("img[aria-hidden]")
    if (cursor) {
      const origin = root.getBoundingClientRect()
      const k = origin.width / root.offsetWidth
      // O translate do Cursor está no tamanho de layout; a ponta fica em
      // (1, 1) dele.
      const m = new DOMMatrix(getComputedStyle(cursor).transform)
      const tip = { x: m.e + 1, y: m.f + 1 }
      const parts = root.querySelectorAll<HTMLElement>("[data-demo]")
      const over = [...parts].find((part) => {
        if (part.closest("[data-demo-closed]")) return false
        const rect = part.getBoundingClientRect()
        const left = (rect.left - origin.left) / k
        const top = (rect.top - origin.top) / k
        return (
          tip.x > left &&
          tip.x < left + rect.width / k &&
          tip.y > top &&
          tip.y < top + rect.height / k
        )
      })
      setHover((over?.dataset.demo as K | undefined) ?? null)
    }
    frame = requestAnimationFrame(track)
  }
  frame = requestAnimationFrame(track)
  return () => cancelAnimationFrame(frame)
}

export function ChipMenuDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  // `draft`: o que está marcado no Menu; `applied`: o que o Chip mostra.
  const [draft, setDraft] = useState<string[]>([])
  const [applied, setApplied] = useState<string[]>([])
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
    let at: Key = "chip"
    let draftNow: string[] = []

    /** Leva a mão até a parte (se ela não estiver lá) e clica. */
    async function press(key: Key) {
      const target = measure(root!, key)
      if (key !== at) {
        setCursor({ ...target, pressed: false })
        stopTip = followTip<Key>(root!, setHover)
        if (!(await step(550))) return false
        stopTip()
        setHover(key)
        at = key
        if (!(await step(350))) return false
      } else if (!(await step(700))) return false
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      return true
    }

    const pick = (next: string[]) => {
      draftNow = next
      setDraft(next)
    }

    async function loop() {
      setOpen(false)
      setDraft([])
      setApplied([])
      // A mão aparece já sobre o Chip, em hover.
      setCursor({ ...measure(root!, "chip"), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover("chip")
      while (!cancelled) {
        // Abre o Menu e marca as opções.
        if (!(await press("chip"))) return
        setOpen(true)
        for (const option of picks) {
          const index = menuOptions.indexOf(option)
          if (!(await press(`item-${index}`))) return
          pick([...draftNow, option])
        }
        if (!(await press("apply"))) return
        setApplied(draftNow)
        setOpen(false)
        // O Aplicar sumiu com o Dropdown: sem hover até a mão se mover.
        setHover(null)
        if (!(await step(1200))) return
        // Abre de novo e limpa.
        if (!(await press("chip"))) return
        setOpen(true)
        if (!(await press("clear"))) return
        pick([])
        if (!(await press("apply"))) return
        setApplied([])
        setOpen(false)
        setHover(null)
        if (!(await step(900))) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced])

  // Hover enquanto a ponta do dedo está sobre a parte; Pressed (o :active)
  // enquanto a mão aperta.
  const forced: Forced = (key) =>
    reduced
      ? {}
      : {
          "data-force-hover": hover === key ? "" : undefined,
          "data-force-active": hover === key && cursor.pressed ? "" : undefined,
        }

  const isOpen = reduced || open

  return (
    <div ref={ref} className="relative flex w-96 flex-col gap-1">
      <ChipGroup label="Filtros">
        <Chip
          menu
          values={reduced ? picks : applied}
          data-demo="chip"
          {...forced("chip")}
        >
          Tipo de arquivo
        </Chip>
        <Chip>Favoritos</Chip>
      </ChipGroup>
      {/* No fluxo, para a altura do box não mudar; abre e fecha como o
          Dropdown real (100ms, opacidade e escala a partir do Chip). */}
      <div
        data-demo-closed={isOpen ? undefined : ""}
        className={cn(
          "w-max origin-top-left transition-[opacity,scale] duration-100",
          !isOpen && "scale-95 opacity-0"
        )}
      >
        <MenuDropdown checked={reduced ? picks : draft} forced={forced} />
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
