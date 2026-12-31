import { Fragment, type ReactNode } from "react"
import { StarIcon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import { tokens } from "@/tokens/data"
import {
  cssVar,
  getCollection,
  resolve,
  slug,
  type TokenRef,
  type TokenValue,
} from "@/tokens/lib"

// Listas de tokens das páginas de Foundations. Nomes, valores e referências
// vêm do snapshot das variáveis do Figma (tokens/s0l.tokens.json); as amostras
// usam as variáveis CSS, então acompanham qualquer mudança dos tokens.

export const primitives = getCollection(tokens, "Primitives")
export const accent = getCollection(tokens, "Accent")
export const mode = getCollection(tokens, "Mode")

export const themes = ["light", "dark"] as const

export const modeVar = (path: string) =>
  `var(${cssVar({ collection: "Mode", path })})`

export const primitiveVar = (path: string) =>
  `var(${cssVar({ collection: "Primitives", path })})`

/** As primitivas de um grupo, como "Text/Font Size/": o fim do nome e o valor. */
export function primitivesOf(prefix: string) {
  return Object.entries(primitives.variables)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, value]) => ({
      path,
      name: path.slice(prefix.length),
      value: String(value),
    }))
}

/** Nome de um token no meio do texto, como `Text/Primary`. */
export function TokenName({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-background-secondary px-1 font-mono text-[0.9em] wrap-anywhere">
      {children}
    </code>
  )
}

/** Texto com nomes de tokens, que podem quebrar a linha depois de cada barra. */
export function Breakable({ children }: { children: string }) {
  return children.split("/").map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <>
          /<wbr />
        </>
      )}
      {part}
    </Fragment>
  ))
}

/** Cabeçalho e linhas de uma lista de tokens; as colunas vêm de `columns`. */
export function TokenRows({
  headers,
  columns,
  children,
}: {
  headers: string[]
  /** Classe com as colunas em telas largas (`lg:grid-cols-[…]`). */
  columns: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col">
      {/* Em telas estreitas as colunas viram uma pilha, sem o cabeçalho. */}
      <div
        aria-hidden
        className={cn(
          "hidden gap-6 border-b border-border-primary pb-3 text-label-small text-text-secondary lg:grid",
          columns
        )}
      >
        {headers.map((header) => (
          <span key={header}>{header}</span>
        ))}
      </div>
      <ul className="flex flex-col">{children}</ul>
    </div>
  )
}

export function TokenRow({
  columns,
  children,
}: {
  columns: string
  children: ReactNode
}) {
  return (
    <li
      className={cn(
        "grid grid-cols-1 items-start gap-3 border-b border-border-secondary py-4 lg:gap-6",
        columns
      )}
    >
      {children}
    </li>
  )
}

type Kind = "fill" | "text" | "icon" | "border" | "shadow"

