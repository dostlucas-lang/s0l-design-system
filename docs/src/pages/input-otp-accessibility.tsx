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
          "As caixas são um único campo com o nome do label, e a mensagem de erro fica ligada a ele. O separador entre grupos de dígitos tem função de separador, com o ícone oculto.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.5",
        name: "Identificar o propósito da entrada",
        url: understanding("identify-input-purpose"),
        level: "AA",
        // O documento pede que o produto passe o `autoComplete`; o componente já
        // vem com ele.
        application: (
          <>
            Usa <Code>autoComplete="one-time-code"</Code> por padrão, para que o
            celular sugira o código recebido por SMS. Falta testar em
            dispositivo real.
          </>
        ),
        responsibility: "Componente",
        validation: "Revisão de código; teste em dispositivo",
        status: "review",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "O erro marca o conjunto inteiro de caixas e vem com mensagem em texto, não só com a borda vermelha.",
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
          "Os dígitos, o label e as mensagens atingem 4,5:1. O axe deixa os dígitos como incompletos por estarem sobre a caixa, e o contraste foi conferido pelos tokens.",
        responsibility: "Componente",
        validation: "axe; cálculo de contraste dos tokens",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "As caixas têm de 40 a 56px, e o espaço entre elas de 8 a 16px: seis dígitos cabem em 320px sem rolagem horizontal.",
        responsibility: "Componente",
        validation: "Viewport de 320px, 375px e desktop",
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
          "O foco avança sozinho a cada dígito, Backspace volta e colar preenche todas as caixas. Read Only continua no Tab.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "A caixa ativa mostra um anel de 3px.",
        responsibility: "Componente",
        validation: "Captura de tela",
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
            texto, como “Código incorreto. Tente de novo.”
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
          "O label diz onde está o código, como “Código enviado por SMS”. Valide só depois que todos os dígitos forem preenchidos.",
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
          "As caixas formam um único campo de texto, com nome do label, valor e estado inválido. O leitor de tela não anuncia seis campos separados.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function InputOTPAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
