import { useEffect, useRef, useState } from "react"

import {
  DropdownCheckboxItem,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
} from "@/components/ui/dropdown"
import { InputSelect } from "@/components/ui/input-select"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { StaticDropdown } from "../layout/static-dropdown"

import { followTip } from "./chip-menu-demo"
import { actions, MoreButton, OFFSET, sortOptions } from "./dropdown-content"

// Abertura e fechamento ("Comportamento" no board, node 427:28807). Os
// fluxos desenhados no board viram animações, com a mão clicando:
// - "actions": o Button de reticências abre o Dropdown de ações; o clique
//   em Ver detalhes fecha. Abre de novo, e um clique fora fecha.
// - "single": o Input Select "Ordenar por" abre a seleção única; o clique
//   em Data de criação seleciona e fecha. Abre de novo e volta para Nome.
// - "multiple": o Input Select "Colunas" abre a seleção múltipla; os
//   cliques em Data de criação e Tamanho marcam as opções e o Dropdown
//   continua aberto; um clique fora fecha. Abre de novo, desmarca as duas e
//   fecha com um clique fora.
// - "hover" (Não fazer): o Dropdown abre só com a mão sobre o Button, sem
//   clique, e fecha quando ela sai.
// As legendas roxas ("Click", "Hover") e as mãos paradas do board saem: a
// animação mostra o movimento. Cada ciclo termina onde começou. A mão
// aparece já sobre o trigger e só se move para trocar de alvo; o hover
// segue a ponta do dedo (`followTip`), e os itens e o Button mostram o
// Pressed no clique (o campo do Input Select não tem Pressed). O Dropdown
// fica no fluxo, invisível quando fechado, para a altura do box não mudar,
// e abre e fecha como o real (100ms, opacidade e escala a partir do
// trigger). Com movimento reduzido: o Dropdown aberto, sem a mão.
//
// No componente, os itens de seleção única fecham ao selecionar, salvo
// quando o Dropdown tem footer (o botão "Aplicar"), como a animação mostra.

export type BehaviorKind = "actions" | "single" | "multiple" | "hover"

type Key = "trigger" | "outside" | `item-${number}`

type Forced = (key: Key) => object

const menuActions = [actions.details, actions.download, actions.share]

/** Onde a ponta do dedo toca a parte (a fração da largura e da altura). */
function measure(root: HTMLElement, key: Key) {
  const part = root.querySelector<HTMLElement>(`[data-demo="${key}"]`)!
  const origin = root.getBoundingClientRect()
  const rect = part.getBoundingClientRect()
  // O `Example` pode reduzir o box com `scale`: volta ao tamanho de layout.
  const k = origin.width / root.offsetWidth
  const fx = key.startsWith("item-") ? 0.7 : key === "trigger" ? 0.6 : 0.5
  return {
    x: (rect.left - origin.left + rect.width * fx) / k,
    y: (rect.top - origin.top + rect.height * 0.6) / k,
  }
}