function kindOf(path: string): Kind {
  const leaf = path.split("/").at(-1)
  if (path === "Shadow") return "shadow"
  if (path.startsWith("Text/") || leaf === "Label") return "text"
  if (/^(Toast\/)?Icon\//.test(path) || leaf === "Icon") return "icon"
  if (path.startsWith("Border/") || leaf === "Border") return "border"
  return "fill"
}

/** O fundo em que o token é usado, para a amostra aparecer como na prática. */
function surfaceOf(path: string) {
  const primary = path.match(/^Button\/Primary\/(\w+)\/(Label|Icon)$/)
  if (primary) return `Button/Primary/${primary[1]}/Background`
  if (path === "Background/Inverse/Primary") return "Background/Primary"
  if (path.includes("Inverse") || path.startsWith("Toast/"))
    return "Background/Inverse/Primary"
  if (path.endsWith("On Color")) return "Background/Accent/Strong"
  if (path.endsWith("On White")) return "Background/White"
  return "Background/Primary"
}

function utilityOf(path: string) {
  if (path === "Shadow") return "shadow-xs … shadow-xl"
  if (path === "Progress Bar/Gradient/Start" || path.endsWith("App/Initial"))
    return `from-${slug(path)}`
  if (path === "Progress Bar/Gradient/End" || path.endsWith("App/Final"))
    return `to-${slug(path)}`
  const prefix = { fill: "bg", text: "text", icon: "text", border: "border" }
  return `${prefix[kindOf(path) as keyof typeof prefix]}-${slug(path)}`
}

function Swatch({ path, theme }: { path: string; theme: "light" | "dark" }) {
  const kind = kindOf(path)
  const color = modeVar(path)
  return (
    <span
      className={cn(
        theme,
        "flex h-12 w-14 items-center justify-center rounded-md border border-border-secondary p-1.5"
      )}
      style={{ background: modeVar(surfaceOf(path)) }}
    >
      {kind === "fill" && (
        <span className="size-full rounded-sm" style={{ background: color }} />
      )}
      {kind === "text" && (
        <span className="text-heading-small" style={{ color }}>
          Aa
        </span>
      )}
      {kind === "icon" && (
        <HugeiconsIcon icon={StarIcon} size={24} style={{ color }} />
      )}
      {kind === "border" && (
        <span
          className="size-full rounded-sm border-2"
          style={{ borderColor: color }}
        />
      )}
      {kind === "shadow" && (
        <span className="size-6 rounded-sm bg-background-primary shadow-md" />
      )}
    </span>
  )
}

function referenceName(ref: TokenRef | undefined, value: TokenValue) {
  if (!ref) return String(value)
  return ref.collection === "Accent" ? `Accent · ${ref.path}` : ref.path
}

const colorColumns =
  "lg:grid-cols-[120px_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.5fr)]"

/** Tokens semânticos de cor: amostra nos dois temas, classe, valor e uso. */
export function ColorTokenList({
  usage,
  paths,
}: {
  usage: Record<string, string>
  paths: string[]
}) {
  return (
    <TokenRows
      headers={["Claro e escuro", "Token", "Valor", "Uso"]}
      columns={colorColumns}
    >
      {paths.map((path) => {
        const ref = { collection: "Mode", path }
        return (
          <TokenRow key={path} columns={colorColumns}>
            <span aria-hidden className="flex gap-2">
              {themes.map((theme) => (
                <Swatch key={theme} path={path} theme={theme} />
              ))}
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-label-medium text-text-primary">
                <Breakable>{path}</Breakable>
              </span>
              <code className="font-mono text-body-small wrap-anywhere text-text-secondary">
                {utilityOf(path)}
              </code>
            </div>
            <dl className="flex min-w-0 flex-col gap-1 text-body-small">
              {themes.map((theme, index) => {
                const { value, chain } = resolve(tokens, ref, { Mode: index })
                return (
                  <div key={theme} className="flex gap-2">
                    <dt className="w-12 shrink-0 text-text-secondary">
                      {theme === "light" ? "Claro" : "Escuro"}
                    </dt>
                    <dd className="min-w-0 wrap-anywhere text-text-primary">
                      <Breakable>{referenceName(chain[0], value)}</Breakable>
                    </dd>
                  </div>
                )
              })}
            </dl>
            <p className="text-body-medium text-text-primary">
              <Breakable>{usage[path]}</Breakable>
            </p>
          </TokenRow>
        )
      })}
    </TokenRows>
  )
}

const checkerboard = {
  backgroundImage: "repeating-conic-gradient(#d4d4d8 0 25%, #ffffff 0 50%)",
  backgroundSize: "8px 8px",
}

/** "#6530f740" → "#6530f7 25%". */
function hexLabel(value: string) {
  if (value.length < 9) return value
  const alpha = Math.round((parseInt(value.slice(7), 16) / 255) * 100)
  return `${value.slice(0, 7)} ${alpha}%`
}

/** Uma família da paleta: os passos e, embaixo, as versões com transparência. */
export function PaletteFamily({ names }: { names: string[] }) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 xl:grid-cols-11">
      {names.map((name) => {
        const value = String(primitives.variables[name])
        return (
          <li key={name} className="flex min-w-0 flex-col gap-1">
            <span
              aria-hidden
              className="h-12 overflow-hidden rounded-md border border-border-secondary"
              style={checkerboard}
            >
              <span
                className="block size-full"
                style={{
                  background: `var(${cssVar({ collection: "Primitives", path: name })})`,
                }}
              />
            </span>
            <span className="text-label-small text-text-primary">
              {name.includes("Alpha")
                ? `Alpha ${name.split("/").at(-1)}`
                : name.split("/").at(-1)}
            </span>
            <span className="text-body-small text-text-secondary">
              {hexLabel(value)}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

const accentColumns =
  "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.5fr)]"

/** Variáveis da coleção Accent: a cor em cada modo e o token que alimentam. */
export function AccentTokenList() {
  return (
    <TokenRows
      headers={["Variável", accent.modes.join(", "), "Uso"]}
      columns={accentColumns}
    >
      {Object.keys(accent.variables).map((path) => {
        // Os tokens semânticos que apontam para esta variável, em cada tema.
        const alias = `{Accent:${path}}`
        const uses = new Map<string, string[]>()
        for (const [name, value] of Object.entries(mode.variables)) {
          const used = ["claro", "escuro"].filter(
            (_, index) => [value].flat()[index] === alias
          )
          if (used.length) uses.set(name, used)
        }
        return (
          <TokenRow key={path} columns={accentColumns}>
            <span className="text-label-medium text-text-primary">
              <Breakable>{path}</Breakable>
            </span>
            <span aria-hidden className="flex gap-1">
              {accent.modes.map((name) => (
                <span
                  key={name}
                  data-accent={slug(name)}
                  title={name}
                  className="h-8 min-w-0 flex-1 rounded-sm border border-border-secondary"
                  style={{
                    background: `var(${cssVar({ collection: "Accent", path })})`,
                  }}
                />
              ))}
            </span>
            <p className="text-body-medium text-text-primary">
              <Breakable>
                {[...uses]
                  .map(([name, used]) =>
                    used.length === 2
                      ? `${name}, nos dois temas`
                      : `${name}, no tema ${used[0]}`
                  )
                  .join("; ") + "."}
              </Breakable>
            </p>
          </TokenRow>
        )
      })}
    </TokenRows>
  )
}

const sampleColumns =
  "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.7fr)]"

/** Tokens de medida (espaço, borda, sombra...): amostra, nome, valor e uso. */
export function SampleTokenList({
  items,
}: {
  items: {
    name: string
    /** O valor e a classe do Tailwind. */
    value: string
    utility: string
    usage: string
    sample: ReactNode
  }[]
}) {
  return (
    <TokenRows headers={["Amostra", "Token", "Uso"]} columns={sampleColumns}>
      {items.map(({ name, value, utility, usage, sample }) => (
        <TokenRow key={name} columns={sampleColumns}>
          <span aria-hidden className="flex min-w-0">
            {sample}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-label-medium text-text-primary">
              <Breakable>{name}</Breakable>
            </span>
            <span className="text-body-small text-text-secondary">{value}</span>
            <code className="font-mono text-body-small wrap-anywhere text-text-secondary">
              {utility}
            </code>
          </div>
          <p className="text-body-medium text-text-primary">{usage}</p>
        </TokenRow>
      ))}
    </TokenRows>
  )
}
