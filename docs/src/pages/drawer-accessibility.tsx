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
        // O documento não diz que a descrição é opcional nem qual peça a cria.
        application: (
          <>
            O título dá nome ao painel e a descrição (
            <Code>DrawerDescription</Code>), quando houver, fica ligada a ele,
            então o leitor de tela anuncia os dois ao abrir.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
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
          "Esc fecha. Quando o corpo transborda e não tem controles, ele entra no Tab para que a rolagem funcione pelas setas.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.1.2",
        name: "Sem bloqueio do teclado",
        url: understanding("no-keyboard-trap"),
        level: "A",
        application:
          "O foco fica preso no Drawer enquanto ele está aberto, como esperado num diálogo, e Esc sempre fecha.",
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
          "Ao abrir, o foco entra no Drawer; ao fechar, volta ao elemento que o abriu. O conteúdo de trás fica inerte.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O botão Fechar tem 40px, e as ações do rodapé seguem os tamanhos do Button.",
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
            Função <Code>dialog</Code> com o nome do título. O botão de fechar
            se chama “Fechar”, configurável por <Code>closeLabel</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function DrawerAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
