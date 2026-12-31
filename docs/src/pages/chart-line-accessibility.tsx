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
            O gráfico é um grupo com nome (<Code>aria-label</Code>), e cada
            ponto tem a série, o eixo e o valor anunciados ao navegar. Dê nomes
            claros às séries.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application:
          "Ao navegar, cada ponto diz a série, o período do eixo e o valor juntos, sem depender da posição da linha em relação aos eixos. Para muitas séries ou pontos, ofereça também os dados em uma Table.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
      {
        id: "1.3.2",
        name: "Sequência com significado",
        url: understanding("meaningful-sequence"),
        level: "A",
        application:
          "As setas percorrem os pontos na ordem do eixo horizontal, que costuma ser cronológica.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "As linhas se distinguem só pela cor, com legenda e Tooltip. Por decisão de Design, o risco foi aceito; reavaliar em gráficos com 3 ou mais séries de tons parecidos.",
        responsibility: "Componente",
        validation: "Revisão em escala de cinza",
        status: "accepted",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Rótulos dos eixos, legenda e Tooltip atingem 4,5:1 em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "As linhas e os pontos da paleta Chart ficam acima de 3:1 contra o fundo; o menor valor é 3,10:1.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
        status: "pass",
      },
    ],
  },
  {
    number: 2,
    name: "Operável",
    url: "https://www.w3.org/TR/WCAG22/#operable",
    criteria: [
      {
        id: "2.1.1",
        name: "Teclado",
        url: understanding("keyboard"),
        level: "A",
        application:
          "O gráfico recebe foco com Tab; as setas percorrem os pontos e Esc fecha o Tooltip.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application:
          "O gráfico focado mostra um contorno de 2px, afastado 2px, na cor de destaque, e o ponto ativo fica destacado com o Tooltip aberto.",
        responsibility: "Componente",
        validation: "Captura de tela",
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
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application:
          "O valor do ponto ativo é anunciado por uma região ao vivo enquanto se navega com as setas.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function ChartLineAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
