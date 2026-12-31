import type tokenFile from "@/tokens/s0l.tokens.json"

// Os nomes dos tokens, tirados do snapshot do Figma. Os textos de uso das
// páginas de Foundations são `Record` destes tipos: quando `npm run tokens`
// trouxer um token novo, o `npm run typecheck` falha até ele ganhar um uso.

// O TypeScript junta as coleções do JSON e marca como `undefined` o que é das
// outras: ficam só as chaves que a coleção tem de verdade.
type DefinedKeys<T> = {
  [K in keyof T]-?: undefined extends T[K] ? never : K
}[keyof T]

/** As variáveis da coleção que tem a variável `Name`. */
type VariablesWith<Name extends string> = DefinedKeys<
  Extract<
    (typeof tokenFile)["collections"][number],
    { variables: Record<Name, unknown> }
  >["variables"]
>

export type SemanticColor = VariablesWith<"Text/Primary">

type Primitive = VariablesWith<"White">
export type SpaceName = Extract<Primitive, `Space/${string}`>
export type BorderWidthName = Extract<Primitive, `Border/Width/${string}`>
export type BorderRadiusName = Extract<Primitive, `Border/Radius/${string}`>

export type TextStyleName = keyof (typeof tokenFile)["styles"]["text"]
export type ShadowName = keyof (typeof tokenFile)["styles"]["effect"]
