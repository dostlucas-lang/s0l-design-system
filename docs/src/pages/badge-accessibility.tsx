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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        application: (
          <>
            O Badge Dot e o número do Badge Object não falam sozinhos. Com a
            prop <Code>label</Code>, o BadgeObject vira descrição do elemento
            que marca, como “1 notificação nova” num botão “Notificações”, e o
            Badge visual fica oculto.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application: (
          <>
            O texto do <Code>label</Code> fica ligado ao elemento por{" "}
            <Code>aria-describedby</Code>, então é lido junto com ele, e não
            solto na página.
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
        application: (
          <>
            A cor indica o tipo, mas o significado precisa estar no{" "}
            <Code>label</Code> ou no texto ao lado. No alto contraste, a pílula
            ganha contorno e o ponto fica em CanvasText.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Alto contraste emulado; revisão de conteúdo",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O número do Badge Object atinge 4,5:1 sobre o fundo de cada cor, em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "O ponto e os ícones de status ficam acima de 3:1 contra o fundo; o menor valor é o Warning, com 3,10:1.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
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
          "O Badge não é controle e não recebe foco. Quando marca um botão ou link, a informação entra como descrição desse elemento, sem criar outro item na leitura.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function BadgeAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
