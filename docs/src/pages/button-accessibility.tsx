import { AccessibilityDoc, Code, type Principle } from "../layout/accessibility"

// Texto do documento "Button: acessibilidade" (8 dez. 2026, Lucas dos Santos).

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
        application: (
          <>
            Os ícones ficam ocultos para tecnologias assistivas por padrão,
            porque o rótulo já descreve a ação. No botão só com ícone (
            <Code>iconOnly</Code>), o produto precisa passar{" "}
            <Code>aria-label</Code> com o nome da ação, como “Adicionar”.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; axe (button-name)",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application: (
          <>
            Renderiza um <Code>{"<button>"}</Code> nativo. Os estados Disabled e
            Loading são expostos por atributos (<Code>disabled</Code>,{" "}
            <Code>aria-disabled</Code>, <Code>aria-busy</Code>), não só pela
            aparência.
          </>
        ),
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
          "O Danger não pode depender só do vermelho: o rótulo deve dizer que a ação é destrutiva, como “Excluir projeto”. No alto contraste, todos os níveis ganham borda e o Disabled fica em GrayText.",
        responsibility: "Compartilhada",
        validation: "Revisão de código; alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Rótulos de todos os níveis, inclusive Inverse e Danger, atingem 4,5:1. O estado Disabled é isento pela WCAG.",
        responsibility: "Componente",
        validation: "axe (color-contrast) em todas as stories, Light e Dark",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "O rótulo não quebra linha. Em telas estreitas, use rótulos curtos ou o botão em largura total, para que ele não ultrapasse a tela.",
        responsibility: "Produto",
        validation: "Viewport de 320px (Playwright)",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "A borda do Secondary (8,76:1 no Light e 20,33:1 no Dark), o preenchimento do Primary e o contorno de foco (5,36:1 e 4,95:1) ficam acima de 3:1 contra o fundo.",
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
        id: "2.1.1",
        name: "Teclado",
        url: understanding("keyboard"),
        level: "A",
        application:
          "Recebe foco com Tab e é ativado com Enter ou Espaço. Em Loading continua focável, mas ignora cliques e teclas até terminar.",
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
          "Contorno de 3px, afastado 2px do botão, na cor de destaque (ou em vermelho no Danger). Aparece só na navegação por teclado.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; captura de tela",
        status: "pass",
      },
      {
        id: "2.5.2",
        name: "Cancelamento de ponteiro",
        url: understanding("pointer-cancellation"),
        level: "A",
        application:
          "A ação dispara ao soltar o clique, como no botão nativo: arrastar o ponteiro para fora antes de soltar cancela.",
        responsibility: "Componente",
        validation: "Revisão de código",
        status: "pass",
      },
      {
        id: "2.5.3",
        name: "Rótulo no nome",
        url: understanding("label-in-name"),
        level: "A",
        application: (
          <>
            Por padrão o nome acessível é o próprio rótulo visível. Se o produto
            adicionar <Code>aria-label</Code> a um botão com texto, o nome
            precisa conter o texto visível, de preferência no início.
          </>
        ),
        responsibility: "Produto",
        validation: "axe (label-content-name-mismatch)",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "Altura de 32px (sm), 40px (md) e 48px (lg). O botão só com ícone é quadrado nos mesmos tamanhos, acima do mínimo de 24px.",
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
            Função <Code>button</Code>, com o nome vindo do rótulo ou do{" "}
            <Code>aria-label</Code>. Disabled sai da ordem de foco (ou usa{" "}
            <Code>aria-disabled</Code> com <Code>focusableWhenDisabled</Code>).
            Loading usa <Code>aria-busy</Code> e <Code>aria-disabled</Code> e
            mantém o foco no botão.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
      {
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application: (
          <>
            Em Loading, o spinner tem <Code>role="status"</Code> e o nome
            “Carregando”. O resultado da ação (sucesso ou erro) deve ser
            anunciado pelo produto, por exemplo com um Toast.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Leitor de tela",
        status: "review",
      },
    ],
  },
]

export function ButtonAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
