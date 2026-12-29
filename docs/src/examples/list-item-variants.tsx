import { Fragment, type ReactNode } from "react"
import { CheckmarkCircle02Icon, File01Icon } from "@hugeicons/core-free-icons"

import { Checkbox } from "@/components/ui/checkbox"
import { ListItem, type ListItemProps } from "@/components/ui/list-item"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import { ActionButton, files, noop, people } from "./list-item-content"

// Exemplos das propriedades do List Item: Modo de interação, Estados, Tipos e
// Cores do Ribbon. Um item de 360px por linha, como no board.

/** Um item numerado: o número em cima, 24px antes do item (como no board). */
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

// Modo de interação ---------------------------------------------------------
// Não está no board: a prop `clickable`. As áreas clicáveis em roxo: no
// Clicável, o item inteiro; no Não clicável, só o Checkbox e o botão.

const clickableAreas: TapArea[] = [
  { selector: "[data-slot=list-item]", cursor: { x: 0.75, y: 0.5 } },
]
const notClickableAreas: TapArea[] = [
  { selector: "[data-slot=checkbox]" },
  {
    selector: "[data-slot=list-item-actions] button",
    cursor: { x: 0.5, y: 0.6 },
  },
]

export function ListItemInteractionModeExample() {
  return (
    <Example label="Modos de interação do List Item Adriana Cunha, com as áreas clicáveis marcadas: 1. Clicável, o item inteiro marcado, com uma seta à direita e o cursor sobre ele; 2. Não clicável, só o Checkbox e o botão Mais ações marcados, com o cursor sobre o botão">
      <div className="flex w-90 flex-col gap-10">
        <Numbered number={1}>
          <TapAreas areas={clickableAreas} className="w-full">
            <ListItem
              type="container"
              showRibbon={false}
              onClick={noop}
              label={people[0].name}
              description={people[0].email}
              arrow
            />
          </TapAreas>
        </Numbered>
        <Numbered number={2}>
          <TapAreas areas={notClickableAreas} className="w-full">
            <ListItem
              type="container"
              showRibbon={false}
              checkbox={<Checkbox aria-label={people[0].name} />}
              label={people[0].name}
              description={people[0].email}
              actions={<ActionButton action="more" />}
            />
          </TapAreas>
        </Numbered>
      </div>
    </Example>
  )
}

// Estados -------------------------------------------------------------------
// Figma: Estados (node 2443:22603), mais o Hover, que o componente tem e o
// board não. Hover, Pressed e Focus fixos: data-force-hover, data-pressed e
// data-force-focus.

const states: Record<string, unknown>[] = [
  {},
  { "data-force-hover": "" },
  { "data-pressed": "" },
  { "data-force-focus": "" },
  { disabled: true },
]

export function ListItemStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do List Item Aprovações, com ícone, o texto Você tem 10 aprovações pendentes e uma seta: 1. Default; 2. Hover, com o fundo levemente mais escuro; 3. Pressed, com o fundo mais escuro; 4. Focus, com o contorno de foco em volta; 5. Disabled, apagado">
      <div className="flex w-90 flex-col gap-10">
        {states.map((state, index) => (
          <Numbered key={index} number={index + 1}>
            <ListItem
              type="container"
              showRibbon={false}
              onClick={noop}
              icon={CheckmarkCircle02Icon}
              label="Aprovações"
              description="Você tem 10 aprovações pendentes"
              arrow
              {...state}
            />
          </Numbered>
        ))}
      </div>
    </Example>
  )
}

// Tipos ---------------------------------------------------------------------
// Figma: Tipos (node 2443:22784).

export function ListItemTypesExample() {
  return (
    <Example label="Tipos do List Item: 1. Discreet, o item Relatório mensal com ícone, descrição, detalhe e uma seta, sem fundo nem linha; 2. Divider, a pessoa Adriana Cunha com e-mail, a Tag Convite pendente e o botão Excluir, com uma linha embaixo; 3. Container, o arquivo Contrato de serviço numa superfície branca com Ribbon e os botões Copiar link e Compartilhar">
      <div className="flex w-90 flex-col gap-10">
        <Numbered number={1}>
          <ListItem
            onClick={noop}
            icon={File01Icon}
            label="Relatório mensal"
            description="Equipe de Marketing"
            details="Atualizado ontem"
            arrow
          />
        </Numbered>
        <Numbered number={2}>
          <ListItem
            type="divider"
            label={people[0].name}
            description={people[0].email}
            tag="Convite pendente"
            actions={<ActionButton action="delete" />}
          />
        </Numbered>
        <Numbered number={3}>
          <ListItem
            type="container"
            {...files[0]}
            actions={
              <>
                <ActionButton action="copy" />
                <ActionButton action="share" />
              </>
            }
          />
        </Numbered>
      </div>
    </Example>
  )
}

// Cores do Ribbon -----------------------------------------------------------
// Não está no board: a prop `ribbon`. Cada cor com um conteúdo que combina
// com o significado dela.

const ribbons: Pick<ListItemProps, "ribbon" | "label" | "description">[] = [
  {
    ribbon: "accent",
    label: "Relatório mensal",
    description: "Equipe de Marketing",
  },
  {
    ribbon: "info",
    label: "Nova versão",
    description: "Disponível para instalar",
  },
  {
    ribbon: "success",
    label: "Cópia de segurança",
    description: "Concluída hoje",
  },
  {
    ribbon: "warning",
    label: "Revisão do contrato",
    description: "Vence em 2 dias",
  },
  {
    ribbon: "danger",
    label: "Sincronização",
    description: "Falhou na última tentativa",
  },
]

export function ListItemRibbonExample() {
  return (
    <Example label="Cores do Ribbon do List Item Container: 1. Accent, Relatório mensal; 2. Info, Nova versão disponível para instalar; 3. Success, Cópia de segurança concluída; 4. Warning, Revisão do contrato que vence em 2 dias; 5. Danger, Sincronização que falhou">
      <div className="inline-grid grid-cols-[14px_320px] items-center gap-6">
        {ribbons.map((item, index) => (
          <Fragment key={item.ribbon}>
            <AnnotationNumber number={index + 1} />
            <ListItem type="container" {...item} />
          </Fragment>
        ))}
      </div>
    </Example>
  )
}
