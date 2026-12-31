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
        id: "1.1.1",
        name: "Conteúdo não textual",
        url: understanding("non-text-content"),
        level: "A",
        application:
          "O ícone de status é decorativo e fica oculto: o tipo de alerta precisa estar no título ou na descrição. O botão de fechar se chama “Fechar”, configurável.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.3.1",
        name: "Informações e relações",
        url: understanding("info-and-relationships"),
        level: "A",
        application:
          "Título, descrição e ações ficam no mesmo contêiner e são lidos juntos, como uma mensagem só. Sem título, a descrição precisa se sustentar sozinha.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.1",
        name: "Uso de cor",
        url: understanding("use-of-color"),
        level: "A",
        application:
          "Cor e ícone reforçam o tipo (info, sucesso, atenção, erro), mas o texto precisa dizer o que aconteceu, como “Pagamento recusado”.",
        responsibility: "Produto",
        validation: "Revisão de conteúdo",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "Título, descrição e ações atingem 4,5:1 sobre o fundo de cada tipo, em Light e Dark.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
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
          "O Alert em si não recebe foco. As ações e o botão Fechar são alcançados por Tab e ativados com Enter ou Espaço.",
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
          "Um Alert que aparece não puxa o foco para si. Ao fechá-lo pelo botão Fechar, o produto precisa levar o foco a um elemento próximo, para que ele não se perca.",
        responsibility: "Produto",
        validation: "Teclado via Playwright",
        status: "review",
      },
      {
        id: "2.4.7",
        name: "Foco visível",
        url: understanding("focus-visible"),
        level: "AA",
        application:
          "As ações e o botão Fechar mantêm o contorno de foco do Button e do Link.",
        responsibility: "Componente",
        validation: "Captura de tela",
        status: "pass",
      },
      {
        id: "2.5.3",
        name: "Rótulo no nome",
        url: understanding("label-in-name"),
        level: "A",
        application:
          "As ações usam o próprio texto como nome. O botão só com ícone se chama “Fechar”, e não “X”.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "2.5.8",
        name: "Tamanho do alvo (mínimo)",
        url: understanding("target-size-minimum"),
        level: "AA",
        application:
          "As ações têm 21px de altura, mas o espaçamento ao redor garante a área livre de 24px exigida pela exceção de espaçamento.",
        responsibility: "Componente",
        validation: "axe (target-size)",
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
          "O Alert é conteúdo, não controle. As ações são Button (para agir) ou Link (para navegar) e mantêm a semântica própria.",
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "4.1.3",
        name: "Mensagens de status",
        url: understanding("status-messages"),
        level: "AA",
        application: (
          <>
            Info e sucesso usam <Code>role="status"</Code>; atenção e erro usam{" "}
            <Code>role="alert"</Code>. Para ser anunciado, o Alert precisa
            entrar na página depois do carregamento, ou ter o conteúdo trocado.
          </>
        ),
        responsibility: "Compartilhada",
        validation: "Árvore de acessibilidade; leitor de tela",
        status: "review",
      },
    ],
  },
]

export function AlertAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
