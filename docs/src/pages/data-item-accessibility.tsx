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
          "Cada item é um grupo nomeado pelo label, então o valor é lido junto com o que ele significa. O texto do ícone de informação é descrição do ícone e é lido mesmo com o Tooltip fechado.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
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
          "O Tooltip abre no hover e no foco, fecha com Esc e continua aberto com o ponteiro sobre ele. Em telas sem mouse, abre com um toque no ícone e fecha com um toque fora ou no ícone de novo. Falta validar o toque em dispositivo real.",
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
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O ícone de informação tem 16px, mas a área de toque tem 24px.",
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
            O ícone de informação é um botão chamado “Mais informações”,
            configurável por <Code>infoLabel</Code>.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function DataItemAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
