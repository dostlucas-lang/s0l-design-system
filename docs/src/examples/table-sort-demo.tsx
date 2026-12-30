import { useEffect, useRef, useState } from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSortState,
} from "@/components/ui/table"

import { Cursor } from "../layout/cursor"
import { screenScale } from "../layout/fit"
import { useForcedStates } from "../layout/forced-states"
import { usePrefersReducedMotion, wait } from "../layout/motion"
import { edit, people, remove, TablePanel } from "./table-content"

// Ordenação (node 1098:14294). O board desenha o fluxo em quadros, com o clique
// e uma seta entre eles; aqui, uma animação com a ordenação do componente. A
// mão clica duas vezes em Pessoa (a ordem inverte e volta), depois em Acessos
// (outra coluna ordena) e de novo em Pessoa, onde o ciclo começou.
//
// "E-mail" virou "Acessos": a ordem por e-mail é a mesma dos nomes, e a troca
// de coluna não apareceria.

type Column = "name" | "visits"

const START: TableSortState = { key: "name", direction: "ascending" }

const clicks: { column: Column; sort: TableSortState }[] = [
  { column: "name", sort: { key: "name", direction: "descending" } },
  { column: "name", sort: START },
  { column: "visits", sort: { key: "visits", direction: "ascending" } },
  { column: "name", sort: START },
]

export function TableSortDemo() {
  useForcedStates()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [sort, setSort] = useState(START)
  const [hover, setHover] = useState<Column | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, pressed: false })

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let cancelled = false
    const timers: number[] = []
    const step = (ms: number) => wait(ms, timers).then(() => !cancelled)

    /** O meio da célula de título, a célula toda é clicável. */
    function measure(column: Column) {
      const origin = root!.getBoundingClientRect()
      const rect = root!
        .querySelector(`[data-demo=${column}]`)!
        .getBoundingClientRect()
      const k = screenScale(root!)
      return {
        x: (rect.left - origin.left + rect.width * 0.55) / k,
        y: (rect.top - origin.top + rect.height * 0.55) / k,
      }
    }

    async function loop() {
      let at: Column = "name"
      if (!(await step(600))) return
      setCursor({ ...measure(at), pressed: false })
      setHover(at)
      while (!cancelled) {
        for (const { column, sort: next } of clicks) {
          const target = measure(column)
          if (column !== at) {
            setCursor({ ...target, pressed: false })
            // As duas células são vizinhas: o hover troca no meio do caminho.
            if (!(await step(250))) return
            setHover(column)
            at = column
            if (!(await step(650))) return
          } else if (!(await step(1100))) return
          setCursor({ ...target, pressed: true })
          if (!(await step(150))) return
          setCursor({ ...target, pressed: false })
          setSort(next)
          if (!(await step(900))) return
        }
      }
    }
    loop()
    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [reduced])

  // O hover do fundo é do botão que cobre a célula; o da seta, da célula.
  useEffect(() => {
    ref.current?.querySelectorAll("[data-demo]").forEach((cell) => {
      const on = cell.getAttribute("data-demo") === hover
      cell.toggleAttribute("data-force-hover", on)
      cell.querySelector("button")?.toggleAttribute("data-force-hover", on)
    })
  }, [hover])

  return (
    <div ref={ref} className="relative">
      <TablePanel>
        <Table
          caption="Equipe"
          selectable
          actions="hidden-actions"
          sort={reduced ? START : sort}
        >
          <TableHeader>
            <TableRow>
              <TableHead sortable sortKey="name" data-demo="name">
                Pessoa
              </TableHead>
              <TableHead
                sortable
                sortKey="visits"
                align="right"
                data-demo="visits"
              >
                Acessos
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {people.map((person) => (
              <TableRow
                key={person.name}
                value={person.name}
                selectLabel={person.name}
                sortValues={{ name: person.name, visits: person.visits }}
                actions={[edit, remove]}
              >
                <TableCell type="with-description" description={person.area}>
                  {person.name}
                </TableCell>
                <TableCell type="number">{person.visits}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TablePanel>
      {!reduced && hover && (
        <Cursor
          className="absolute top-0 left-0 z-10 transition-transform duration-500 ease-in-out"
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
