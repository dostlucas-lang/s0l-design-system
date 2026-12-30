import type { ReactNode } from "react"

import { Stepper } from "@/components/ui/stepper"
import { TabsContent } from "@/components/ui/tabs"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { PartTip, WidthMeasurement } from "../layout/schematic"
import { SwipeLoop } from "../layout/swipe-loop"
import { SkippedStepper, steps } from "./stepper-content"
import {
  DemoTabs,
  manySections,
  sections,
  sectionsWithIcon,
} from "./tabs-content"

// Regras de uso das Tabs. Figma: Documentações DS IB (Rascunho), node
// 62:45648, e Documentações DS APP (Rascunho), node 2240:2264.

// Largura (node 427:46920) ----------------------------------------------------
// Os 200px e a truncagem são do componente, que mostra o texto inteiro no
// tooltip do navegador (`title`), desenhado aqui com um Tooltip parado. O Não
// fazer tira cada regra por classe; no board ele só tem a quebra de linha. Duas
// abas, e não três, para a aba de mais de 200px caber no box.

const LONG_LABEL = "Histórico de envios e assinaturas"
const longTabs = [{ label: "Resumo" }, { label: LONG_LABEL }]

/** As abas com a mão parada sobre a label longa. */
function HoveredLongTabs() {
  return (
    <div className="relative w-fit">
      <DemoTabs tabs={longTabs} />
      <Cursor className="absolute top-7 right-20" />
    </div>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label={`Tabs com uma label curta, Resumo, e uma longa, ${LONG_LABEL}, cortada com reticências, com o cursor sobre ela, o texto inteiro num Tooltip e a medida Máx: 200px`}
    >
      <div className="flex w-fit flex-col gap-4">
        {/* pt-12: o Tooltip de uma linha e os 16px até a label. */}
        <PartTip
          selector="[data-slot=tabs-trigger]:last-child [data-slot=tabs-trigger-label]"
          tip={LONG_LABEL}
          className="pt-12"
        >
          <HoveredLongTabs />
        </PartTip>
        <WidthMeasurement
          label="Máx: 200px"
          labelBelow
          className="ml-auto w-50"
        />
      </div>
    </Example>
  )
}

const LAST_TAB = {
  wrap: "[&>:last-child_[data-slot=tabs-trigger-label]]:whitespace-normal [&>:last-child]:text-left",
  wide: "[&>:last-child]:max-w-none",
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label={`Três erros com a aba ${LONG_LABEL}. Quebra de linha: a label em duas linhas. Largura acima da máxima: a label inteira numa linha, com mais de 200px. Sem alternativa: a label cortada com reticências, com o cursor sobre ela e sem Tooltip`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Quebra de linha">
          <DemoTabs tabs={longTabs} listClassName={LAST_TAB.wrap} />
        </Scenario>
        <Scenario title="Largura acima da máxima">
          <div className="flex w-fit flex-col gap-4">
            <DemoTabs tabs={longTabs} listClassName={LAST_TAB.wide} />
            <WidthMeasurement
              label="> 200px"
              labelBelow
              // A largura desta aba: a label inteira e os 32px de espaço.
              className="ml-auto w-[261px]"
            />
          </div>
        </Scenario>
        <Scenario title="Sem alternativa">
          <HoveredLongTabs />
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo (node 427:46896) -------------------------------------------------
// O fluxo do board (a mão e, embaixo, as abas roladas) virou animação. A barra
// de rolagem do componente fica escondida: num celular ela só aparece por cima
// do conteúdo, e o gesto já mostra a rolagem.

const NO_SCROLLBAR = "[&_[data-slot=tabs-scroll]]:[scrollbar-width:none]"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Tabs com cinco abas numa tela estreita: Resumo, ativa, Arquivos, Atividade, Comentários e Configurações. O dedo arrasta as abas para a esquerda até mostrar a última e depois volta ao começo"
    >
      <SwipeLoop row="[data-slot=tabs-scroll]">
        <DemoTabs tabs={manySections} className={NO_SCROLLBAR} />
      </SwipeLoop>
    </Example>
  )
}