export function BehaviorDemo({ kind }: { kind: BehaviorKind }) {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(sortOptions[0])
  const [checked, setChecked] = useState<string[]>([])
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
    const start: Key = kind === "hover" ? "outside" : "trigger"
    let at: Key = start
    let checkedNow: string[] = []

    /** Leva a mão até a parte, com o hover seguindo a ponta do dedo. */
    async function moveTo(key: Key) {
      setCursor({ ...measure(root!, key), pressed: false })
      stopTip = followTip<Key>(root!, setHover)
      if (!(await step(550))) return false
      stopTip()
      setHover(key)
      at = key
      return true
    }

    /** Leva a mão até a parte (se ela não estiver lá) e clica. */
    async function press(key: Key) {
      const target = measure(root!, key)
      if (key !== at) {
        if (!(await moveTo(key))) return false
        if (!(await step(350))) return false
      } else if (!(await step(700))) return false
      setCursor({ ...target, pressed: true })
      if (!(await step(150))) return false
      setCursor({ ...target, pressed: false })
      return true
    }

    const toggle = (option: string) => {
      checkedNow = checkedNow.includes(option)
        ? checkedNow.filter((o) => o !== option)
        : sortOptions.filter((o) => o === option || checkedNow.includes(o))
      setChecked(checkedNow)
    }

    /** Fecha o Dropdown: o item ou o Button sob a mão some, sem hover. */
    const close = () => {
      setOpen(false)
      setHover((key) => (key?.startsWith("item-") ? null : key))
    }

    async function cycle() {
      if (kind === "actions") {
        if (!(await press("trigger"))) return false
        setOpen(true)
        if (!(await press("item-0"))) return false
        close()
        if (!(await step(900))) return false
        if (!(await press("trigger"))) return false
        setOpen(true)
        if (!(await press("outside"))) return false
        close()
        return step(900)
      }
      if (kind === "single") {
        for (const index of [1, 0]) {
          if (!(await press("trigger"))) return false
          setOpen(true)
          if (!(await press(`item-${index}`))) return false
          setSelected(sortOptions[index])
          close()
          if (!(await step(900))) return false
        }
        return true
      }
      if (kind === "multiple") {
        for (const order of [
          [1, 2],
          [2, 1],
        ]) {
          if (!(await press("trigger"))) return false
          setOpen(true)
          for (const index of order) {
            if (!(await press(`item-${index}`))) return false
            toggle(sortOptions[index])
          }
          if (!(await press("outside"))) return false
          close()
          if (!(await step(900))) return false
        }
        return true
      }
      // hover: abre sem clique, com a mão parada sobre o Button.
      if (!(await moveTo("trigger"))) return false
      if (!(await step(150))) return false
      setOpen(true)
      if (!(await step(1500))) return false
      // Fecha assim que a ponta do dedo sai do Button, no meio do caminho.
      const leaving = moveTo("outside")
      if (!(await step(150))) return false
      setOpen(false)
      if (!(await leaving)) return false
      return step(1200)
    }

    async function loop() {
      setOpen(false)
      setSelected(sortOptions[0])
      setChecked([])
      // A mão aparece já sobre o ponto de partida.
      setCursor({ ...measure(root!, start), pressed: false })
      if (!(await step(650))) return
      setShown(true)
      setHover(start)
      while (!cancelled) {
        if (!(await cycle())) return
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
      stopTip()
    }
  }, [reduced, kind])

  // O hover do campo do Input Select fica no elemento do campo, que o
  // componente não deixa receber atributos.
  useEffect(() => {
    const field = ref.current?.querySelector("[data-slot=input-select-field]")
    if (!field) return
    if (hover === "trigger" && !reduced)
      field.setAttribute("data-force-hover", "")
    else field.removeAttribute("data-force-hover")
  }, [hover, reduced])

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
  const shownChecked = reduced ? sortOptions.slice(1) : checked
  const button = kind === "actions" || kind === "hover"

  const menu = button ? (
    menuActions.map((action, index) => (
      <DropdownItem
        key={action.label}
        data-demo={`item-${index}`}
        {...forced(`item-${index}`)}
      >
        {action.label}
      </DropdownItem>
    ))
  ) : kind === "single" ? (
    <DropdownRadioGroup value={selected}>
      {sortOptions.map((option, index) => (
        <DropdownRadioItem
          key={option}
          value={option}
          data-demo={`item-${index}`}
          {...forced(`item-${index}`)}
        >
          {option}
        </DropdownRadioItem>
      ))}
    </DropdownRadioGroup>
  ) : (
    sortOptions.map((option, index) => (
      <DropdownCheckboxItem
        key={option}
        checked={shownChecked.includes(option)}
        data-demo={`item-${index}`}
        {...forced(`item-${index}`)}
      >
        {option}
      </DropdownCheckboxItem>
    ))
  )

  const label = button
    ? "Mais ações"
    : kind === "single"
      ? "Ordenar por"
      : "Colunas"

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-80 flex-col",
        button ? "items-end" : "items-start",
        OFFSET
      )}
    >
      {button ? (
        <MoreButton data-demo="trigger" {...forced("trigger")} />
      ) : (
        <div data-demo="trigger" className="w-67">
          <InputSelect
            aria-label={label}
            placeholder={label}
            value={
              kind === "single"
                ? reduced
                  ? sortOptions[0]
                  : selected
                : shownChecked.join(", ") || null
            }
            clearable={false}
          />
        </div>
      )}
      {/* O clique fora: um ponto vazio do box, ao lado do trigger. */}
      <span
        aria-hidden
        data-demo="outside"
        className={cn("absolute top-0 size-10", button ? "left-0" : "right-0")}
      />
      {/* No fluxo, para a altura do box não mudar; abre e fecha como o
          Dropdown real (100ms, opacidade e escala a partir do trigger). */}
      <div
        data-demo-closed={isOpen ? undefined : ""}
        className={cn(
          "w-67 transition-[opacity,scale] duration-100",
          button ? "origin-top-right" : "origin-top-left",
          !isOpen && "scale-95 opacity-0"
        )}
      >
        <StaticDropdown label={label} className="w-67">
          {menu}
        </StaticDropdown>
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
