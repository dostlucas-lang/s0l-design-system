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
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "O link é sempre sublinhado, então dentro de um texto não depende só da cor. No hover, a linha engrossa.",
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
          "Usa os tokens de texto Standard (7,20:1 e 7,64:1 no Light), acima de 4,5:1 em todas as cores.",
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
          "O texto do link precisa dizer para onde ele leva, como “Ver política de privacidade”, e não “Clique aqui”. Se abrir em nova aba, avise no texto.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Contorno de 3px, afastado 2px, na cor de destaque.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.3",
        name: "Rótulo no nome",
        url: understanding("label-in-name"),
        level: "A",
        application: (
          <>
            O nome do link é o próprio texto. Se um <Code>aria-label</Code> for
            usado para dar mais contexto, ele deve começar pelo texto visível.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "Links dentro de um parágrafo são exceção do critério. Links soltos, fora de um texto corrido, precisam de 24px de alvo ou espaço equivalente em volta.",
        responsibility: "Produto",
        validation: "axe (target-size)",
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
            Renderiza um <Code>{"<a>"}</Code> com <Code>href</Code>, ou o link
            do roteador do produto. O link desabilitado usa{" "}
            <Code>aria-disabled</Code>. Para uma ação na mesma página, use
            Button.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function LinkAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
