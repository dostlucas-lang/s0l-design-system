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
            O campo tem o nome do label; help text e mensagem de erro ficam
            ligados por <Code>aria-describedby</Code>. Com <Code>required</Code>
            , o campo é obrigatório e “(obrigatório)” aparece dentro do label.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.5",
        name: "Identificar o propósito da entrada",
        url: understanding("identify-input-purpose"),
        level: "AA",
        application: (
          <>
            Em campos sobre a pessoa, como nome, e-mail, telefone e endereço,
            passe o <Code>autoComplete</Code> correspondente (<Code>name</Code>,{" "}
            <Code>email</Code>, <Code>tel</Code>, <Code>street-address</Code>).
          </>
        ),
        responsibility: "Produto",
        validation: "Revisão de código",
        status: "review",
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
          "Label, texto digitado, placeholder, help text e erro atingem 4,5:1. O estado Disabled é isento pela WCAG.",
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
        // O documento diz `aria-readonly`; o componente usa o atributo nativo.
        application: (
          <>
            O campo e o botão Limpar estão na ordem de Tab. Read Only continua
            no Tab, com anel e o atributo nativo <Code>readonly</Code>; Disabled
            sai.
          </>
        ),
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
        id: "2.5.3",
        name: "Rótulo no nome",
        url: understanding("label-in-name"),
        level: "A",
        application:
          "O nome do campo é o texto do label visível, então quem usa comando de voz pode chamá-lo pelo que lê na tela.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O botão Limpar tem 32px; o campo tem 40px ou mais de altura.",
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
            Em erro, o campo recebe <Code>aria-invalid</Code>, borda de erro e a
            mensagem em texto, ligada como descrição. A mensagem precisa dizer o
            que corrigir.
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
          "Todo campo precisa de label visível; o placeholder não substitui o label. O formato esperado, quando houver, vai no help text.",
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
          "Campo de texto com nome do label, valor e os estados Read Only, Disabled, obrigatório e inválido expostos. O botão Limpar é um controle separado, com nome.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function InputTextAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
