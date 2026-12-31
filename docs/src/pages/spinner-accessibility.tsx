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
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        // O documento fala em "arco"; o Spinner é feito de barras.
        application:
          "As barras do Spinner ficam acima de 3:1 contra o fundo em Light e Dark, para que o carregamento seja percebido.",
        responsibility: "Componente",
        validation: "Cálculo de contraste dos tokens",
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
        id: "2.2.2",
        name: "Pausar, parar, ocultar",
        url: understanding("pause-stop-hide"),
        level: "A",
        // O documento diz que as barras "param de girar"; elas não giram, mudam
        // de opacidade.
        application:
          "A animação indica carregamento e para quando a tarefa termina. Com movimento reduzido, as barras ficam paradas.",
        responsibility: "Componente",
        validation: "Movimento reduzido emulado",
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
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application: (
          <>
            Tem <Code>role="status"</Code> com o nome “Carregando”,
            configurável. Dentro de um botão em Loading, o nome do botão já
            inclui esse texto.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function SpinnerAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
