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
            Com a prop <Code>description</Code> no gatilho, o texto do Tooltip
            vira descrição do gatilho (<Code>aria-describedby</Code>) e é lido
            mesmo com o Tooltip fechado.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O texto do Tooltip atinge 4,5:1 sobre o fundo em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.13",
        name: "Conteúdo em hover ou foco",
        url: understanding("content-on-hover-or-focus"),
        level: "AA",
        // O documento diz que o Tooltip nunca abre no toque; hoje abre em telas
        // sem mouse quando o gatilho só informa (`openOnTouch`). O risco aceito
        // ficou só para controles com ação própria.
        application: (
          <>
            Abre no hover e no foco, fecha com Esc e continua aberto com o
            ponteiro sobre ele. Em telas sem mouse, abre com um toque quando o
            gatilho tem <Code>description</Code>, como os ícones de informação,
            ou com <Code>openOnTouch</Code>. Num controle com ação própria, o
            toque só executa a ação: por decisão de Design, esse risco foi
            aceito. Use o Tooltip só para informação complementar.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; toque em dispositivo",
        status: "accepted",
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
          "O gatilho precisa ser focável, como um botão ou link, para o Tooltip abrir pelo teclado. Não coloque Tooltip em texto ou ícone soltos.",
        responsibility: "Produto",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "O Tooltip não recebe foco: ele aparece quando o gatilho recebe foco e some com Esc ou ao sair. Por isso não pode ter links ou botões; para isso, use Popover.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O gatilho do Tooltip, como um botão de ícone de informação, precisa ter 24px de alvo ou mais.",
        responsibility: "Produto",
        validation: "axe (target-size)",
        status: "pass",
      },
    ],
  },
]

export function TooltipAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
