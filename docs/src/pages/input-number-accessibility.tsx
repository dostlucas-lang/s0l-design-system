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
            O campo tem o nome do label; help text e erro ficam ligados por{" "}
            <Code>aria-describedby</Code>, e <Code>required</Code> marca o campo
            como obrigatório.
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
          "O erro não depende só da borda vermelha: a mensagem aparece em texto abaixo do campo.",
        responsibility: "Componente",
        validation: "Captura de tela; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Label, valor, help text e erro atingem 4,5:1, inclusive em Read Only. Disabled é isento.",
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
        application:
          "O valor pode ser digitado, e as setas para cima e para baixo mudam o valor respeitando mínimo, máximo e passo. Read Only continua no Tab.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Anel de 3px no contêiner do campo, também em Read Only.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "Os botões Diminuir e Aumentar têm 32px cada, com 4px entre eles.",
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
        id: "3.3.1",
        name: "Identificação do erro",
        url: understanding("error-identification"),
        level: "A",
        application: (
          <>
            Em erro, o campo recebe <Code>aria-invalid</Code> e a mensagem em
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
          "Quando houver mínimo, máximo ou unidade, como “De 1 a 10 unidades”, informe no help text, e não só no placeholder.",
        responsibility: "Produto",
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
          "Os botões se chamam “Diminuir” e “Aumentar”, configuráveis, e ficam desabilitados no mínimo e no máximo.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function InputNumberAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
