import type { ReactNode } from "react"
import {
  Calendar03Icon,
  ChartHistogramIcon,
  File01Icon,
  Message01Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Card, CardMoreActions } from "@/components/ui/card"
import { ListItem } from "@/components/ui/list-item"
import { Tile } from "@/components/ui/tile"

import { AnnotationLabel, Example } from "../layout/doc"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import { noop, ProjectCard, projects, type Project } from "./card-content"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Card. Figma:
// Documentações DS APP (Rascunho), nodes 2427:11145 (Ações e área de
// interação), 2427:11451 (Transbordo), 2427:11488 (Card ou List Item?) e
// 2427:11157 (Card ou Tile?). Conteúdo genérico no lugar das contas
// bancárias do board (ver card-content.tsx).

/** Um cenário com título roxo: 24px do título ao cenário. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Ações e área de interação -------------------------------------------------
// As áreas de interação em roxo (as .Tap Area do board) e a mão sobre cada
// uma. O mesmo pedido de férias aparece no Fazer (as ações no Footer, o Card
// não clicável) e no Não fazer (o Card inteiro aprova o pedido).

const request: Project = {
  label: "Solicitação de férias",
  description: "Ana Beatriz",
  details: "10/02/2025 a 24/02/2025",
  tag: "Pendente",
}

const wholeCard: TapArea[] = [
  { selector: "[data-slot=card]", cursor: { x: 0.85, y: 0.8 } },
]
const separateActions: TapArea[] = [
  { selector: "[data-slot=card-more-actions]", cursor: { x: 0.5, y: 0.6 } },
  {
    selector: "[data-slot=card-footer] button:last-child",
    cursor: { x: 0.5, y: 0.6 },
  },
  { selector: "[data-slot=card-footer] button:first-child" },
]
const cardWithControl: TapArea[] = [
  { selector: "[data-slot=card]", cursor: { x: 0.85, y: 0.8 } },
  { selector: "[data-slot=card-more-actions]", cursor: { x: 0.5, y: 0.6 } },
]

function RequestCard({ clickable }: { clickable: boolean }) {
  return (
    <ProjectCard
      project={request}
      className="w-full"
      onClick={clickable ? noop : undefined}
      clickable={clickable}
      moreActions={!clickable && <CardMoreActions />}
      footer={
        !clickable && (
          <>
            <Button variant="secondary">Recusar</Button>
            <Button>Aprovar</Button>
          </>
        )
      }
    />
  )
}

export function CardActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários com as áreas clicáveis marcadas. Navegação simples: o Card Site institucional inteiro é clicável, com o cursor sobre ele. Ações múltiplas: o Card Solicitação de férias não é clicável; só o More Actions e os botões Recusar e Aprovar do Footer são, com o cursor sobre o More Actions e sobre Aprovar"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Navegação simples">
          <TapAreas areas={wholeCard} className="w-full">
            <ProjectCard onClick={noop} className="w-full" />
          </TapAreas>
        </Scenario>
        <Scenario title="Ações múltiplas">
          <TapAreas areas={separateActions} className="w-full">
            <RequestCard clickable={false} />
          </TapAreas>
        </Scenario>
      </div>
    </Example>
  )
}

// Escrito e aprovado (não está no board): o Card clicável que leva ao
// projeto, com o More Actions como um controle à parte.
export function CardActionsCautionExample() {
  return (
    <Example
      kind="caution"
      label="O Card Site institucional clicável, com a área do Card marcada e o cursor sobre ela, e o More Actions marcado à parte, com outro cursor sobre ele"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Navegação com mais ações">
          <TapAreas areas={cardWithControl} className="w-full">
            <ProjectCard
              onClick={noop}
              className="w-full"
              moreActions={<CardMoreActions />}
            />
          </TapAreas>
        </Scenario>
      </div>
    </Example>
  )
}

// No board, o Não fazer mostra o Card clicável com More Actions e Footer;
// esse caso virou o Cuidado. Aqui, o Card inteiro aprova o pedido: uma ação
// que não é navegação.
export function CardActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="O Card Solicitação de férias inteiro é clicável e aprova o pedido, sem botões, com a área do Card marcada e o cursor sobre ela"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Toque no Card aprova o pedido">
          <TapAreas areas={wholeCard} className="w-full">
            <RequestCard clickable />
          </TapAreas>
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo ----------------------------------------------------------------
// Dois Cards de 240px lado a lado, 16px entre eles (o board mostra os dois
// reduzidos a 193px). O componente não iguala a altura sozinho: no Fazer, os
// Cards esticam na linha (items-stretch) e o Body cresce, para o Footer
// ficar embaixo. No Não fazer, cada Card tem a sua altura, e o título longo
// é cortado com reticências (truncate).

function OverflowPair({
  fixedHeight,
  truncate,
}: {
  fixedHeight: boolean
  truncate: boolean
}) {
  const card = fixedHeight ? "w-60 [&>[data-slot=card-body]]:flex-1" : "w-60"
  return (
    <div
      className={
        fixedHeight ? "flex items-stretch gap-4" : "flex items-start gap-4"
      }
    >
      <ProjectCard actions repeated onClick={noop} className={card} />
      <ProjectCard
        project={projects.campaigns}
        actions
        repeated
        onClick={noop}
        className={
          truncate
            ? `${card} [&_[data-slot=card-label]]:w-full [&_[data-slot=card-label]]:truncate`
            : card
        }
      />
    </div>
  )
}

export function CardOverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Dois Cards lado a lado com a mesma altura: Site institucional e Planejamento de campanhas e eventos regionais, com o título longo quebrando em várias linhas. O botão Abrir projeto fica no pé dos dois"
    >
      <OverflowPair fixedHeight truncate={false} />
    </Example>
  )
}

export function CardOverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Os mesmos dois Cards lado a lado com alturas diferentes, e o título longo Planejamento de campanhas e eventos regionais cortado com reticências"
    >
      <OverflowPair fixedHeight={false} truncate />
    </Example>
  )
}

// Card ou List Item? --------------------------------------------------------
// 360px, como no board. A lista é a List Item Divider sobre o fundo branco,
// com a seta: no Fazer, pessoas (o board lista cobranças); no Cuidado, os
// projetos em lista e as pessoas em Cards.

const people = [
  { name: "Ana Beatriz", role: "Designer", lastSeen: "05/01/2025" },
  { name: "Bruno Carvalho", role: "Desenvolvedor", lastSeen: "04/01/2025" },
  { name: "Carla Mendes", role: "Gerente de projetos", lastSeen: "03/01/2025" },
]

/** O fundo branco da lista, com 16px de respiro, como no board. */
function ListPanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col bg-background-surface p-4">
      {children}
    </div>
  )
}

