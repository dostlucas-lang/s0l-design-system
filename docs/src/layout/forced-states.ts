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

type RuleContainer = CSSStyleSheet | CSSGroupingRule | CSSStyleRule

function forceSelector(selector: string) {
  return PSEUDO_TO_ATTRIBUTE.reduce(
    (sel, [pseudo, attribute]) => sel.replace(pseudo, attribute),
    selector
  )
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
        const text = rule.cssText.replace(selector, forceSelector(selector))
        try {
          container.insertRule(text, i + 1)
          i++ // pula a cópia
          continue
        } catch {
          // Regra que o navegador não aceita de volta: segue sem ela.
        }
      }
      if (rule.cssRules.length) patchRules(rule)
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
