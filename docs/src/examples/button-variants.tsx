import type { ComponentProps } from "react"
import {
  ArrowRight02Icon,
  Download01Icon,
  Edit03Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { TrashIcon } from "@/components/ui/input-file"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Exemplos de Estados, Tamanhos, Estilo e Nível do Button.
// Figma: [S0L] Design System Documentação, seção Doc (node 7:19815).
// Todos usam o Button real, com ações genéricas de contexto. Cada variante
// leva uma ação que combina com ela: Primary é a ação principal (Baixar),
// Secondary uma alternativa (Editar), Ghost uma ação discreta (Mostrar
// detalhes) e Danger uma ação destrutiva (Excluir, Descartar, Remover).
// Os botões sempre se ajustam ao conteúdo (Hug Contents).

// Trash é o desenho do Figma que o DS usa no Input File; os outros são
// Hugeicons (download-01, edit-03, arrow-right-02). `end` põe o ícone à
// direita da label.
const actions = {
  download: { label: "Baixar", icon: Download01Icon },
  edit: { label: "Editar", icon: Edit03Icon },
  details: { label: "Mostrar detalhes", icon: ArrowRight02Icon, end: true },
  delete: { label: "Excluir", icon: TrashIcon },
  discard: { label: "Descartar", icon: TrashIcon },
  remove: { label: "Remover", icon: TrashIcon },
} satisfies Record<
  string,
  { label: string; icon: IconSvgElement; end?: boolean }
>

type Action = keyof typeof actions

/** Button com a label e o ícone da ação (à esquerda, ou à direita se `end`). */
function ActionButton({
  action,
  ...props
}: ComponentProps<typeof Button> & { action: Action }) {
  const { label, icon } = actions[action]
  const end = "end" in actions[action]
  return (
    <Button {...props}>
      {!end && <HugeiconsIcon icon={icon} data-icon="inline-start" />}
      {label}
      {end && <HugeiconsIcon icon={icon} data-icon="inline-end" />}
    </Button>
  )
}

/** Button só com o ícone da ação; a label vira o nome acessível. */
function ActionIconButton({
  action,
  ...props
}: ComponentProps<typeof Button> & { action: Action }) {
  const { label, icon } = actions[action]
  return (
    <Button iconOnly aria-label={label} {...props}>
      <HugeiconsIcon icon={icon} />
    </Button>
  )
}

/** Uma linha numerada: o número e o conteúdo, com 20px entre eles. */
function NumberedRow({
  number,
  children,
}: {
  number: number
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-5">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

/**
 * Um grupo numerado de botões empilhados (Estilo e Nível): número no topo à
 * esquerda e os botões alinhados à esquerda, cada um na largura do próprio
 * conteúdo, com 24px entre eles.
 */
function NumberedStack({
  number,
  children,
}: {
  number: number
  children: React.ReactNode
}) {
  return (
    <>
      <AnnotationNumber number={number} className="self-start" />
      <div className="flex flex-col items-start gap-6">{children}</div>
    </>
  )
}

const stackGrid = "inline-grid grid-cols-[14px_auto] gap-6"

export function ButtonStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Button: 1. Default, 2. Hover, 3. Pressed, 4. Disabled, 5. Loading">
      <div className="flex flex-col gap-6">
        <NumberedRow number={1}>
          <ActionButton action="download" />
        </NumberedRow>
        <NumberedRow number={2}>
          <ActionButton action="download" data-force-hover="" />
        </NumberedRow>
        <NumberedRow number={3}>
          <ActionButton action="download" data-force-active="" />
        </NumberedRow>
        <NumberedRow number={4}>
          <ActionButton action="download" disabled />
        </NumberedRow>
        <NumberedRow number={5}>
          <ActionButton action="download" loading />
        </NumberedRow>
      </div>
    </Example>
  )
}

const sizes = ["sm", "md", "lg"] as const

export function ButtonSizesExample() {
  return (
    <Example label="Tamanhos do Button: 1. Pequeno, 2. Médio, 3. Grande">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center justify-items-start gap-6">
        {sizes.map((size, i) => (
          <div key={size} className="contents">
            <AnnotationNumber number={i + 1} />
            <ActionButton action="edit" variant="secondary" size={size} />
            <ActionIconButton action="edit" variant="secondary" size={size} />
          </div>
        ))}
      </div>
    </Example>
  )
}

export function ButtonStyleExample() {
  return (
    <Example
      label="Estilos do Button: 1. Default, 2. Danger, 3. Inverse"
      className="p-0"
    >
      {/* Um bloco só (o Example centraliza um bloco): as duas faixas, a
          clara e a inversa, empilhadas de ponta a ponta. */}
      <div className="flex w-full flex-col">
        <div className="flex justify-center p-10">
          <div className={stackGrid}>
            <NumberedStack number={1}>
              <ActionButton action="download" variant="primary" />
              <ActionButton action="edit" variant="secondary" />
              <ActionButton action="details" variant="ghost" />
            </NumberedStack>
            <NumberedStack number={2}>
              <ActionButton action="delete" variant="primary" danger />
              <ActionButton action="discard" variant="secondary" danger />
              <ActionButton action="remove" variant="ghost" danger />
            </NumberedStack>
          </div>
        </div>
        <div className="flex justify-center bg-background-inverse-default p-10">
          <div className={stackGrid}>
            <NumberedStack number={3}>
              <ActionButton action="edit" variant="secondary-inverse" />
              <ActionButton action="details" variant="inverse" />
            </NumberedStack>
          </div>
        </div>
      </div>
    </Example>
  )
}

export function ButtonLevelExample() {
  return (
    <Example label="Níveis do Button: 1. Primary, 2. Secondary, 3. Ghost">
      <div className={stackGrid}>
        <NumberedStack number={1}>
          <ActionButton action="download" variant="primary" />
          <ActionButton action="delete" variant="primary" danger />
        </NumberedStack>
        <NumberedStack number={2}>
          <ActionButton action="edit" variant="secondary" />
          <ActionButton action="discard" variant="secondary" danger />
        </NumberedStack>
        <NumberedStack number={3}>
          <ActionButton action="details" variant="ghost" />
          <ActionButton action="remove" variant="ghost" danger />
        </NumberedStack>
      </div>
    </Example>
  )
}