function PeopleList() {
  return (
    <ListPanel>
      {people.map((person) => (
        <ListItem
          key={person.name}
          type="divider"
          onClick={noop}
          label={person.name}
          description={person.role}
          details={`Último acesso: ${person.lastSeen}`}
          arrow
        />
      ))}
    </ListPanel>
  )
}

function ProjectList() {
  return (
    <ListPanel>
      {[projects.site, projects.app, projects.campaigns].map((project) => (
        <ListItem
          key={project.label}
          type="divider"
          onClick={noop}
          label={project.label}
          description={project.description}
          details={project.details}
          tag={project.tag}
          arrow
        />
      ))}
    </ListPanel>
  )
}

export function CardOrListItemDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Card: os projetos Site institucional e Aplicativo de agendamento em Cards, com More Actions e o botão Abrir projeto. List Item: as pessoas Ana Beatriz, Bruno Carvalho e Carla Mendes numa lista, com cargo, último acesso e uma seta"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Card">
          <div className="flex flex-col gap-6">
            <ProjectCard actions repeated onClick={noop} className="w-full" />
            <ProjectCard
              project={projects.app}
              actions
              repeated
              onClick={noop}
              className="w-full"
            />
          </div>
        </Scenario>
        <Scenario title="List Item">
          <PeopleList />
        </Scenario>
      </div>
    </Example>
  )
}

export function CardOrListItemCautionExample() {
  return (
    <Example
      kind="caution"
      label="O contrário: as pessoas Ana Beatriz e Bruno Carvalho em Cards, com More Actions e o botão Ver perfil, e os projetos Site institucional, Aplicativo de agendamento e Planejamento de campanhas e eventos regionais numa lista, com Tag e seta"
    >
      <div className="flex w-90 flex-col gap-10">
        <div className="flex flex-col gap-6">
          {people.slice(0, 2).map((person) => (
            <Card
              key={person.name}
              onClick={noop}
              className="w-full"
              label={person.name}
              description={person.role}
              details={`Último acesso: ${person.lastSeen}`}
              moreActions={<CardMoreActions />}
              footer={<Button variant="secondary">Ver perfil</Button>}
            />
          ))}
        </div>
        <ProjectList />
      </div>
    </Example>
  )
}

// Card ou Tile? -------------------------------------------------------------
// 360px, como no board. Os Tiles são os Large do DS (até 144px de largura;
// 168px no board), 24px entre eles. Atalhos genéricos no lugar de Pix,
// Transferir, Pagar e Cobrar.

const shortcuts = [
  { label: "Documentos", icon: File01Icon },
  { label: "Agenda", icon: Calendar03Icon },
  { label: "Mensagens", icon: Message01Icon },
  { label: "Relatórios", icon: ChartHistogramIcon },
]

export function CardOrTileDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Card: o projeto Site institucional, com More Actions e o botão Abrir projeto. Tile: quatro atalhos em grade, Documentos, Agenda, Mensagens e Relatórios, cada um com ícone e nome"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Card">
          <ProjectCard actions onClick={noop} className="w-full" />
        </Scenario>
        <Scenario title="Tile">
          <div className="grid grid-cols-[repeat(2,144px)] gap-6">
            {shortcuts.map((shortcut) => (
              <Tile
                key={shortcut.label}
                size="lg"
                icon={shortcut.icon}
                label={shortcut.label}
              />
            ))}
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function CardOrTileDontExample() {
  return (
    <Example
      kind="dont"
      label="Card usado como Tile: os atalhos Documentos, Agenda, Mensagens e Relatórios em quatro Cards pequenos, em grade, cada um só com ícone e nome"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Card usado como Tile">
          <div className="grid grid-cols-[repeat(2,144px)] gap-6">
            {shortcuts.map((shortcut) => (
              <Card
                key={shortcut.label}
                onClick={noop}
                icon={shortcut.icon}
                label={shortcut.label}
              />
            ))}
          </div>
        </Scenario>
      </div>
    </Example>
  )
}
