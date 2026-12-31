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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        // O estado indisponível (Disabled) não está no documento.
        application: (
          <>
            O ícone de cada etapa tem o status em texto oculto: “, concluída”,
            “, pendente” ou “, indisponível”, configurável por{" "}
            <Code>statusLabels</Code>.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        // O documento diz que todos são listas ordenadas; o Vertical com
        // `accordion` e o Simple não são.
        application: (
          <>
            O Horizontal e o Vertical são listas ordenadas; com{" "}
            <Code>accordion</Code>, cada etapa do Vertical é um título com um
            botão. A etapa atual tem <Code>aria-current="step"</Code>. O Simple
            mostra a posição em texto, como “Etapa 3 de 4”. Os conectores entre
            etapas ficam ocultos.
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
        // O estado indisponível (Disabled) não está no documento.
        application:
          "A etapa concluída mostra um check, e a pendente, o número. O estado também entra no nome da etapa (“, concluída”, “, pendente” ou “, indisponível”).",
        responsibility: "Componente",
        validation: "Captura de tela; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "O horizontal não se adapta: em 320px pode passar da largura da tela. Por decisão de Design, o componente não muda; em telas estreitas, use o tipo Simple ou o Vertical.",
        responsibility: "Produto",
        validation: "Viewport de 320px (Playwright)",
        status: "accepted",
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
        // O documento fala de todo Vertical; só com `accordion` as etapas são
        // botões.
        application: (
          <>
            No Vertical com <Code>accordion</Code>, cada etapa é um gatilho de
            Accordion na ordem de Tab, que abre e fecha com Enter ou Espaço. Uma
            etapa indisponível não abre.
          </>
        ),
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
        // O documento fala de todo Vertical; só com `accordion` as etapas abrem.
        application: (
          <>
            No Vertical com <Code>accordion</Code>, abrir uma etapa não fecha as
            outras. Nada muda além do painel daquela etapa.
          </>
        ),
        responsibility: "Componente",
        validation: "Teclado via Playwright",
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
        // O documento fala de todo Vertical; sem `accordion`, as etapas são
        // texto.
        application: (
          <>
            No Vertical com <Code>accordion</Code>, cada etapa é um botão que
            expõe se está aberta ou fechada. Nos outros tipos, as etapas são
            texto e não recebem foco.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function StepperAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
