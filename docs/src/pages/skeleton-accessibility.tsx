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
            Cada bloco é decorativo e fica oculto. Envolva os blocos de um
            conteúdo num SkeletonGroup, que marca a região como ocupada (
            <Code>aria-busy</Code>).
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
          "No alto contraste, os blocos ganham contorno em GrayText e continuam visíveis.",
        responsibility: "Componente",
        validation: "Alto contraste emulado",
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
        id: "2.2.2",
        name: "Pausar, parar, ocultar",
        url: understanding("pause-stop-hide"),
        level: "A",
        application:
          "O pulso é contínuo, mas faz parte do carregamento e some quando o conteúdo chega, o que o enquadra na exceção do critério. Por decisão de Design, o pulso continua com movimento reduzido. Se o carregamento puder passar de 5 segundos, mostre uma mensagem de progresso ou troque o Skeleton por outro indicador.",
        responsibility: "Compartilhada",
        validation: "Revisão de código; medição do tempo de carregamento",
        status: "accepted",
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
        application: (
          <>
            O SkeletonGroup tem um <Code>status</Code> oculto com “Carregando”
            (configurável, como “Carregando pedidos”).
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function SkeletonAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
