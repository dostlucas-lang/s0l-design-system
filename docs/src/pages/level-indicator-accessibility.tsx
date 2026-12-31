import { AccessibilityDoc, Code, type Principle } from "../layout/accessibility"

// Texto do documento "S0L Design System: acessibilidade dos componentes"
// (31 dez. 2026, Lucas dos Santos).

const understanding = (slug: string) =>
  `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`

const principles: Principle[] = [
  {
    number: 1,
    name: "Perceptível",
    url: "https://www.w3.org/TR/WCAG22/#perceivable",
    criteria: [
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "O nível aparece pela quantidade de barras preenchidas e pelo label em texto, não só pela cor. No alto contraste, as barras ficam contornadas e as ativas, preenchidas.",
        responsibility: "Componente",
        validation: "Alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "As barras ativas ficam acima de 3:1 contra o fundo; o Warning tem 3,10:1 no menor caso.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
        status: "pass",
      },
    ],
  },
  {
    number: 4,
    name: "Robusto",
    url: "https://www.w3.org/TR/WCAG22/#robust",
    criteria: [
      {
        id: "4.1.2",
        name: "Nome, função, valor",
        url: understanding("name-role-value"),
        level: "A",
        application: (
          <>
            É um medidor (<Code>meter</Code>) nomeado pelos labels visíveis, com
            o valor anunciado como “1 de 3” (configurável por{" "}
            <Code>getValueText</Code>). Vários grupos de uma mesma escala formam
            um único medidor.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function LevelIndicatorAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
