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
        application:
          "O ChipGroup é um grupo nomeado pelo label. O rótulo cortado com reticências continua inteiro no nome acessível e aparece completo no hover.",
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
            O chip selecionado é exposto por <Code>aria-pressed</Code>. No alto
            contraste, todos ganham borda e o selecionado fica em Highlight.
          </>
        ),
        responsibility: "Componente",
        validation: "Alto contraste emulado; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O rótulo atinge 4,5:1 nos estados padrão, hover e selecionado, em Light e Dark. Disabled é isento.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application: (
          <>
            Por padrão, o grupo fica numa linha que rola na horizontal dentro do
            próprio contêiner, sem rolar a página; com{" "}
            <Code>overflow="wrap"</Code>, quebra em linhas.
          </>
        ),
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
        application:
          "Cada chip é um botão na ordem de Tab; Espaço ou Enter selecionam. O chip com menu abre a lista pelo teclado.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "Os chips seguem a ordem visual. No chip com menu, Esc fecha o menu e o foco volta ao chip. Na rolagem horizontal, o chip focado entra na área visível.",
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
          "O chip inteiro é um alvo só, com pelo menos 32px de altura. No chip com menu, o chevron faz parte do mesmo alvo.",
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
          "Cada grupo tem um tipo de seleção só: única (com “Todos”) ou múltipla (com “Limpar”). Selecionar um chip muda só o filtro, sem levar a outra página.",
        responsibility: "Compartilhada",
        validation: "Revisão de código; teclado via Playwright",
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
            Chip de filtro usa <Code>aria-pressed</Code>; chip com menu usa{" "}
            <Code>aria-expanded</Code>. O botão “Limpar”, configurável, fica
            desabilitado enquanto nada está selecionado.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
    ],
  },
]

export function ChipAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
