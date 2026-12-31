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
          "Região com a descrição “carousel” e nome padrão “Carrossel” (troque por um nome do conteúdo, como “Destaques”). Cada slide é um grupo chamado “1 de N”. Os indicadores são só visuais e ficam ocultos.",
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
          "Ocupa a largura do contêiner: em 320px tem 288px com as setas, sem rolagem horizontal da página.",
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
        id: "2.1.1",
        name: "Teclado",
        url: understanding("keyboard"),
        level: "A",
        application:
          "As setas “Slide anterior” e “Próximo slide” são botões na ordem de Tab, e as setas do teclado trocam o slide quando o foco está no carrossel.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.2.2",
        name: "Pausar, parar, ocultar",
        url: understanding("pause-stop-hide"),
        level: "A",
        application:
          "O componente não troca de slide sozinho. Se o produto criar avanço automático, precisa de um botão para pausar. Com movimento reduzido, a troca é instantânea.",
        responsibility: "Compartilhada",
        validation: "Revisão de código; movimento reduzido emulado",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "Ao usar uma seta, o foco continua nela. Os indicadores não entram no Tab.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "Deslizar troca o slide, mas as setas fazem o mesmo com um clique.",
        responsibility: "Componente",
        validation: "Revisão de código",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "As setas seguem o tamanho do Button. Os indicadores não são interativos, então o critério não se aplica a eles.",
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
        // O documento diz que as setas ficam desabilitadas nas pontas; isso só
        // acontece sem o `loop`, que é ligado por padrão.
        application: (
          <>
            As setas são botões chamados “Slide anterior” e “Próximo slide”,
            configuráveis. Por padrão, o carrossel é contínuo e as setas nunca
            ficam desabilitadas; com <Code>{"opts={{ loop: false }}"}</Code>,
            elas ficam desabilitadas no primeiro e no último slide.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application:
          "A posição, como “Slide 2 de 8”, é anunciada por um texto oculto ao trocar de slide.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function CarouselAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
