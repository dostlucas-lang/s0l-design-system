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
          "Label, valor e descrição aparecem na ordem de leitura. O texto do ícone de informação é descrição do ícone e é lido mesmo com o Tooltip fechado.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "Variações positivas e negativas não podem depender só do verde e do vermelho: use sinal ou palavra, como “+12%” ou “queda de 5%”.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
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
          "O Tooltip abre no hover e no foco. Em telas sem mouse, abre com um toque no ícone e fecha com um toque fora ou no ícone de novo. Falta validar o toque em dispositivo real.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; toque em dispositivo",
        status: "review",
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
            O ícone de informação é um botão chamado “Mais informações”
            (configurável por <Code>infoLabel</Code>), com área de toque de
            24px.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function StatsAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
