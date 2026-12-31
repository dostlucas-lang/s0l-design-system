import { AccessibilityDoc, Code, type Principle } from "../layout/accessibility"

// Texto do documento "S0L Design System: acessibilidade dos componentes"
// (31 dez. 2026, Lucas dos Santos). Onde o documento e o componente
// divergem, vale o componente; cada diferença está comentada no critério.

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
        application:
          "Cada alça tem nome próprio. No intervalo, as duas alças dizem qual é o mínimo e qual é o máximo, como “Preço mínimo” e “Preço máximo”.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "Trilha preenchida e alça ficam acima de 3:1 contra o fundo. No alto contraste, trilha, preenchimento e alça continuam visíveis em cores do sistema.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens; alto contraste emulado",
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
          "As setas mudam o valor um passo, Page Up e Page Down mudam um passo maior e Home e End vão ao mínimo e ao máximo.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "No intervalo, o Tab passa da alça do mínimo para a do máximo. As alças não se cruzam, então essa ordem nunca se inverte.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Anel de 3px, afastado 2px, em volta da alça focada.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "Além de arrastar a alça, clicar num ponto da trilha leva o valor até ali.",
        responsibility: "Componente",
        validation: "Revisão de código",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        // O documento diz "pelo menos 24px"; a medida é do Storybook.
        application:
          "A alça tem 20px, com área de toque de 24px, e clicar em qualquer ponto da trilha move a alça mais próxima até ali.",
        responsibility: "Componente",
        validation: "axe (target-size); medição",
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
            Cada alça é um <Code>slider</Code> com valor, mínimo e máximo. O
            nome vem de <Code>aria-label</Code> ou <Code>aria-labelledby</Code>;
            num intervalo, <Code>getThumbLabel</Code> nomeia cada alça, como
            “Mínimo” e “Máximo”.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; axe",
        status: "pass",
      },
    ],
  },
]

export function SliderAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
