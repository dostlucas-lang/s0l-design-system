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
            O anel é uma imagem cujo nome lista cada categoria com o valor. Com{" "}
            <Code>aria-label</Code>, o produto pode dar um resumo próprio.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application:
          "Cada fatia é lida com o seu valor, na legenda e no nome do anel. O total no centro fica junto do seu label.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.2",
        name: "Sequência com significado",
        url: understanding("meaningful-sequence"),
        level: "A",
        application: "A legenda segue a mesma ordem das fatias do anel.",
        responsibility: "Componente",
        validation: "Revisão de código",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "A legenda mostra o rótulo e o valor de cada fatia em texto, então a cor não é a única forma de ler o gráfico.",
        responsibility: "Componente",
        validation: "Revisão em escala de cinza",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O total no centro do anel atinge 4,5:1 sobre o fundo. O axe deixa esse texto como incompleto por estar sobre o anel, e o contraste foi conferido pelos tokens.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "Todas as cores da paleta Chart ficam acima de 3:1 contra o fundo em Light e Dark; o menor valor é 3,10:1.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
        status: "pass",
      },
    ],
  },
]

export function ChartDonutAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
