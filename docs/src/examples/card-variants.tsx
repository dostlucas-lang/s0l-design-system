import type { ReactNode } from "react"
import { Share08Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HugeiconsIcon } from "@/components/ui/icon"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import { noop, ProgressContent, ProjectCard, projects } from "./card-content"

// Exemplos das propriedades do Card: Tipos de conteúdo, Footer, Modo de
// interação e Estados. Um Card por linha, numerado como a lista do texto,
// com 40px entre as linhas (o board usa 40px), e o Card real com 320px.

/** Um Card numerado: o número em cima, 24px antes do Card (como no board). */
function Numbered({
  number,
  children,
}: {
  number: number
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-start gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

// Tipos de conteúdo ---------------------------------------------------------
// Figma: Tipos de conteúdo (node 2427:11515). Só Default e Custom: o
// componente não tem Chart + Value nem Icon + Value. O Custom mostra um
// conteúdo real no lugar do Slot: o progresso do projeto.

export function CardTypesExample() {
  return (
    <Example label="Tipos de conteúdo do Card: 1. Default, o projeto Site institucional com Label, Description, Details, Tag, More Actions e o botão Abrir projeto no Footer; 2. Custom, um conteúdo próprio com Tarefas concluídas, Site institucional e uma barra de progresso de 9 de 12, 75%">
      <div className="flex w-80 flex-col gap-10">
        <Numbered number={1}>
          <ProjectCard actions onClick={noop} className="w-full" />
        </Numbered>
        <Numbered number={2}>
          <Card aria-label="Tarefas concluídas" className="w-full">
            <ProgressContent />
          </Card>
        </Numbered>
      </div>
    </Example>
  )
}

// Footer --------------------------------------------------------------------
// Não está no board: os quatro tipos de rodapé do componente (Footer Type
// no Figma do componente), com Buttons Medium. Os Cards mostram só Label e
// Description, para o rodapé ficar em evidência.

const footers: { footer: ReactNode; ghost?: boolean }[] = [
  { footer: <Button>Abrir projeto</Button> },
  { footer: <Button variant="secondary">Abrir projeto</Button> },
  {
    footer: (
      <>
        <Button variant="secondary">Arquivar</Button>
        <Button>Abrir projeto</Button>
      </>
    ),
  },
  {
    footer: (
      <Button variant="ghost">
        <HugeiconsIcon icon={Share08Icon} data-icon="inline-start" />
        Compartilhar
      </Button>
    ),
    ghost: true,
  },
]

export function CardFooterExample() {
  return (
    <Example label="Tipos de Footer do Card Site institucional: 1. Button Primary, Abrir projeto; 2. Button Secondary, Abrir projeto; 3. Buttons, Arquivar e Abrir projeto lado a lado; 4. Button Ghost, Compartilhar, separado do conteúdo por uma linha">
      <div className="flex w-80 flex-col gap-10">
        {footers.map(({ footer, ghost }, i) => (
          <Numbered key={i} number={i + 1}>
            <Card
              className="w-full"
              label={projects.site.label}
              description={projects.site.description}
              footer={footer}
              footerType={ghost ? "ghost" : "default"}
            />
          </Numbered>
        ))}
      </div>
    </Example>
  )
}

// Modo de interação ---------------------------------------------------------
// Não está no board: a prop `clickable`. As áreas de interação em roxo,
// como em "Ações e área de interação": no Clicável, o Card inteiro; no Não
// clicável, só o More Actions e o botão do Footer.

const clickableAreas: TapArea[] = [
  { selector: "[data-slot=card]", cursor: { x: 0.85, y: 0.8 } },
]
const notClickableAreas: TapArea[] = [
  { selector: "[data-slot=card-more-actions]" },
  { selector: "[data-slot=card-footer] button", cursor: { x: 0.5, y: 0.6 } },
]

export function CardInteractionModeExample() {
  return (
    <Example label="Modos de interação do Card Site institucional, com as áreas clicáveis marcadas: 1. Clicável, o Card inteiro marcado, com o cursor sobre ele; 2. Não clicável, só o More Actions e o botão Abrir projeto marcados, com o cursor sobre o botão">
      <div className="flex w-80 flex-col gap-10">
        <Numbered number={1}>
          <TapAreas areas={clickableAreas} className="w-full">
            <ProjectCard onClick={noop} className="w-full" />
          </TapAreas>
        </Numbered>
        <Numbered number={2}>
          <TapAreas areas={notClickableAreas} className="w-full">
            <ProjectCard actions clickable={false} className="w-full" />
          </TapAreas>
        </Numbered>
      </div>
    </Example>
  )
}

// Estados -------------------------------------------------------------------
// Figma: Estados (node 2427:11463). Na ordem do texto (o board põe Focus
// antes de Pressed). O Hover vem do Figma do componente (node 10133:82257),
// que ainda não está no board. O Card clicável sem rodapé, com o Hover, o
// Pressed e o Focus fixos (data-force-hover, data-pressed e
// data-force-focus) e o Disabled.

export function CardStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Card Site institucional: 1. Default; 2. Hover, com o fundo levemente mais escuro; 3. Pressed, com o fundo mais escuro; 4. Focus, com o contorno de foco em volta; 5. Disabled, apagado">
      <div className="flex w-80 flex-col gap-10">
        <Numbered number={1}>
          <ProjectCard onClick={noop} className="w-full" />
        </Numbered>
        <Numbered number={2}>
          <ProjectCard onClick={noop} className="w-full" data-force-hover="" />
        </Numbered>
        <Numbered number={3}>
          <ProjectCard onClick={noop} className="w-full" data-pressed="" />
        </Numbered>
        <Numbered number={4}>
          <ProjectCard onClick={noop} className="w-full" data-force-focus="" />
        </Numbered>
        <Numbered number={5}>
          <ProjectCard onClick={noop} className="w-full" disabled />
        </Numbered>
      </div>
    </Example>
  )
}
