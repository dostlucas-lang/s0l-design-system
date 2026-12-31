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
            <Code>aria-describedby</Code>. As regras da senha, quando houver,
            devem estar no help text.
          </>
        ),
        responsibility: "Compartilhada",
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
            Usa <Code>autoComplete="current-password"</Code> por padrão, para o
            gerenciador de senhas preencher. Em cadastro e troca de senha, passe{" "}
            <Code>new-password</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Revisão de código",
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
          "O campo e o botão de mostrar a senha estão na ordem de Tab. Read Only continua no Tab.",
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
          "Anel de 3px no contêiner do campo e no botão de mostrar a senha.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application: "O botão Mostrar senha tem 32px.",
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
            texto, ligada como descrição, como “A senha precisa ter 8 caracteres
            ou mais”.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "3.3.8",
        name: "Autenticação acessível (mínima)",
        url: understanding("accessible-authentication-minimum"),
        level: "AA",
        application:
          "O campo aceita colar e o preenchimento automático, então ninguém precisa memorizar ou digitar a senha. Não bloqueie o colar no produto.",
        responsibility: "Compartilhada",
        validation: "Revisão de código",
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
            O campo tem o nome do label. O botão alterna entre “Mostrar senha” e
            “Ocultar senha” e expõe o estado com <Code>aria-pressed</Code>.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
    ],
  },
]

export function InputPasswordAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
