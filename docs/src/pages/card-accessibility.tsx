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
            O Card clicável não é um botão inteiro: um <Code>{"<button>"}</Code>{" "}
            transparente cobre o card e recebe o clique, enquanto Mais ações e
            os botões do rodapé ficam como controles separados, sem aninhamento.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe (nested-interactive)",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Título, descrição e metadados atingem 4,5:1 sobre o fundo do card, em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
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
          "A ação principal, Mais ações e os botões do rodapé são paradas de Tab separadas, ativadas com Enter ou Espaço.",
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
          "O Card não clicável não cria parada de foco. No clicável, a ordem é ação principal, Mais ações e botões do rodapé, e acionar um deles não dispara a ação do card.",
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
          "Quando a ação principal recebe foco, o contorno de 3px aparece em volta do card inteiro.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "A ação principal ocupa o card inteiro, e Mais ações e os botões do rodapé seguem os tamanhos do Button.",
        responsibility: "Componente",
        validation: "axe (target-size)",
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
            A ação principal leva o nome do <Code>label</Code> do card (ou de{" "}
            <Code>aria-label</Code>, quando não há label). O botão de menu se
            chama “Mais ações”.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function CardAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
