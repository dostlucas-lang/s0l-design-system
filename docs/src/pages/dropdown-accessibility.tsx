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
            Sem cabeçalho e rodapé, o popup é um <Code>menu</Code>. Com busca ou
            rodapé, o popup é um <Code>dialog</Code> e só a lista de itens é{" "}
            <Code>menu</Code>, nomeada pelo gatilho. Os atalhos (Kbd) aparecem
            como texto do item.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe (aria-required-children)",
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
        // O documento não diz que "Voltar" só existe no celular.
        application:
          "As setas percorrem os itens, Home e End vão ao primeiro e ao último, e Enter escolhe. Busca e ações do rodapé são alcançadas por Tab. Submenus abrem com a seta para a direita e voltam com a seta para a esquerda ou, no celular, com “Voltar”.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application: "Esc fecha o menu e devolve o foco ao gatilho.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "Cada item tem pelo menos 40px de altura e ocupa a largura do menu.",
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
        application:
          "O menu é nomeado pelo gatilho; itens marcáveis expõem o estado marcado. No celular, o Bottom Sheet usa o nome do gatilho.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function DropdownAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
