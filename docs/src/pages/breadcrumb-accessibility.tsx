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
            <Code>nav</Code> chamado “Trilha de navegação”, com uma lista
            ordenada de links. A página atual tem{" "}
            <Code>aria-current="page"</Code> e os separadores ficam ocultos.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application: "Links e página atual atingem 4,5:1 em Light e Dark.",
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
        id: "2.4.4",
        name: "Finalidade do link (em contexto)",
        url: understanding("link-purpose-in-context"),
        level: "A",
        application:
          "Cada link usa o nome da página de destino, e a trilha inteira dá o contexto. Use os mesmos nomes dos títulos das páginas.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application:
          "Contorno de 3px, afastado 2px, na cor de destaque, em cada link.",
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
          "Cada nível da trilha é um link solto, fora de texto corrido, com 24px de altura e separadores entre eles que garantem o espaçamento.",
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
        // O documento diz que a página atual não é link; no componente, ela tem
        // `role="link"` com `aria-disabled`.
        application: (
          <>
            A trilha é uma navegação chamada “Trilha de navegação”. A página
            atual não abre nada: é exposta como um link desabilitado (
            <Code>aria-disabled</Code>), fora da ordem de Tab, com{" "}
            <Code>aria-current="page"</Code>. Os separadores são decorativos e
            ficam ocultos.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function BreadcrumbAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
