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
            O nome é só o label, e a descrição vira{" "}
            <Code>aria-describedby</Code>. No CheckboxGroup, o help text ou a
            mensagem de erro descreve o grupo. No grupo aninhado, os filhos
            ficam num grupo nomeado pelo Checkbox pai.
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
          "O erro não depende só do vermelho: tem anel de 3px e mensagem em texto. Marcado e misto têm ícone. No alto contraste, o Disabled fica em GrayText na caixa, no ícone e no texto.",
        responsibility: "Componente",
        validation: "Revisão de código; alto contraste emulado",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Label, descrição e mensagem de erro atingem 4,5:1. O estado Disabled é isento pela WCAG.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "O contorno da caixa desmarcada, o check, o traço do estado misto, o anel de erro e o anel de foco ficam acima de 3:1 contra o fundo. Disabled é isento.",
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
        id: "2.1.1",
        name: "Teclado",
        url: understanding("keyboard"),
        level: "A",
        application: (
          <>
            Tab foca e Espaço marca ou desmarca. Read Only continua no Tab, com
            anel e <Code>aria-readonly</Code>, mas Espaço não muda o valor.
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
        application:
          "Anel de 3px, afastado 2px da caixa. Em erro, o anel de foco substitui o de erro enquanto a caixa está focada.",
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
            Com label visível, o nome é o próprio label. Sem label, como em
            linhas de tabela, o produto passa <Code>aria-label</Code> com um
            nome claro, como “Selecionar pedido 123”.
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
          "Com label, o clique vale na caixa, no texto e em 8px acima e abaixo da opção, formando uma área de 40px de altura.",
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
        id: "3.3.1",
        name: "Identificação do erro",
        url: understanding("error-identification"),
        level: "A",
        application: (
          <>
            Com <Code>error</Code>, o Checkbox ou o grupo recebe{" "}
            <Code>aria-invalid</Code>, e a mensagem fica ligada a ele como
            descrição. O texto precisa dizer o que corrigir.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "3.3.2",
        name: "Rótulos ou instruções",
        url: understanding("labels-or-instructions"),
        level: "A",
        application: (
          <>
            Todo Checkbox precisa de label ou <Code>aria-label</Code>; sem nome,
            um aviso aparece no console em desenvolvimento. O help text do grupo
            traz as instruções.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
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
            Função <Code>checkbox</Code> com estado marcado, desmarcado ou
            misto. O pai de um grupo aninhado fica misto quando só parte dos
            filhos está marcada.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; teclado; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function CheckboxAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
