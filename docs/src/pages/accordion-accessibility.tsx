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
            Cada item tem um gatilho <Code>{"<button>"}</Code> e um painel{" "}
            <Code>region</Code> nomeado só pelo título. O Checkbox e o drag
            handle ficam ao lado do gatilho, fora dele, para não aninhar
            controles.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe (nested-interactive)",
        status: "pass",
      },
      {
        id: "1.3.2",
        name: "Sequência com significado",
        url: understanding("meaningful-sequence"),
        level: "A",
        application:
          "O painel aberto vem logo depois do seu gatilho na ordem de leitura. Painéis fechados ficam fora da leitura e do Tab.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; teclado via Playwright",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Título, descrição, metadados e a Tag de status (inclusive Warning, com 5,03:1) atingem 4,5:1 em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast) em todas as stories",
        status: "pass",
      },
      {
        id: "1.4.11",
        name: "Contraste não textual",
        url: understanding("non-text-contrast"),
        level: "AA",
        application:
          "O chevron que indica aberto ou fechado e o contorno de foco ficam acima de 3:1 contra o fundo.",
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
        application:
          "O gatilho recebe foco com Tab e abre ou fecha com Enter ou Espaço. O Checkbox do item é um controle separado na ordem de Tab.",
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
          "O foco segue gatilho, conteúdo do painel aberto e próximo gatilho. Controles dentro de painéis fechados não recebem foco.",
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
          "Contorno de 3px, afastado 2px, na cor de destaque, no gatilho e no Checkbox.",
        responsibility: "Componente",
        validation: "Teclado via Playwright; captura de tela",
        status: "pass",
      },
      {
        id: "2.5.3",
        name: "Rótulo no nome",
        url: understanding("label-in-name"),
        level: "A",
        application:
          "O gatilho usa todo o texto visível como nome (título, descrição e metadados), começando pelo título. O painel é nomeado só pelo título.",
        responsibility: "Componente",
        validation:
          "axe (label-content-name-mismatch); árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.7",
        name: "Movimentos de arrastar",
        url: understanding("dragging-movements"),
        level: "AA",
        application:
          "O drag handle é só visual: o componente não implementa o arraste. Se o produto permitir reordenar arrastando, precisa oferecer outra forma com um clique, como botões Mover para cima e Mover para baixo.",
        responsibility: "Produto",
        validation: "Revisão de código",
        status: "review",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "O cabeçalho inteiro é o alvo, não só o chevron, com bem mais de 24px de altura. O Checkbox tem a própria área de clique.",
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
        // O documento diz o contrário (um item por vez por padrão, e a prop
        // `multiple`); no componente, `allowMultiple` é ligado por padrão.
        application: (
          <>
            Por padrão, vários itens podem ficar abertos ao mesmo tempo; com{" "}
            <Code>{"allowMultiple={false}"}</Code>, abrir um item fecha o que
            estava aberto. O comportamento escolhido deve ser o mesmo em toda a
            lista. Marcar o Checkbox de um item não abre nem fecha o painel.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; revisão de código",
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
            O gatilho expõe <Code>aria-expanded</Code>, e o painel fica ligado a
            ele. O item desabilitado sai da ordem de foco.
          </>
        ),
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; teclado",
        status: "pass",
      },
    ],
  },
]

export function AccordionAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
