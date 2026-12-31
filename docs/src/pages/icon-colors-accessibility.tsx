import { AccessibilityDoc, type Principle } from "../layout/accessibility"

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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        application:
          "O ícone fica oculto; o significado precisa estar no texto ao lado.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "A cor do ícone (e do contêiner, quando houver) reforça a categoria, mas não pode ser a única forma de entendê-la: o texto ao lado precisa dizer o que o ícone representa.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "O ícone fica acima de 3:1 contra o fundo, com ou sem o contêiner colorido, em todas as cores.",
        responsibility: "Componente",
        validation: "axe; cálculo de contraste dos tokens",
        status: "pass",
      },
    ],
  },
]

export function IconColorsAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
