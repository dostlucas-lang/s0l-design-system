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
        application: (
          <>
            O item clicável não é um botão inteiro: um <Code>{"<button>"}</Code>{" "}
            transparente cobre o item e recebe o clique, enquanto o Checkbox e
            os botões de ação ficam como controles separados, sem aninhamento.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe (nested-interactive)",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "O item selecionado mostra o Checkbox marcado, e não só um fundo diferente. Status usa Tag com texto.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Título, descrição, metadados e Tags (inclusive Warning, com 5,03:1) atingem 4,5:1 em Light e Dark.",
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
          "A ação principal e os controles internos são paradas de Tab separadas, ativadas com Enter ou Espaço.",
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
          "Dentro do item, o foco segue Checkbox, ação principal e botões de ação, na ordem visual. Acionar um botão de ação não dispara a ação do item.",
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
          "Quando a ação principal recebe foco, o contorno de 3px aparece em volta do item inteiro.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; captura de tela",
        status: "pass",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "O drag handle é só visual. Se o produto permitir reordenar arrastando, precisa oferecer outra forma com um clique, como Mover para cima e Mover para baixo.",
        responsibility: "Produto",
        validation: "Revisão de código",
        status: "review",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        // O documento diz 40px de área de clique no checkbox; sem label, ele tem
        // 24px (medido no Storybook).
        application:
          "O item clicável ocupa a linha inteira; o Checkbox tem 24px e os botões de ação seguem os tamanhos do Button.",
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
            A ação principal leva o nome do label do item (ou de{" "}
            <Code>aria-label</Code>). O item desabilitado usa{" "}
            <Code>aria-disabled</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function ListItemAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
