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
        application:
          "Título, busca, corpo e rodapé ficam dentro do diálogo, na ordem em que aparecem. Nas listas de seleção, cada opção expõe se está marcada. A alça é só visual e fica oculta.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.2",
        name: "Sequência com significado",
        url: understanding("meaningful-sequence"),
        level: "A",
        application:
          "A leitura segue título, conteúdo e ações do rodapé. O conteúdo colocado no corpo precisa manter a própria ordem lógica.",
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
          "Ocupa a largura da tela e cabe em 320px; o corpo rola na vertical quando o conteúdo passa da altura.",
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
          "Esc fecha. Quando o corpo transborda e não tem controles, ele entra no Tab para que a rolagem funcione pelas setas.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; axe (scrollable-region-focusable)",
        status: "pass",
      },
      {
        id: "2.1.2",
        name: "Sem bloqueio do teclado",
        url: understanding("no-keyboard-trap"),
        level: "A",
        application:
          "O foco fica preso no sheet enquanto ele está aberto, como esperado num diálogo, e Esc sempre fecha.",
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
          "Ao abrir, o foco entra no sheet; ao fechar, volta ao elemento que o abriu. O conteúdo de trás fica inerte.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.1",
        name: "Gestos de ponteiro",
        url: understanding("pointer-gestures"),
        level: "A",
        application:
          "Arrastar para baixo fecha, mas tocar no fundo ou no botão Fechar faz o mesmo com um toque.",
        responsibility: "Componente",
        validation: "Revisão de código; toque em dispositivo",
        status: "review",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "O arraste da alça tem alternativa sem arrastar: o botão Fechar e o toque no fundo.",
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
          "O botão Fechar tem 40px, e os itens de lista têm pelo menos 40px de altura.",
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
            Função <Code>dialog</Code> com o nome do título (ou de{" "}
            <Code>aria-label</Code>). Sem nome, um aviso aparece no console em
            desenvolvimento. O botão de fechar se chama “Fechar”, configurável
            por <Code>closeLabel</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; axe (aria-dialog-name)",
        status: "pass",
      },
    ],
  },
]

export function BottomSheetAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
