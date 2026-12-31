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
            Com a prop <Code>name</Code>, o Avatar é uma imagem com o nome da
            pessoa, e a foto e as iniciais ficam ocultas. Sem <Code>name</Code>,
            é decorativo: use assim quando o nome já aparece ao lado.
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
            Ao lado do nome da pessoa, em um card ou item de lista, o Avatar não
            cria estrutura própria: o nome em texto é que identifica a pessoa, e
            o Avatar fica sem <Code>name</Code>.
          </>
        ),
        responsibility: "Produto",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "As iniciais atingem 4,5:1 sobre o fundo do Avatar em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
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
            Com <Code>name</Code>, função <Code>img</Code> e o nome da pessoa.
            Dentro de um botão ou link, o nome do controle deve vir do texto
            dele, e o Avatar fica sem <Code>name</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function AvatarAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
