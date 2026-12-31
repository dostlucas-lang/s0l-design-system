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
            Tabela nativa nomeada pelo título (<Code>aria-labelledby</Code>),
            com cabeçalhos de coluna. A coluna ordenada tem{" "}
            <Code>aria-sort</Code>. No loading, os cabeçalhos mostram o Skeleton
            e mantêm o nome em texto oculto.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe",
        status: "pass",
      },
      {
        id: "1.4.13",
        name: "Conteúdo em hover ou foco",
        url: understanding("content-on-hover-or-focus"),
        level: "AA",
        // O documento diz que o Tooltip não abre no toque (risco aceito). Hoje o
        // ícone de informação abre no toque em telas sem mouse (`openOnTouch`);
        // o toque foi só simulado, então falta validar em dispositivo real.
        application:
          "O Tooltip do ícone de ajuda do cabeçalho abre no hover e no foco. Em telas sem mouse, abre com um toque no ícone e fecha com um toque fora ou no ícone de novo. Falta validar o toque em dispositivo real.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; toque em dispositivo",
        status: "review",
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
          "Busca, ordenação, seleção de linhas, Mais ações e paginação funcionam pelo teclado. Ordenar é um botão no cabeçalho, ativado com Enter ou Espaço.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        // O documento diz "afastado 2px" em todos; o foco do botão de ordenar é
        // uma borda desenhada sobre a célula.
        application:
          "Contorno de 3px na cor de destaque: por cima da célula nos botões de ordenar, e afastado 2px nos Checkboxes e nas ações.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        // O documento diz 40px de área de clique (só vale para o Checkbox com
        // label; medido no Storybook) e que a ordenação segue os tamanhos do
        // Button.
        application:
          "Os Checkboxes de seleção têm 24px, no centro de uma célula de 44px. O botão de ordenar ocupa a célula inteira do cabeçalho, e Mais ações segue os tamanhos do Button.",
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
            Os controles têm nomes em pt-BR, configuráveis por{" "}
            <Code>labels</Code>: “Selecionar linha”, “Selecionar todas”, “Mais
            ações”, a busca nomeada pelo placeholder e o campo de linhas por
            página.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function DataTableAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
