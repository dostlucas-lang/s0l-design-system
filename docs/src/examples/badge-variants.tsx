import { Badge, type BadgeProps } from "@/components/ui/badge"

import { AnnotationNumber, Example } from "../layout/doc"

// Figma: Documentações DS APP (Rascunho), páginas Estilo (node 2198:18578) e
// Variações (node 2198:18604) do Badge. Componente real; números roxos à
// esquerda, 24px entre as colunas e as linhas, como no Figma.

// Estilo ------------------------------------------------------------------

// As cores do componente (prop `color`), não as do board: o board tem
// Disabled e não tem Info (decidido com a pessoa). Info, Success, Warning e
// Danger só existem como ponto. Ordem pedida pela pessoa: Neutral entre
// Danger e Inverse.
type Style = { color: NonNullable<BadgeProps["color"]>; numeric: boolean }

/**
 * As faixas de ponta a ponta, como no Button: cada uma com o fundo em que as
 * cores dela vão (só do exemplo).
 * - Clara (Background/Secondary, o fundo do box): Brand a Danger.
 * - Branca (Background/Primary): Neutral, cujo ponto é Background/Secondary
 *   e sumiria na faixa clara.
 * - Escura (Background/Inverse/Default): Inverse e On Color, que no claro
 *   quase somem.
 */
const bands: { surface: string; styles: Style[] }[] = [
  {
    surface: "",
    styles: [
      { color: "accent", numeric: true },
      { color: "info", numeric: false },
      { color: "success", numeric: false },
      { color: "warning", numeric: false },
      { color: "danger", numeric: false },
    ],
  },
  {
    surface: "bg-background-primary",
    styles: [{ color: "neutral", numeric: true }],
  },
  {
    surface: "bg-background-inverse-default",
    styles: [
      { color: "inverse", numeric: true },
      { color: "on-color", numeric: true },
    ],
  },
]

/**
 * As linhas de uma faixa: o número, o Numérico (quando a cor tem) e o
 * Indicador. As colunas têm largura fixa para as faixas se alinharem.
 */
function StyleRows({ styles, start }: { styles: Style[]; start: number }) {
  return (
    <div className="inline-grid grid-cols-[14px_16px_16px] items-center gap-6">
      {styles.map(({ color, numeric }, i) => (
        <div key={color} className="contents">
          <AnnotationNumber number={start + i} />
          {numeric ? <Badge color={color as "neutral"}>1</Badge> : <span />}
          <Badge color={color} />
        </div>
      ))}
    </div>
  )
}

/** O primeiro número de cada faixa: a numeração continua entre elas. */
const bandStarts = bands.map((_, i) =>
  bands.slice(0, i).reduce((n, band) => n + band.styles.length, 1)
)

export function BadgeStyleExample() {
  return (
    <Example
      label="Cores do Badge, cada uma com o Numérico, quando existe, e o Indicador ao lado, em faixas de fundo. Na faixa clara: 1. Brand; 2. Info, só o ponto; 3. Success, só o ponto; 4. Warning, só o ponto; 5. Danger, só o ponto. Na faixa branca: 6. Neutral. Na faixa escura: 7. Inverse; 8. On Color"
      className="p-0"
    >
      {/* Um bloco só (o Example centraliza um bloco): as faixas empilhadas
          de ponta a ponta. */}
      <div className="flex w-full flex-col">
        {bands.map(({ surface, styles }, i) => (
          <div key={i} className={`flex justify-center p-10 ${surface}`}>
            <StyleRows styles={styles} start={bandStarts[i]} />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Variações ---------------------------------------------------------------

export function BadgeVariationsExample() {
  return (
    <Example label="Tipos do Badge, em Brand: 1. Indicador, só o ponto; 2. Numérico, com o número 1">
      <div className="inline-grid grid-cols-[14px_auto] items-center justify-items-center gap-6">
        <AnnotationNumber number={1} />
        <Badge />
        <AnnotationNumber number={2} />
        <Badge>1</Badge>
      </div>
    </Example>
  )
}
