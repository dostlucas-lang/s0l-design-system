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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        application: (
          <>
            Quando a tecla é um ícone, como Command ou Shift, passe{" "}
            <Code>label</Code> com o nome da tecla: ele é lido no lugar do
            ícone, que fica oculto.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application: (
          <>
            Cada tecla é um elemento <Code>{"<kbd>"}</Code>, e o texto é lido
            como está escrito. O Kbd só mostra o atalho: quem trata as teclas é
            a página.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O texto da tecla atinge 4,5:1 nas versões padrão e Inverse.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
    ],
  },
]

export function KbdAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
