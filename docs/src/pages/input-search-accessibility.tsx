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
        // O documento cita um label, que o Input Search não tem.
        application: (
          <>
            O campo é do tipo busca, e o nome vem do <Code>aria-label</Code>,
            que por padrão repete o placeholder (“Buscar”). Quando o placeholder
            não disser o que se busca, passe um <Code>aria-label</Code> mais
            específico, como “Buscar pedidos”.
          </>
        ),
        responsibility: "Compartilhada",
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
          "O campo e o botão Limpar estão na ordem de Tab. O Kbd mostra só o atalho: quem trata as teclas e leva o foco ao campo é a página.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.1.4",
        name: "Atalhos de teclado por caractere",
        url: understanding("character-key-shortcuts"),
        level: "A",
        application:
          "Se o atalho da busca for uma tecla só, como “/”, o produto precisa permitir desligar ou trocar o atalho, ou só ativá-lo com o foco na página certa. Atalhos com Ctrl ou Command não têm essa exigência.",
        responsibility: "Produto",
        validation: "Revisão de código",
        status: "review",
      },
      {
        id: "2.4.3",
        name: "Ordem do foco",
        url: understanding("focus-order"),
        level: "A",
        application:
          "Ao limpar pelo botão Limpar, o foco volta para o campo, pronto para uma nova busca.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
        status: "pass",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application: "Anel de 3px no contêiner do campo, também em Read Only.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application: "O botão Limpar tem 32px.",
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
        id: "3.3.2",
        name: "Rótulos ou instruções",
        url: understanding("labels-or-instructions"),
        level: "A",
        application:
          "Sem label visível, o campo usa o placeholder como nome (padrão “Buscar”). Troque por um texto que diga o que se busca, como “Buscar pedidos”.",
        responsibility: "Compartilhada",
        validation: "axe (label); árvore de acessibilidade",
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
        // O documento cita um label, que o Input Search não tem.
        application: (
          <>
            Campo do tipo <Code>search</Code>, com o nome do{" "}
            <Code>aria-label</Code> ou do placeholder. O botão Limpar tem nome.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function InputSearchAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
