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
            O gatilho tem o nome do label, e a lista de opções (
            <Code>listbox</Code>) também. Help text e erro ficam ligados por{" "}
            <Code>aria-describedby</Code>.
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
        // A seleção múltipla não está no documento.
        application: (
          <>
            O erro vem com mensagem em texto, e a opção selecionada na lista tem
            um check além do fundo; com <Code>multiple</Code>, cada opção tem um
            Checkbox.
          </>
        ),
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Label, valor, placeholder, opções e mensagens atingem 4,5:1 em Light e Dark. Disabled é isento.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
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
        // O Read Only não está no documento; segue os outros campos.
        application:
          "Enter, Espaço ou as setas abrem a lista; as setas percorrem as opções, digitar pula para a opção e Enter escolhe. Read Only continua no Tab e abre a lista só para consulta.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application: "Esc fecha a lista e devolve o foco ao gatilho.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O campo inteiro abre a lista, e cada opção tem pelo menos 40px de altura.",
        responsibility: "Componente",
        validation: "axe (target-size); medição",
        status: "pass",
      },
    ],
  },
  {
    number: 3,
    name: "Compreensível",
    url: "https://www.w3.org/TR/WCAG22/#understandable",
    criteria: [
      {
        id: "3.2.1",
        name: "Em foco",
        url: understanding("on-focus"),
        level: "A",
        application:
          "Receber foco não abre a lista. Ela só abre com clique, Enter, Espaço ou seta para baixo.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "3.3.1",
        name: "Identificação do erro",
        url: understanding("error-identification"),
        level: "A",
        application: (
          <>
            Em erro, o gatilho recebe <Code>aria-invalid</Code> e a mensagem em
            texto, ligada como descrição.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "3.3.2",
        name: "Rótulos ou instruções",
        url: understanding("labels-or-instructions"),
        level: "A",
        application:
          "O label visível fica fora do campo e continua visível depois da escolha. O placeholder, como “Selecione”, não substitui o label.",
        responsibility: "Compartilhada",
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
        id: "4.1.2",
        name: "Nome, função, valor",
        url: understanding("name-role-value"),
        level: "A",
        application:
          "Gatilho com o valor escolhido e lista com a opção selecionada marcada. Com a lista aberta, o axe acusa os elementos de controle de foco do Base UI como ocultos e focáveis, provavelmente um falso positivo ainda não confirmado com leitor de tela.",
        responsibility: "Componente",
        validation: "axe (aria-hidden-focus); leitor de tela",
        status: "review",
      },
    ],
  },
]

export function InputSelectAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
