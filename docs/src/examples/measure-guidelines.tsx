import type { ReactNode } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputText } from "@/components/ui/input-text"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"

import { AnnotationNumber, Example } from "../layout/doc"
import { breakpoints } from "../layout/breakpoints"

// Exemplos das regras de uso de Espaçamento, Bordas, Sombras e Breakpoints.

const surface = "border border-border-secondary bg-background-primary"

/** Um espaço marcado com o roxo de anotação do Figma e o valor em px. */
function Gap({ size, className }: { size: number; className: string }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center bg-[#9747ff]/15 text-body-small leading-none text-[#9747ff]",
        className
      )}
    >
      {size}
    </span>
  )
}

export function SpaceScaleExample() {
  return (
    <Example label="Um painel com os espaços marcados: 1. 8px entre o título e a descrição, 2. 16px entre a descrição e os dados e 3. 24px entre os dados e os botões">
      <div className={cn("flex w-72 flex-col rounded-md p-6", surface)}>
        <span className="text-heading-small">Site institucional</span>
        <Gap size={8} className="h-2 text-[8px]" />
        <span className="text-body-medium text-text-secondary">
          Equipe de Marketing
        </span>
        <Gap size={16} className="h-4" />
        <span className="text-body-medium">12 tarefas, 3 pendentes</span>
        <Gap size={24} className="h-6" />
        <div className="flex">
          <Button size="sm">Abrir projeto</Button>
        </div>
      </div>
    </Example>
  )
}

function Fields({ gap, inner }: { gap: string; inner: string }) {
  return (
    <div className={cn("flex w-72 flex-col", gap)}>
      {[
        ["Nome", "Ana Ribeiro"],
        ["Cargo", "Designer"],
        ["Equipe", "Produto"],
      ].map(([label, value]) => (
        <div key={label} className={cn("flex flex-col", inner)}>
          <span className="text-label-small">{label}</span>
          <span className="text-body-medium text-text-secondary">{value}</span>
        </div>
      ))}
    </div>
  )
}

export function SpaceProximityDoExample() {
  return (
    <Example
      kind="do"
      label="Cada nome de dado perto do próprio valor, com um espaço maior entre os pares"
    >
      <Fields gap="gap-4" inner="gap-0.5" />
    </Example>
  )
}

export function SpaceProximityDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo espaço entre tudo: não dá para saber qual valor é de qual nome"
    >
      <Fields gap="gap-3" inner="gap-3" />
    </Example>
  )
}

function Numbered({
  number,
  children,
}: {
  number: number
  children: ReactNode
}) {
  return (
    <div className="flex items-center gap-4">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

export function BorderWidthExample() {
  return (
    <Example label="1. Small num campo, 2. Medium num Checkbox e 3. Large no anel de foco de um botão">
      <div className="flex flex-col gap-8">
        <Numbered number={1}>
          <div className="w-60">
            <InputText aria-label="Nome" placeholder="Nome" />
          </div>
        </Numbered>
        <Numbered number={2}>
          <Checkbox label="Receber avisos" />
        </Numbered>
        <Numbered number={3}>
          {/* O anel do Focus do Button, fixo. */}
          <Button className="outline-3 outline-offset-2 outline-border-accent-strong outline-solid">
            Salvar
          </Button>
        </Numbered>
      </div>
    </Example>
  )
}

export function BorderRadiusExample() {
  return (
    <Example label="1. Small num Checkbox, 2. Medium num botão, 3. X-Large no topo de um painel e 4. Pill numa Tag e num Avatar">
      <div className="flex flex-col gap-8">
        <Numbered number={1}>
          <Checkbox label="Receber avisos" defaultChecked />
        </Numbered>
        <Numbered number={2}>
          <Button>Salvar</Button>
        </Numbered>
        <Numbered number={3}>
          <div
            className={cn(
              "flex h-16 w-60 items-center rounded-t-xl border-b-0 px-4 text-label-medium",
              surface
            )}
          >
            Filtros
          </div>
        </Numbered>
        <Numbered number={4}>
          <Tag color="success">Ativo</Tag>
          <Avatar>
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
        </Numbered>
      </div>
    </Example>
  )
}

function Nested({ outer, inner }: { outer: string; inner: string }) {
  return (
    <div className={cn("w-64 p-1", surface, outer)}>
      <div
        className={cn(
          "flex h-24 items-center justify-center bg-background-accent-soft text-label-medium text-text-accent-standard",
          inner
        )}
      >
        Conteúdo
      </div>
    </div>
  )
}

export function BorderNestedDoExample() {
  return (
    <Example
      kind="do"
      label="Contêiner com raio Large em volta de um conteúdo com raio Medium: as curvas acompanham uma à outra"
    >
      <Nested outer="rounded-lg" inner="rounded-md" />
    </Example>
  )
}

export function BorderNestedDontExample() {
  return (
    <Example
      kind="dont"
      label="Contêiner com raio Small em volta de um conteúdo com raio X-Large: sobra espaço nos cantos"
    >
      <Nested outer="rounded-sm" inner="rounded-xl" />
    </Example>
  )
}

export function ShadowLevelsExample() {
  const levels = [
    ["X-Small", "shadow-xs"],
    ["Small", "shadow-sm"],
    ["Medium", "shadow-md"],
    ["Large", "shadow-lg"],
    ["X-Large", "shadow-xl"],
  ]
  return (
    <Example label="Cinco superfícies sobrepostas, da sombra X-Small, a mais próxima da página, à X-Large, a mais distante">
      <div className="flex flex-col">
        {levels.map(([name, shadow], index) => (
          <div
            key={name}
            className={cn(
              "flex h-18 w-56 rounded-md px-4 py-3 text-label-medium not-first:-mt-5",
              surface,
              shadow
            )}
            style={{ marginLeft: index * 24 }}
          >
            {name}
          </div>
        ))}
      </div>
    </Example>
  )
}

function Cards({ shadow }: { shadow: string }) {
  return (
    <div className="flex w-72 flex-col gap-4">
      {["Site institucional", "Aplicativo de agendamento"].map((title) => (
        <div
          key={title}
          className={cn("flex flex-col rounded-md p-4", surface, shadow)}
        >
          <span className="text-label-medium">{title}</span>
          <span className="text-body-small text-text-secondary">
            Atualizado hoje
          </span>
        </div>
      ))}
    </div>
  )
}

export function ShadowDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cards com a sombra X-Small e uma borda suave"
    >
      <Cards shadow="shadow-xs" />
    </Example>
  )
}

export function ShadowDontExample() {
  return (
    <Example
      kind="dont"
      label="Os mesmos cards com a sombra X-Large, como se flutuassem sobre a página"
    >
      <Cards shadow="shadow-xl" />
    </Example>
  )
}

/** Cada breakpoint como uma barra, na proporção da largura. */
export function BreakpointRangesExample() {
  const largest = Math.max(...breakpoints.map(({ value }) => value))
  return (
    <Example
      label={`Larguras na proporção: ${breakpoints
        .map(({ name, value }) => `${name}, ${value}px`)
        .join("; ")}`}
    >
      <div className="flex w-96 flex-col gap-4">
        {breakpoints.map(({ name, value }) => (
          <div
            key={name}
            className={cn(
              "flex h-14 items-center justify-between rounded-md px-3",
              surface
            )}
            style={{ width: `${(value / largest) * 100}%` }}
          >
            <span className="text-label-medium">{name}</span>
            <span className="text-body-small text-text-secondary">
              {value}px
            </span>
          </div>
        ))}
      </div>
    </Example>
  )
}
