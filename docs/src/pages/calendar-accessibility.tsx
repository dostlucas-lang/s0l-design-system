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
          "A grade de dias é uma tabela com os dias da semana como cabeçalho. Cada dia tem um nome completo, com dia da semana e data, e indica “Hoje” e “selecionado”. As grades de mês e ano são grupos nomeados.",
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
          "Hoje tem um ponto abaixo do número; o dia selecionado e as pontas do intervalo têm fundo preenchido; os dias entre elas, fundo suave. Todos esses estados também estão no nome de cada dia.",
        responsibility: "Componente",
        validation: "Captura de tela; árvore de acessibilidade",
        status: "pass",
      },
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application:
          "O dia selecionado tem 5,36:1 em Light e Dark. Os dias de fora do mês ficam desabilitados e por isso são isentos.",
        responsibility: "Componente",
        validation: "axe (color-contrast)",
        status: "pass",
      },
      {
        id: "1.4.10",
        name: "Refluxo",
        url: understanding("reflow"),
        level: "AA",
        application:
          "As células têm 40px e diminuem até 36px: em 320px o painel tem 288px, sem rolagem horizontal. No desktop, mantém 312px.",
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
          "Cada grade é uma parada de Tab. Nos dias, as setas movem um dia ou uma semana, Home e End vão ao início e ao fim da semana e Page Up e Page Down trocam o mês. Nas grades de mês e ano, as setas movem 1 ou 4 células e Page Up e Page Down trocam o ano ou a década.",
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
          "Contorno de 3px, afastado 2px, na cor de destaque, no dia, mês ou ano focado e nos botões de navegação.",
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
          "Cada dia, mês ou ano tem de 36 a 40px, e os botões de navegação têm 40px.",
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
          "Os botões de navegação têm nome: os de mês vêm do idioma (locale) do calendário, e os de ano e década (“Ano anterior”, “Próxima década” etc.) são configuráveis por props. Dias indisponíveis são anunciados como desabilitados.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade",
        status: "pass",
      },
    ],
  },
]

export function CalendarAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
