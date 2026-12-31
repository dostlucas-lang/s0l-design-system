import { AccessibilityDoc, Code, type Principle } from "../layout/accessibility"

// Texto do documento "S0L Design System: acessibilidade dos componentes"
// (31 dez. 2026, Lucas dos Santos). Onde o documento e o componente
// divergem, vale o componente; cada diferença está comentada no critério.

const understanding = (slug: string) =>
  `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`

const principles: Principle[] = [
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
        // O documento cita "Limpar" e "Aplicar"; no componente, "Limpar" só
        // existe no celular.
        application:
          "A data pode ser digitada no campo ou escolhida no calendário, que abre pelo botão “Abrir calendário” e segue o teclado do Calendar. Os botões do rodapé, quando ele aparece (“Cancelar” e “Aplicar”; no celular, “Limpar”, “Voltar” e “Aplicar”), ficam na ordem de Tab.",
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
          "Ao abrir, o foco vai para o calendário; Esc fecha e devolve o foco ao botão.",
        responsibility: "Componente",
        validation: "Teclado via Playwright",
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
        application:
          "Com o botão “Aplicar”, a data escolhida no calendário só vale ao aplicar. Sem ele, escolher a data (ou a data final, no intervalo) já confirma. Use o mesmo modelo em todo o produto.",
        responsibility: "Compartilhada",
        validation: "Teclado via Playwright; revisão de código",
        status: "pass",
      },
      {
        id: "3.3.2",
        name: "Rótulos ou instruções",
        url: understanding("labels-or-instructions"),
        level: "A",
        // `singleField` não está no documento.
        application: (
          <>
            O campo usa o Label do DS. No intervalo, os campos se chamam pelos
            labels de início e fim, como “Data inicial” e “Data final”; com{" "}
            <Code>singleField</Code>, há um campo só, “Período”. Mostre o
            formato esperado no placeholder ou no help text.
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
        // Corrigidas as aspas do documento.
        application:
          "O Popover do calendário se chama “Calendário: ” seguido do label do campo; no celular, o Bottom Sheet usa o mesmo nome. Os textos dos botões são configuráveis.",
        responsibility: "Componente",
        validation: "Árvore de acessibilidade; axe (aria-dialog-name)",
        status: "pass",
      },
    ],
  },
]

export function DatePickerAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
