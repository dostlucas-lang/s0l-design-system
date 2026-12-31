# Aba Acessibilidade

A aba é só dados: o layout (resumo em Stats, princípios, um box por critério)
vem de `AccessibilityDoc` em `docs/src/layout/accessibility.tsx`. Modelo:
`docs/src/pages/button-accessibility.tsx`.

```tsx
import { AccessibilityDoc, Code, type Principle } from "../layout/accessibility"

// Texto do documento "<Componente>: acessibilidade" (data, autor).

const understanding = (slug: string) =>
  `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`

const principles: Principle[] = [
  {
    number: 1,
    name: "Perceptível",
    url: "https://www.w3.org/TR/WCAG22/#perceivable",
    criteria: [
      {
        id: "1.4.3",
        name: "Contraste (mínimo)",
        url: understanding("contrast-minimum"),
        level: "AA",
        application: "Como o critério se aplica a este componente.",
        responsibility: "Componente",   // | "Produto" | "Compartilhada"
        validation: "axe (color-contrast) em todas as stories, Light e Dark",
        status: "pass",                 // | "review" | "accepted" | "fail"
      },
    ],
  },
  // 2 Operável (#operable), 3 Compreensível (#understandable), 4 Robusto (#robust)
]

export function XAccessibility() {
  return <AccessibilityDoc principles={principles} />
}
```

## Regras

- A fonte é o documento de acessibilidade do componente (a pessoa fornece).
  Copie o texto dele; não invente critérios nem resultados.
- Inclua só os princípios que têm critérios; mantenha a numeração da WCAG
  (um componente pode pular o 3).
- `application` pode ser JSX: use `<Code>` para props, atributos e elementos
  (`aria-label`, `{"<button>"}`).
- `responsibility`: "Componente" quando o DS resolve sozinho, "Produto" quando
  depende de quem usa, "Compartilhada" quando os dois.
- `status: "review"` aparece como "Necessita validação"; o resumo calcula os
  totais e porcentagens sozinho.
- `status: "accepted"` aparece como "Risco aceito": Design decidiu manter o
  comportamento, conhecendo o risco. O total dele só entra no resumo das
  páginas que têm esse status.
- **Documento e componente divergem**: vale o componente, como nos outros
  textos. Reescreva a `application` (e a `responsibility` ou o `status`, se
  mudarem), comente a diferença em cima dela e liste todas na resposta.
- Sem documento ainda: não passe `accessibility` ao `DocPage`; a aba mostra
  "Documentação de acessibilidade em construção."
