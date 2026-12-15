import type { ReactNode } from "react"
import {
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  Edit02Icon,
  Share08Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import {
  DataItem,
  DataItemAction,
  type DataItemProps,
} from "@/components/ui/data-item"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { InputNumber } from "@/components/ui/input-number"
import { InputText } from "@/components/ui/input-text"
import { Stats } from "@/components/ui/stats"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { Example } from "../layout/doc"
import { StaticTooltip } from "../layout/schematic"
import { Scenario, Scenarios } from "./checkbox-content"

// Figma: Documentações DS IB (Rascunho), board do Data Block (section
// 493:353): Label e Value (1221:10702), Description (1221:10605), Ações
// (1221:10643), Data Block ou Read-Only Input? (1221:10627) e Data Block ou
// Stats? (1221:10665). Board de outra marca: os cenários são os do board,
// com o Data Item, o Input e o Stats do DS e as medidas deles (o Value em
// Body/Medium, a Label em Text/Primary, 8px entre as ações).
//
// Conteúdo genérico no lugar dos termos de cobrança do board:
// - "Razão social" (TATESAWA PROCESSOS…, SZL Brasil Tecnologia Ltda.) →
//   "Nome do arquivo", um relatório de nome longo, e "Responsável";
// - "Data de vencimento" → "Prazo de entrega";
// - "Juros" (Percentual ao mês: 1%) → "Armazenamento" (12 GB de 20 GB);
// - "O valor do boleto é de R$ 132,00" → "O prazo de entrega é 30/07/2026";
// - "Pix copia e cola" → "Link de compartilhamento";
// - "Cobranças emitidas" → "Arquivos enviados".
// Todos os exemplos com 320px, como no board.

const longName =
  "Relatório anual de resultados e indicadores de desempenho da equipe de operações 2026.pdf"

/** Um botão de ação do Data Item, com o ícone e o nome acessível. */
function Action({
  icon,
  label,
  danger,
}: {
  icon: IconSvgElement
  label: string
  danger?: boolean
}) {
  return (
    <DataItemAction aria-label={label} danger={danger}>
      <HugeiconsIcon icon={icon} aria-hidden />
    </DataItemAction>
  )
}

/** Um Data Item de 320px. */
function Item({ className, ...props }: DataItemProps) {
  return <DataItem {...props} className={cn("w-80", className)} />
}

/**
 * Um Data Item com a mão parada sobre o Value (a 190px da esquerda, no meio
 * da linha do Value), como o .Cursor Hover do board. O Value começa 18px
 * abaixo do topo (a altura da Label).
 */
function Hovered({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-80">
      {children}
      <Cursor className="absolute top-[30px] left-[190px]" />
    </div>
  )
}

// Label e Value ---------------------------------------------------------------
// A truncagem com Tooltip é uma regra que o componente não aplica sozinho (o
// Value quebra linha): o exemplo trunca o Value por classe e mostra o Tooltip
// fixo, como no board. O espaço de cima (`pt-14`) é o do Tooltip aberto.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários de Data Item. Conteúdo breve: Prazo de entrega, 30/07/2026. Quebra de linha: Nome do arquivo, com o nome longo do relatório em duas linhas. Truncagem com Tooltip: o mesmo nome cortado com reticências em uma linha, e o ponteiro sobre ele abre um Tooltip com o nome completo"
    >
      <Scenarios>
        <Scenario title="Conteúdo breve">
          <Item label="Prazo de entrega" value="30/07/2026" />
        </Scenario>
        <Scenario title="Quebra de linha">
          <Item label="Nome do arquivo" value={longName} />
        </Scenario>
        <Scenario title="Truncagem com Tooltip">
          <div className="pt-14">
            <Hovered>
              <Item
                label="Nome do arquivo"
                value={
                  <StaticTooltip label={longName} className="flex w-full">
                    <span className="min-w-0 truncate">{longName}</span>
                  </StaticTooltip>
                }
              />
            </Hovered>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// A label mais destacada inverte os estilos do componente à mão: a Label em
// Label/Medium e o Value em Label/Small, Text/Secondary, como no board.
const labelLouder =
  "[&_[data-slot=data-item-label]]:text-label-medium [&_[data-slot=data-item-value]]:text-label-small [&_[data-slot=data-item-value]]:text-text-secondary"

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários de Data Item. Texto genérico: a label Info, com o valor 25689. Label mais destacada que o Value: Prazo de entrega em texto maior que a data 30/07/2026. Texto longo sem estratégia de transbordo: o nome do arquivo cortado no fim da linha, sem reticências, e o ponteiro sobre ele não mostra o nome completo"
    >
      <Scenarios>
        <Scenario title="Texto genérico">
          <Item label="Info" value="25689" />
        </Scenario>
        <Scenario title="Label mais destacada que o Value">
          <Item
            label="Prazo de entrega"
            value="30/07/2026"
            className={labelLouder}
          />
        </Scenario>
        <Scenario title="Texto longo sem estratégia de transbordo">
          <Hovered>
            <Item
              label="Nome do arquivo"
              value={
                <span className="block overflow-hidden whitespace-nowrap">
                  {longName}
                </span>
              }
            />
          </Hovered>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Text Help -------------------------------------------------------------------

export function HelpDoExample() {
  return (
    <Example
      kind="do"
      label="Data Item Armazenamento, com o valor 12 GB de 20 GB e o Text Help Renova em 01/07/2026"
    >
      <Item
        label="Armazenamento"
        value="12 GB de 20 GB"
        helpText="Renova em 01/07/2026"
      />
    </Example>
  )
}

export function HelpDontExample() {
  return (
    <Example
      kind="dont"
      label="Data Item Prazo de entrega, com o valor 30/07/2026 e o Text Help O prazo de entrega é 30/07/2026, que repete o valor"
    >
      <Item
        label="Prazo de entrega"
        value="30/07/2026"
        helpText="O prazo de entrega é 30/07/2026"
      />
    </Example>
  )
}

// Ações -----------------------------------------------------------------------
// O Não fazer passa do limite do componente (até três ações) com cinco, a
// última destrutiva (Button Ghost Danger), como no board.

export function ActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Data Item Link de compartilhamento, com o link exemplo.com/r/relatorio-2026 e as ações Copiar e Compartilhar à direita"
    >
      <Item
        label="Link de compartilhamento"
        value="exemplo.com/r/relatorio-2026"
        actions={
          <>
            <Action icon={Copy01Icon} label="Copiar" />
            <Action icon={Share08Icon} label="Compartilhar" />
          </>
        }
      />
    </Example>
  )
}

