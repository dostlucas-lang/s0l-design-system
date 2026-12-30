import { useEffect } from "react"

// Estados de interação fixos para os exemplos (Hover, Pressed...).
//
// Para mostrar um componente "em hover" sem o mouse em cima, este módulo
// copia, nas folhas de estilo da página, toda regra que usa :hover ou :active
// e troca a pseudo-classe por um atributo:
//
//   .hover\:after\:bg-x:hover::after  →  .hover\:after\:bg-x[data-force-hover]::after
//
// Assim, <Button data-force-hover> pinta exatamente o hover do componente real:
// se o estilo de hover mudar no Design System, o exemplo acompanha. A cópia fica
// logo depois da original, na mesma @layer / @media, para manter a cascata.
//
// A exceção é o @media (hover: hover), em que o Tailwind põe todo hover: ele é
// falso em telas de toque, e o Hover fixo sumiria no celular. Na cópia, essa
// condição vira uma sempre verdadeira; o hover de verdade continua igual.

// `(?<!\\)`: só a pseudo-classe, não um "\:hover" escapado no nome de uma
// classe com variantes encadeadas, como
// .group-data-[variant=divider]/accordion:hover:bg-x.
const PSEUDO_TO_ATTRIBUTE: [RegExp, string][] = [
  [/(?<!\\):hover\b/g, "[data-force-hover]"],
  [/(?<!\\):active\b/g, "[data-force-active]"],
  // O Focus por teclado (o contorno dos links do Breadcrumb).
  [/(?<!\\):focus-visible\b/g, "[data-force-focus]"],
  // O Active / Focus dos campos (o contorno do Input Text, que vem do
  // :focus-within). Só fora de um :not(): as regras de hover que usam
  // :not(:focus-within) continuam iguais na cópia.
  [/(?<!\\)(?<!:not\():focus-within\b/g, "[data-force-focus-within]"],
]
const HAS_PSEUDO =
  /(?<!\\)(?<!:not\():(hover|active|focus-visible|focus-within)\b/
const MARK = "data-force-"
const HOVER_MEDIA = /\(hover:\s*hover\)/g
const ALWAYS = "(min-width: 0px)"

type RuleContainer = CSSStyleSheet | CSSGroupingRule | CSSStyleRule

function forceSelector(selector: string) {
  return PSEUDO_TO_ATTRIBUTE.reduce(
    (sel, [pseudo, attribute]) => sel.replace(pseudo, attribute),
    selector
  )
}

/** O texto de uma regra copiada, que também vale em telas de toque. */
function forceRule(rule: CSSStyleRule) {
  return rule.cssText
    .replace(rule.selectorText, forceSelector(rule.selectorText))
    .replace(HOVER_MEDIA, ALWAYS)
}

/**
 * As cópias das regras de um bloco @media (hover: hover), sem as que não usam
 * nenhuma pseudo-classe. Vazio quando não há o que copiar.
 */
function forceGroup(group: CSSGroupingRule): string {
  const copies = Array.from(group.cssRules, (rule) => {
    if (rule instanceof CSSStyleRule) {
      return HAS_PSEUDO.test(rule.selectorText) ? forceRule(rule) : ""
    }
    return rule instanceof CSSGroupingRule ? forceGroup(rule) : ""
  }).join("")
  if (!copies) return ""
  const prelude = group.cssText.slice(0, group.cssText.indexOf("{"))
  return `${prelude.replace(HOVER_MEDIA, ALWAYS)}{${copies}}`
}

function patchRules(container: RuleContainer) {
  const rules = container.cssRules
  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i]

    if (rule instanceof CSSStyleRule) {
      const selector = rule.selectorText
      // Uma cópia já feita: não copia de novo nem entra nela.
      if (selector.includes(MARK)) continue

      if (
        HAS_PSEUDO.test(selector) &&
        !rules[i + 1]?.cssText.startsWith(forceSelector(selector))
      ) {
        // cssText inteiro, para levar junto as regras aninhadas (o Tailwind v4
        // aninha o @media (hover: hover) dentro do seletor).
        try {
          container.insertRule(forceRule(rule), i + 1)
          i++ // pula a cópia
          continue
        } catch {
          // Regra que o navegador não aceita de volta: segue sem ela.
        }
      }
      if (rule.cssRules.length) patchRules(rule)
    } else if (
      rule instanceof CSSMediaRule &&
      rule.conditionText.search(HOVER_MEDIA) >= 0
    ) {
      // No build, o @media (hover: hover) fica por fora do seletor: a cópia
      // sai dele, num bloco próprio logo depois.
      const text = forceGroup(rule)
      const next = rules[i + 1]
      const copied =
        next instanceof CSSMediaRule &&
        next.conditionText.includes(ALWAYS) &&
        next.cssText.includes(MARK)
      if (!text || copied) continue
      try {
        container.insertRule(text, i + 1)
        i++ // pula a cópia
      } catch {
        // Bloco que o navegador não aceita de volta: segue sem ele.
      }
    } else if (rule instanceof CSSGroupingRule) {
      patchRules(rule)
    }
  }
}

function patchStyleSheets() {
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      patchRules(sheet)
    } catch {
      // Folha de outra origem: o navegador não deixa ler as regras.
    }
  }
}

let users = 0
let observer: MutationObserver | undefined

/**
 * Liga os atributos data-force-hover, data-force-active e data-force-focus
 * na página enquanto algum exemplo que os usa estiver na tela. Refaz as
 * cópias quando os estilos mudam (o Vite troca as folhas de estilo ao editar
 * o CSS).
 */
export function useForcedStates() {
  useEffect(() => {
    users++
    if (users === 1) {
      patchStyleSheets()
      observer = new MutationObserver(patchStyleSheets)
      observer.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
      })
    }
    return () => {
      users--
      if (users === 0) {
        observer?.disconnect()
        observer = undefined
      }
    }
  }, [])
}
