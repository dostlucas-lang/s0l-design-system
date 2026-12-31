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
            É um <Code>nav</Code> chamado “Paginação”. Com mais de uma paginação
            na página, dê a cada uma um <Code>aria-label</Code> próprio, como
            “Resultados, paginação”. As reticências ficam ocultas.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; axe (landmark-unique)",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application: (
          <>
            A página atual tem <Code>aria-current="page"</Code> e, no alto
            contraste, fica marcada em cores do sistema.
          </>
        ),
        responsibility: "Componente",
        validation: "Alto contraste emulado; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        // O documento diz 400px; no componente, o limite depende do tamanho.
        application:
          "Com menos de 352px disponíveis no tamanho sm, ou 424px no md, vira o tipo Simple sozinha, com “Página 4 de 10” entre as setas, e o resumo quebra linha se faltar espaço.",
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
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "Ao escolher uma página, o foco continua no botão dela, mesmo quando a lista de páginas muda.",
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
          "Contorno de 3px, afastado 2px, na cor de destaque, nas páginas e nas setas.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application: "Números e setas têm 40px no tamanho md e 32px no sm.",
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
        // O documento diz que cada número é lido como página, com texto
        // configurável; o nome é só o número. O foco nas setas desabilitadas
        // também não está nele.
        application:
          "As setas se chamam “Página anterior” e “Próxima página”, com textos configuráveis, e cada página é um botão com o número como nome. Na primeira e na última página, a seta sem destino fica desabilitada, mas continua recebendo foco.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function PaginationAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
