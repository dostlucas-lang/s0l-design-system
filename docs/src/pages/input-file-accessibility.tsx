import { AccessibilityDoc, type Principle } from "../layout/accessibility"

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
          "Um campo de arquivo nativo, oculto visualmente, fica ligado ao label. A mensagem de erro é a descrição do campo.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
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
          "A área “Arraste e solte ou busque pelo arquivo” abre o seletor de arquivos pelo teclado. Baixar e Remover de cada arquivo estão na ordem de Tab.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.6",
        name: "Cabeçalhos e rótulos",
        url: understanding("headings-and-labels"),
        level: "AA",
        application:
          "Os botões levam o nome do arquivo, como “Baixar relatorio.pdf” e “Remover relatorio.pdf”, para que fique claro sobre qual arquivo eles agem.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "Arrastar o arquivo para a área é opcional: clicar nela abre o seletor de arquivos.",
        responsibility: "Componente",
        validation: "Revisão de código",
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
        id: "3.3.1",
        name: "Identificação do erro",
        url: understanding("error-identification"),
        level: "A",
        application:
          "O erro de um arquivo aparece em texto na linha dele, como “Arquivo maior que 10 MB”, e não só na cor. Arquivos soltos que não passam no tipo aceito são devolvidos ao produto, que precisa avisar quais foram recusados e por quê.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; revisão de conteúdo",
        status: "pass",
      },
      {
        id: "3.3.2",
        name: "Rótulos ou instruções",
        url: understanding("labels-or-instructions"),
        level: "A",
        application:
          "Tipos aceitos e tamanho máximo ficam no help text, visíveis antes do envio.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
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
        application:
          "Progresso, conclusão e falha do envio aparecem em texto na linha do arquivo, mas ainda não foram testados com leitor de tela.",
        responsibility: "Compartilhada",
        validation: "Leitor de tela",
        status: "review",
      },
    ],
  },
]

export function InputFileAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
