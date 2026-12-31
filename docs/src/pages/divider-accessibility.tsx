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
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application: (
          <>
            Função <Code>separator</Code>, com orientação horizontal ou
            vertical. Não é a única forma de separar conteúdos: títulos e
            espaçamento também precisam deixar a estrutura clara, porque a linha
            some no alto contraste.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; alto contraste emulado",
        status: "pass",
      },
    ],
  },
]

export function DividerAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