export function ActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Data Item Número do documento, com o valor 9025189345738945943259 espremido por cinco ações à direita: Editar, Copiar, Compartilhar, Baixar e Excluir, esta em vermelho"
    >
      <Item
        label="Número do documento"
        value="9025189345738945943259"
        actions={
          <>
            <Action icon={Edit02Icon} label="Editar" />
            <Action icon={Copy01Icon} label="Copiar" />
            <Action icon={Share08Icon} label="Compartilhar" />
            <Action icon={Download04Icon} label="Baixar" />
            <Action icon={Delete02Icon} label="Excluir" danger />
          </>
        }
      />
    </Example>
  )
}

// Data Item ou Input Read Only? ------------------------------------------------
// "Read-Only Input" no board: os Inputs do DS no estado Read Only. No Fazer,
// o Input Number (como no board), com o Button Secondary "Editar dados"; no
// Não fazer, o Input Text.

export function InputDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Data Item: Valor, R$ 132,00. Input Read Only: o Input Number Valor, R$ 132,00, no estado Read Only, com o botão Editar dados abaixo"
    >
      <Scenarios className="w-80">
        <Scenario title="Data Item">
          <Item label="Valor" value="R$ 132,00" />
        </Scenario>
        <Scenario title="Input Read Only">
          <div className="flex flex-col items-start gap-6">
            <InputNumber
              className="w-80"
              label="Valor"
              readOnly
              defaultValue={132}
              locale="pt-BR"
              format={{ style: "currency", currency: "BRL" }}
            />
            <Button variant="secondary">Editar dados</Button>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function InputDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com o mesmo dado. Input Read Only: o Input Text Responsável, Marina Costa, no estado Read Only. Data Item: Responsável, Marina Costa, com a ação Editar à direita"
    >
      <Scenarios className="w-80">
        <Scenario title="Input Read Only">
          <InputText
            className="w-80"
            label="Responsável"
            readOnly
            defaultValue="Marina Costa"
          />
        </Scenario>
        <Scenario title="Data Item">
          <Item
            label="Responsável"
            value="Marina Costa"
            actions={<Action icon={Edit02Icon} label="Editar" />}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Data Item ou Stats? ----------------------------------------------------------
// O Stats Medium (Heading/Large, os 24px do board).

export function StatsDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Data Item: Responsável, Marina Costa. Stats: Arquivos enviados, 1.248 em destaque, Últimos 30 dias"
    >
      <Scenarios className="w-80">
        <Scenario title="Data Item">
          <Item label="Responsável" value="Marina Costa" />
        </Scenario>
        <Scenario title="Stats">
          <Stats
            size="md"
            label="Arquivos enviados"
            value="1.248"
            description="Últimos 30 dias"
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function StatsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários trocados. Stats: Responsável, com o nome Marina Costa em destaque. Data Item: Arquivos enviados, 1.248, Últimos 30 dias, sem destaque"
    >
      <Scenarios className="w-80">
        <Scenario title="Stats">
          <Stats size="md" label="Responsável" value="Marina Costa" />
        </Scenario>
        <Scenario title="Data Item">
          <Item
            label="Arquivos enviados"
            value="1.248"
            helpText="Últimos 30 dias"
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}