/** Uma área de 360px com o fundo da página, como a do `SwipeLoop`. */
function NarrowScreen({ children }: { children: ReactNode }) {
  return <div className="w-90 bg-background-primary p-5">{children}</div>
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros com as mesmas cinco abas na tela estreita. Quebra de linha: Comentários e Configurações numa segunda linha. Reduzir para caber: as cinco abas estreitas, com as labels cortadas com reticências"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Quebra de linha">
          <NarrowScreen>
            <DemoTabs tabs={manySections} listClassName="w-full flex-wrap" />
          </NarrowScreen>
        </Scenario>
        <Scenario title="Reduzir para caber">
          <NarrowScreen>
            <DemoTabs
              tabs={manySections}
              listClassName="w-full *:min-w-0 *:flex-1"
            />
          </NarrowScreen>
        </Scenario>
      </div>
    </Example>
  )
}

// Uso de ícone (node 427:46971) -----------------------------------------------
// O "ou" do board virou um título para cada cenário.

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="As abas Resumo, ativa, Arquivos e Atividade em dois grupos. Sem ícone: só as labels. Com ícone: um ícone antes de cada label, um painel, um arquivo e um relógio"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Sem ícone">
          <DemoTabs tabs={sections} />
        </Scenario>
        <Scenario title="Com ícone">
          <DemoTabs tabs={sectionsWithIcon} />
        </Scenario>
      </div>
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="As abas Resumo, ativa e sem ícone, Arquivos e Atividade, as duas com ícone, no mesmo grupo"
    >
      <DemoTabs tabs={[sections[0], ...sectionsWithIcon.slice(1)]} />
    </Example>
  )
}

// Aninhamento (node 427:46989) ------------------------------------------------
// O segundo nível fica na área de conteúdo da aba ativa, alinhado à esquerda,
// com os 16px do componente (no board, centralizado e a 24px).

const files = [{ label: "Recentes" }, { label: "Compartilhados" }]

export function NestingDoExample() {
  return (
    <Example
      kind="do"
      label="Tabs Primary com Resumo, Arquivos, ativa, e Atividade. Embaixo, dentro de Arquivos, Tabs Secondary com Recentes, ativa, e Compartilhados"
    >
      <DemoTabs tabs={sections} active={1}>
        <TabsContent value={1}>
          <DemoTabs tabs={files} level="secondary" />
        </TabsContent>
      </DemoTabs>
    </Example>
  )
}

export function NestingDontExample() {
  return (
    <Example
      kind="dont"
      label="As mesmas Tabs, com o segundo nível, Recentes e Compartilhados, também em Primary, igual ao primeiro"
    >
      <DemoTabs tabs={sections} active={1}>
        <TabsContent value={1}>
          <DemoTabs tabs={files} />
        </TabsContent>
      </DemoTabs>
    </Example>
  )
}

// Tabs ou Stepper? (node 427:47009) -------------------------------------------
// O mesmo conteúdo de "Stepper ou Tabs?", com as Tabs primeiro. O board só
// mostra as Tabs numeradas no Não fazer; o Stepper sem ordem foi acrescentado, e
// a terceira aba está desabilitada para mostrar a dependência entre as etapas.

export function StepperDoExample() {
  return (
    <Example
      kind="do"
      label="Tabs: as seções Resumo, ativa, Arquivos e Atividade. Stepper: as etapas Detalhes, concluída, Equipe, ativa, e Revisão, não iniciada"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Tabs">
          <DemoTabs tabs={sections} />
        </Scenario>
        <Scenario title="Stepper">
          <Stepper steps={steps} currentStep={2} />
        </Scenario>
      </div>
    </Example>
  )
}

export function StepperDontExample() {
  return (
    <Example
      kind="dont"
      label="Tabs usadas como Stepper: as etapas 1. Detalhes, 2. Equipe, ativa, e 3. Revisão, desabilitada, como abas. Stepper usado como Tabs: as seções Resumo, Arquivos e Atividade como etapas, com a segunda ativa e nenhuma concluída"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Tabs usadas como Stepper">
          <DemoTabs
            tabs={[
              { label: "1. Detalhes" },
              { label: "2. Equipe" },
              { label: "3. Revisão", disabled: true },
            ]}
            active={1}
          />
        </Scenario>
        <Scenario title="Stepper usado como Tabs">
          <SkippedStepper steps={sections} />
        </Scenario>
      </div>
    </Example>
  )
}
