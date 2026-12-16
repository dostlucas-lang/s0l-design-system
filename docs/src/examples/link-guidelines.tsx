import type { ReactNode } from "react"
import {
  Add01Icon,
  AlertCircleIcon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Delete01Icon,
  Download01Icon,
  File01Icon,
  StarIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { Link } from "@/components/ui/link"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { StaticTooltip } from "../layout/schematic"
import {
  CancelLink,
  DetailsLink,
  DocumentLink,
  ReportLink,
  icon,
} from "./link-content"

// Exemplos das regras de uso do Link. Figma: Documentações DS IB
// (Rascunho), seção Doc. Link (node 74:35932), e DS APP (mesmo node),
// boards da BMP adaptados ao DS, com conteúdo genérico (aprovado; veja
// `link-content.tsx`). O Link do DS é sempre sublinhado (o board não
// mostra o sublinhado).

/** Uma coluna de Links centralizados, 24px entre eles, como no board. */
function Column({ children }: { children: ReactNode }) {
  return <div className="flex flex-col items-center gap-6">{children}</div>
}

// Uso de ícones -----------------------------------------------------------------
// Board IB node 427:38304, APP node 2142:1973. Os três Links do board. No
// Não fazer, os ícones do board: uma estrela decorativa, um arquivo num link
// externo e um check num link de cancelar.

export function IconsDoExample() {
  return (
    <Example
      kind="do"
      label="Três Links com ícones que reforçam o significado: Ver detalhes, com a seta à direita; Abrir documento, com o ícone de link externo à direita; Cancelar pedido, com o ícone de cancelar à esquerda"
    >
      <Column>
        <DetailsLink />
        <DocumentLink />
        <CancelLink />
      </Column>
    </Example>
  )
}

export function IconsDontExample() {
  return (
    <Example
      kind="dont"
      label="Três Links com ícones sem função ou que conflitam com o texto: Ver detalhes, com uma estrela à esquerda; Abrir documento, com um ícone de arquivo à direita; Cancelar pedido, com um check à esquerda"
    >
      <Column>
        <DetailsLink iconRight={undefined} iconLeft={icon(StarIcon)} />
        <DocumentLink iconRight={icon(File01Icon)} />
        <CancelLink iconLeft={icon(Tick02Icon)} />
      </Column>
    </Example>
  )
}

// Transbordo --------------------------------------------------------------------
// Board IB node 427:38292, APP node 2142:2022, com 240px, como no board. O
// Link quebra linha no componente, com os ícones na primeira linha
// (aprovado: a regra foi levada ao componente). A truncagem fica por classe
// e o Tooltip é uma cópia parada, com a mão em hover sobre o Link (no
// board, a etiqueta "Hover"); o componente não trunca sozinho. Títulos
// roxos no lugar do "ou" do board.
// No Não fazer, o board mostra o texto quebrado com o ícone centralizado
// na altura das linhas (à esquerda e à direita) e o truncado sem Tooltip.
// O componente põe os ícones na primeira linha; o ícone centralizado é
// montado por classe (`items-center` e sem a margem do ícone).

const LONG = "Visualizar histórico completo de autenticação do documento"
const truncate =
  "w-60 [&_[data-slot=link-label]]:min-w-0 [&_[data-slot=link-label]]:truncate"
const centeredIcon = "items-center [&_svg]:my-0"

/** O Link truncado, em hover, com a mão sobre o texto. */
function TruncatedLink() {
  return (
    <div className="relative">
      <Link href="#" color="accent" data-force-hover="" className={truncate}>
        {LONG}
      </Link>
      <Cursor className="absolute top-3 left-[118px]" />
    </div>
  )
}

export function OverflowDoExample() {
  useForcedStates()
  return (
    <Example
      kind="do"
      label={`Dois Links Accent com 240px. Quebra de linha: ${LONG}, em duas linhas. Truncado com Tooltip: o mesmo texto cortado com reticências, em hover, com o Tooltip mostrando o texto completo`}
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Quebra de linha">
          <Link href="#" color="accent">
            {LONG}
          </Link>
        </Scenario>
        <Scenario title="Truncado com Tooltip">
          <div className="flex pt-16">
            <StaticTooltip label={LONG} className="w-60">
              <TruncatedLink />
            </StaticTooltip>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  useForcedStates()
  return (
    <Example
      kind="dont"
      label={`Dois erros de transbordo. Ícone com quebra de linha: ${LONG}, em duas linhas, com a seta à esquerda e depois à direita no meio da altura das linhas. Truncado sem Tooltip: o mesmo texto cortado com reticências, em hover, sem mostrar o texto completo`}
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Ícone com quebra de linha">
          <div className="flex flex-col gap-6">
            <Link
              href="#"
              color="accent"
              iconLeft={icon(ArrowLeft02Icon)}
              className={centeredIcon}
            >
              {LONG}
            </Link>
            <Link
              href="#"
              color="accent"
              iconRight={icon(ArrowRight02Icon)}
              className={centeredIcon}
            >
              {LONG}
            </Link>
          </div>
        </Scenario>
        <Scenario title="Truncado sem Tooltip">
          <TruncatedLink />
        </Scenario>
      </div>
    </Example>
  )
}

// Conteúdo e escrita ------------------------------------------------------------
// Board IB node 427:38262, APP node 2142:2071. "Clique aqui" com o ícone de
// alerta, como no board.

export function ContentDoExample() {
  return (
    <Example
      kind="do"
      label="Dois Links com o destino ou a ação claros: Baixar relatório e Abrir documento"
    >
      <Column>
        <ReportLink />
        <DocumentLink color="neutral" />
      </Column>
    </Example>
  )
}

export function ContentDontExample() {
  return (
    <Example kind="dont" label="Link genérico: Clique aqui">
      <Link href="#" color="accent" iconLeft={icon(AlertCircleIcon)}>
        Clique aqui
      </Link>
    </Example>
  )
}

// Link ou Button? ---------------------------------------------------------------
// Board IB node 427:38240, APP node 2142:2120. Os seis Buttons do board
// (Primary, Secondary e Ghost, com e sem Danger) e dois Links, na ordem do
// board IB (o APP põe o Link antes). Conteúdo genérico (aprovado): "Nova
// transferência" → "Novo pedido", "Ver extrato" → "Ver relatório",
// "Baixar comprovante" → "Baixar arquivo". O Link Accent do board tem a
// seta; aqui é o Abrir documento da página, com o ícone de link externo.

function ActionButton({
  label,
  svg,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  label: string
  svg?: IconSvgElement
}) {
  return (
    <Button {...props}>
      {svg && <HugeiconsIcon icon={svg} data-icon="inline-start" />}
      {label}
    </Button>
  )
}

export function CompareDoExample() {
  return (
    <Example
      kind="do"
      label="Button: Novo pedido, Primary; Ver relatório, Secondary; Baixar arquivo, Ghost; Excluir conta, Primary Danger; Apagar arquivo, Secondary Danger; Remover item, Ghost Danger. Link: Ver detalhes e Abrir documento"
    >
      <div className="flex w-56 flex-col gap-10">
        <Scenario title="Button">
          <Column>
            <ActionButton
              variant="primary"
              svg={Add01Icon}
              label="Novo pedido"
            />
            <ActionButton variant="secondary" label="Ver relatório" />
            <ActionButton
              variant="ghost"
              svg={Download01Icon}
              label="Baixar arquivo"
            />
            <ActionButton
              variant="primary"
              danger
              svg={Delete01Icon}
              label="Excluir conta"
            />
            <ActionButton variant="secondary" danger label="Apagar arquivo" />
            <ActionButton
              variant="ghost"
              danger
              svg={Delete01Icon}
              label="Remover item"
            />
          </Column>
        </Scenario>
        <Scenario title="Link">
          <Column>
            <DetailsLink />
            <DocumentLink />
          </Column>
        </Scenario>
      </div>
    </Example>
  )
}

export function CompareCautionExample() {
  return (
    <Example
      kind="caution"
      label="Dois Links para ações leves e reversíveis: Baixar relatório e Cancelar pedido"
    >
      <Column>
        <ReportLink />
        <CancelLink />
      </Column>
    </Example>
  )
}
