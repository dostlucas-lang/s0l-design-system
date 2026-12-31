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
          "A lista de abas é um grupo de abas, e cada painel é ligado à sua aba, que lhe dá nome. O Badge de uma aba entra no nome dela.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        // O documento só descreve o indicador do Primary.
        application:
          "A aba ativa não depende só da cor do texto: tem um indicador abaixo do rótulo no nível Primary e um fundo preenchido no Secondary. No alto contraste, fica marcada em cores do sistema.",
        responsibility: "Componente",
        validation: "Alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "Quando as abas não cabem, a lista rola na horizontal dentro do próprio contêiner, sem rolar a página, e o anel de foco aparece inteiro.",
        responsibility: "Componente",
        validation: "Viewport de 320px (Playwright)",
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
        // O documento diz que as setas trocam de aba; no componente, elas só
        // movem o foco (conferido no Storybook).
        application:
          "A lista é uma parada de Tab; as setas movem o foco entre as abas, Home e End vão à primeira e à última, e Enter ou Espaço ativa a aba focada. O próximo Tab vai ao painel.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Anel de 3px, afastado 2px, na aba e no painel focados.",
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
          "Cada aba ocupa toda a altura da barra, bem acima de 24px, e tem largura mínima mesmo com rótulos curtos.",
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
        application: (
          <>
            <Code>tablist</Code>, <Code>tab</Code> e <Code>tabpanel</Code>, com
            a aba ativa marcada por <Code>aria-selected</Code> e o painel ligado
            à aba.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function TabsAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
