import { TeamDataTable, team } from "./data-table-content"
import { type ClickStep, useClickLoop } from "./data-table-click-loop"

// Busca, Fazer: a mão clica no campo, "souza" é digitado e a Table mostra as
// três pessoas de páginas diferentes; o X limpa a busca e a lista volta. O
// texto entra no campo real, que filtra as linhas.

const QUERY = "souza"

const input = (root: HTMLElement) => root.querySelector("input[type=search]")

/** O contorno de foco do campo, sem focar de verdade. */
function setFocus(root: HTMLElement, on: boolean) {
  input(root)
    ?.closest('[class*="focus-within"]')
    ?.toggleAttribute("data-force-focus-within", on)
}

/** Põe o texto no campo como uma digitação: o React ouve o evento `input`. */
function type(root: HTMLElement, text: string) {
  const field = input(root)
  if (!field) return
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )!.set!.call(field, text)
  field.dispatchEvent(new Event("input", { bubbles: true }))
}

const steps: ClickStep[] = [
  {
    target: input,
    run: async (root, step) => {
      setFocus(root, true)
      if (!(await step(500))) return
      for (let i = 1; i <= QUERY.length; i++) {
        type(root, QUERY.slice(0, i))
        if (!(await step(130))) return
      }
    },
    hold: 1800,
  },
  {
    target: (root) =>
      input(root)
        ?.closest("[data-slot=data-table-header]")
        ?.querySelector('button[aria-label^="Limpar"]') ?? null,
    run: (root) => {
      type(root, "")
      setFocus(root, false)
    },
    hold: 1600,
  },
]

export function SearchDemo() {
  const { ref, cursor } = useClickLoop(steps)
  const table = (
    <TeamDataTable
      className="w-100"
      rows={team}
      pageSizeOptions={[5, 10, 20]}
    />
  )
  return (
    <div ref={ref} className="relative grid *:[grid-area:1/1]">
      {table}
      {/* A lista cheia, invisível: segura a altura do box durante a busca. */}
      <div className="invisible">{table}</div>
      {cursor}
    </div>
  )
}
