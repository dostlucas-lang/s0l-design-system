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
            O nome é só o label, e a descrição vira{" "}
            <Code>aria-describedby</Code>. Sem label visível, passe{" "}
            <Code>aria-label</Code>.
          </>
        ),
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
          "Ligado e desligado se distinguem pela posição da alça, não só pela cor. No alto contraste, o estado ligado fica marcado em cores do sistema.",
        responsibility: "Componente",
        validation: "Alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "O trilho, o botão deslizante e o anel de foco ficam acima de 3:1 contra o fundo, ligado e desligado. Disabled é isento.",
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
          "Tab foca, e Espaço ou Enter alternam. Read Only continua no Tab, com anel, mas não muda o valor.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Anel de 3px, afastado 2px do controle.",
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
          "O nome é o label visível, que diz o que o Toggle controla, como “Notificações por e-mail”, e não o estado (“Ligado”).",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application: "O Toggle e o seu label formam um alvo só, acima de 24px.",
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
        id: "3.2.2",
        name: "Em entrada",
        url: understanding("on-input"),
        level: "A",
        application:
          "O Toggle aplica a mudança na hora. Ele não pode levar a outra página nem abrir algo inesperado; para escolhas que só valem ao salvar um formulário, use Checkbox.",
        responsibility: "Produto",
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
            Função <Code>switch</Code>, com estado ligado ou desligado.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function ToggleSwitchAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
