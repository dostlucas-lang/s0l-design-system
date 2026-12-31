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
        // O caso sem label não está no documento.
        application: (
          <>
            O label da barra é o nome do indicador de progresso, e o valor à
            direita, quando visível, é o mesmo exposto ao leitor de tela. Sem
            label, passe <Code>aria-label</Code> ou <Code>aria-labelledby</Code>
            .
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
          "O progresso aparece pelo comprimento da barra e, quando o label da direita mostra a porcentagem, também em texto. No alto contraste, a trilha fica contornada e a barra em Highlight.",
        responsibility: "Componente",
        validation: "Alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application: "A barra fica acima de 3:1 contra a trilha e o fundo.",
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
        // O caso sem label não está no documento.
        application: (
          <>
            Função <Code>progressbar</Code>, nomeada pelo label ou, sem ele, por{" "}
            <Code>aria-label</Code>, com o valor anunciado em porcentagem, como
            “50%”.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application:
          "O valor não é anunciado a cada mudança. Quando a tarefa termina ou falha, o produto deve anunciar o resultado, por exemplo com um Toast.",
        responsibility: "Produto",
        validation: "Leitor de tela",
        status: "review",
      },
    ],
  },
]

export function ProgressBarAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
