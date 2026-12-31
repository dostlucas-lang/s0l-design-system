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
            É uma lista ordenada com um item por evento. O título de cada item é
            um heading de nível 3 por padrão; ajuste <Code>headingLevel</Code>{" "}
            (2 a 6, ou <Code>false</Code>) para seguir a hierarquia da página.
          </>
        ),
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
          "Se a Tag de um item indicar status, o texto da Tag precisa dizer o status; a cor sozinha não basta.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
        status: "pass",
      },
    ],
  },
]

export function TimelineAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
