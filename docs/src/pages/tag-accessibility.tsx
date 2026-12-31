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
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application: (
          <>
            A cor reforça o tipo (sucesso, atenção, erro), mas o texto da Tag
            precisa dizer o status, como “Pago” ou “Atrasado”. A Tag só com
            ícone precisa de <Code>aria-label</Code>.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Revisão de conteúdo",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O texto atinge 4,5:1 em todas as cores e estilos; a Strong de atenção tem 5,03:1.",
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
        application:
          "A Tag sem remoção não recebe foco. Na removível, o X é alcançado por Tab e ativado com Enter ou Espaço.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.6",
        name: "Cabeçalhos e rótulos",
        url: understanding("headings-and-labels"),
        level: "AA",
        application: (
          <>
            O X da Tag removível diz o que remove, como “Remover Design”. O
            verbo é configurável por <Code>dismissLabel</Code>.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application:
          "O X recebe um contorno de 2px, afastado 1px, na cor de destaque.",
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
          "O X tem 16px. Ele passa pela exceção de espaçamento: um círculo de 24px centrado nele não toca outro alvo. Em grupos de Tags removíveis, mantenha o espaçamento padrão entre elas.",
        responsibility: "Compartilhada",
        validation: "axe (target-size); medição",
        status: "review",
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
        // O documento pede que o produto complete o nome; o componente já faz
        // isso, como diz o 2.4.6.
        application:
          "A Tag é texto, não controle. O X é um botão que já leva o texto da Tag no nome, como “Remover São Paulo”.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function TagAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
