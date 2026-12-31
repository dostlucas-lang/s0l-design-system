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
            É um <Code>nav</Code> chamado “Navegação principal”, configurável. O
            destino atual tem <Code>aria-current="page"</Code>.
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
          "O item ativo não depende só da cor: ganha um fundo em pílula atrás do ícone e do rótulo e, no alto contraste, uma borda em Highlight.",
        responsibility: "Componente",
        validation: "Alto contraste emulado; captura de tela",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "Os itens têm 88px e diminuem até 64px: em 320px, a barra ocupa 288px sem rolagem horizontal. Use no máximo cinco destinos com rótulos curtos.",
        responsibility: "Compartilhada",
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
        application:
          "Cada destino é um link ou botão na ordem de Tab, ativado com Enter.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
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
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "Cada destino tem 64px de altura e de 64 a 88px de largura, ícone e rótulo no mesmo alvo.",
        responsibility: "Componente",
        validation: "axe (target-size); medição",
        status: "pass",
      },
    ],
  },
]

export function BottomBarAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
