import { AccessibilityDoc, type Principle } from "../layout/accessibility"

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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        application:
          "O ícone de status é decorativo e fica oculto; o tipo da mensagem precisa estar no texto, como “Não foi possível salvar”.",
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
          "Sucesso, aviso e erro não dependem só da cor: cada um tem ícone próprio e o texto diz o que aconteceu.",
        responsibility: "Compartilhada",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Mensagem e ação atingem 4,5:1 sobre o fundo do Toast em Light e Dark.",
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
          "Os ícones de status ficam acima de 3:1 contra o fundo do Toast; o de atenção tem 3,29:1 no Dark.",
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
        id: "2.2.1",
        name: "Ajustável por tempo",
        url: understanding("timing-adjustable"),
        level: "A",
        application:
          "O Toast some depois de 5s, ou 10s quando tem ação. Hover e foco pausam o tempo. Ações importantes não podem existir só no Toast: ofereça também outro caminho na página.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; revisão de código",
        status: "pass",
      },
      {
        id: "2.1.1",
        name: "Teclado",
        url: understanding("keyboard"),
        level: "A",
        application:
          "A ação e o botão “Fechar notificação” são alcançados pelo teclado na região “Notificações”.",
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
          "O Toast não puxa o foco ao aparecer. Enquanto o foco ou o ponteiro estiver nele, a contagem para sumir fica pausada, e ele não desaparece com o foco dentro.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        // O documento diz que os dois seguem os tamanhos do Button, a partir de
        // 32px; a ação é um texto clicável (medida no Storybook).
        application: "A ação tem 24px de altura, e o botão Fechar, 32px.",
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
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application:
          "Os Toasts entram numa região ao vivo e são anunciados com título e descrição, sem tirar o foco do lugar. O de erro (danger) tem prioridade alta e é anunciado na hora. Os nomes “Notificações” e “Fechar notificação” são configuráveis no Toaster.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function ToastAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
