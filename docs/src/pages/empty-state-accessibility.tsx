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
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application:
          "Ícone, título, descrição e ações aparecem na ordem de leitura. O ícone é decorativo e fica oculto, então o título precisa explicar a situação sozinho, como “Nenhum pedido encontrado”.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "Tem no máximo 360px de largura e se ajusta ao contêiner: cabe em 320px. Em telas estreitas, as ações podem ficar empilhadas, em largura total (direction stacked).",
        responsibility: "Componente",
        validation: "Viewport de 320px (Playwright)",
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
        id: "2.4.6",
        name: "Cabeçalhos e rótulos",
        url: understanding("headings-and-labels"),
        level: "AA",
        application:
          "O título diz o que aconteceu, como “Nenhum resultado para essa busca”, e as ações dizem o próximo passo, como “Limpar filtros”, e não “Saiba mais”.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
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
          "O Empty State não se anuncia sozinho. Quando ele aparece depois de uma ação, como uma busca ou um filtro sem resultado, o produto deve anunciar a mudança (por exemplo, com uma região ao vivo) sem mover o foco.",
        responsibility: "Produto",
        validation: "Leitor de tela",
        status: "review",
      },
    ],
  },
]

export function EmptyStateAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
