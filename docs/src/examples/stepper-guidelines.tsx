import type { ReactNode } from "react"

import { ProgressBar } from "@/components/ui/progress-bar"
import { Stepper } from "@/components/ui/stepper"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { PartTip, WidthMeasurement } from "../layout/schematic"
import { describedSteps, SkippedStepper, steps } from "./stepper-content"

// Regras de uso do Stepper. Figma: Documentações DS IB (Rascunho), node
// 891:8594, e Documentações DS APP (Rascunho), node 2405:19247.

// Progressão entre etapas (node 891:7930) -------------------------------------
// O IB mostra o Horizontal; o APP, o Vertical e o Simple (que ele chama de
// Horizontal).

export function ProgressionDoExample() {
  return (
    <Example
      kind="do"
      label="Stepper na etapa 2 de 3, com a etapa Detalhes concluída, a Equipe ativa e a Revisão ainda não iniciada, nos tipos Horizontal, Vertical e Simple. No Simple, as duas primeiras barras estão preenchidas"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Horizontal">
          <Stepper steps={steps} currentStep={2} />
        </Scenario>
        <Scenario title="Vertical">
          <Stepper type="vertical" steps={describedSteps} currentStep={2} />
        </Scenario>
        <Scenario title="Simple">
          <Stepper type="simple" steps={3} currentStep={2} />
        </Scenario>
      </div>
    </Example>
  )
}

// No Simple, a primeira barra perde o preenchimento por classe.
const SKIPPED_BAR =
  "[&_[data-slot=stepper-bar]:first-child]:bg-background-disabled-strong"

export function ProgressionDontExample() {
  return (
    <Example
      kind="dont"
      label="Stepper na etapa 2 de 3 sem a primeira concluída: a etapa Detalhes não iniciada, a Equipe ativa e a Revisão não iniciada, nos tipos Horizontal, Vertical e Simple. No Simple, só a segunda barra está preenchida"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Horizontal">
          <SkippedStepper steps={steps} />
        </Scenario>
        <Scenario title="Vertical">
          <SkippedStepper type="vertical" steps={describedSteps} />
        </Scenario>
        <Scenario title="Simple">
          <Stepper
            type="simple"
            steps={3}
            currentStep={2}
            className={SKIPPED_BAR}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Largura e transbordo da label (node 891:8196) -------------------------------
// O limite de 200px, as 2 linhas e a truncagem são do componente, que mostra o
// texto inteiro no tooltip do navegador (`title`), desenhado aqui com um
// Tooltip parado. O Não fazer tira cada regra por classe. A label curta do
// Fazer não está no board, só no texto.

const LONG_LABEL =
  "Envio de todos os documentos obrigatórios para validação do cadastro"

/** Uma etapa com a label longa: 24px do Indicator, 12px de espaço e a label. */
function LongLabelStep({ className }: { className?: string }) {
  return (
    <Stepper
      steps={[{ label: LONG_LABEL }]}
      currentStep={1}
      className={className}
    />
  )
}

/** A etapa com a mão parada sobre a label. */
function HoveredLongLabelStep() {
  return (
    <div className="relative">
      <LongLabelStep />
      <Cursor className="absolute top-7 left-34" />
    </div>
  )
}

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Label curta: a etapa Detalhes. Label longa: a etapa ${LONG_LABEL}, em duas linhas e cortada com reticências, com o cursor sobre ela, o texto inteiro num Tooltip e a medida Máx: 200px`}
    >
      <div className="flex w-59 flex-col gap-10">
        <Scenario title="Label curta">
          <Stepper steps={[{ label: "Detalhes" }]} currentStep={1} />
        </Scenario>
        <Scenario title="Label longa">
          <div className="flex flex-col gap-4">
            {/* pt-20: o Tooltip de três linhas e os 16px até a label. */}
            <PartTip
              selector="[data-slot=stepper-label]"
              tip={LONG_LABEL}
              className="pt-20"
            >
              <HoveredLongLabelStep />
            </PartTip>
            <WidthMeasurement
              label="Máx: 200px"
              labelBelow
              className="ml-9 w-50"
            />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Três erros com a etapa ${LONG_LABEL}. Largura acima da máxima: a label com mais de 200px. Mais de 2 linhas: a label inteira, em três linhas. Sem alternativa: a label cortada com reticências, com o cursor sobre ela e sem Tooltip`}
    >
      <div className="flex w-69 flex-col gap-10">
        <Scenario title="Largura acima da máxima">
          <div className="flex flex-col gap-4">
            <WidthMeasurement label="> 200px" className="ml-9 w-60" />
            <LongLabelStep className="[&_[data-slot=stepper-label]]:max-w-60" />
          </div>
        </Scenario>
        <Scenario title="Mais de 2 linhas">
          <LongLabelStep className="[&_[data-slot=stepper-label]]:line-clamp-none" />
        </Scenario>
        <Scenario title="Sem alternativa">
          <HoveredLongLabelStep />
        </Scenario>
      </div>
    </Example>
  )
}

// Escrita (board do APP) ------------------------------------------------------
// O board mostra uma etapa só em cada box; aqui cada regra tem um exemplo.

export function WritingDoExample() {
  return (
    <Example
      kind="do"
      label="Substantivos: as etapas Detalhes, Equipe e Revisão, cada uma com uma descrição que quebra em duas linhas. Verbos: as etapas Definir, Convidar e Publicar"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Substantivos">
          <Stepper type="vertical" steps={describedSteps} currentStep={1} />
        </Scenario>
        <Scenario title="Verbos">
          <Stepper
            type="vertical"
            steps={[
              { label: "Definir" },
              { label: "Convidar" },
              { label: "Publicar" },
            ]}
            currentStep={1}
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function WritingCautionExample() {
  return (
    <Example
      kind="caution"
      label="Labels longas. Quebra de linha: a etapa Documentos obrigatórios do cadastro, em duas linhas, no Horizontal. Truncagem: a etapa Envio de todos os documentos obrigatórios, em duas linhas e cortada com reticências, no Vertical"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Quebra de linha">
          <Stepper
            steps={[{ label: "Documentos obrigatórios do cadastro" }]}
            currentStep={1}
          />
        </Scenario>
        <Scenario title="Truncagem">
          <Stepper
            type="vertical"
            steps={[
              {
                label: `${LONG_LABEL} da empresa e de cada responsável`,
                description: "Envie um arquivo por vez.",
              },
            ]}
            currentStep={1}
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function WritingDontExample() {
  return (
    <Example
      kind="dont"
      label="Substantivos e ações misturados: as etapas Detalhes, Convidar equipe e Revisão. Instrução na label: a etapa Preencha o nome e o prazo. Description truncada: a etapa Equipe, com a descrição cortada com reticências"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Substantivos e ações misturados">
          <Stepper
            type="vertical"
            steps={[
              { label: "Detalhes" },
              { label: "Convidar equipe" },
              { label: "Revisão" },
            ]}
            currentStep={1}
          />
        </Scenario>
        <Scenario title="Instrução na label">
          <Stepper
            type="vertical"
            steps={[{ label: "Preencha o nome e o prazo" }]}
            currentStep={1}
          />
        </Scenario>
        {/* O componente quebra a description; a truncagem é por classe. */}
        <Scenario title="Description truncada">
          <Stepper
            type="vertical"
            steps={[describedSteps[1]]}
            currentStep={1}
            className="[&_[data-slot=stepper-description]]:truncate"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo de steps (node 891:8291) -----------------------------------------
// O board mostra a rolagem horizontal; a regra passou a ser trocar de tipo
// (decisão da pessoa), e o exemplo mostra os dois tipos na mesma tela.

/** Uma área de 360px, com o fundo da página e 24px de margem, como no board. */
function NarrowScreen({ children }: { children: ReactNode }) {
  return <div className="w-90 bg-background-primary p-6">{children}</div>
}

export function StepsOverflowDoExample() {
  return (
    <Example
      kind="do"
      label="O mesmo fluxo numa tela estreita, na etapa 2 de 3. Simple: três barras e o texto Etapa 2 de 3. Vertical: as etapas Detalhes, Equipe e Revisão em coluna"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Simple">
          <NarrowScreen>
            <Stepper type="simple" steps={3} currentStep={2} />
          </NarrowScreen>
        </Scenario>
        <Scenario title="Vertical">
          <NarrowScreen>
            <Stepper type="vertical" steps={steps} currentStep={2} />
          </NarrowScreen>
        </Scenario>
      </div>
    </Example>
  )
}

export function StepsOverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Stepper Horizontal numa tela estreita, quebrado em duas linhas: Detalhes e Equipe na primeira e Revisão sozinha na segunda"
    >
      <NarrowScreen>
        {/* O componente não quebra linha; aqui, por classe. */}
        <Stepper steps={steps} currentStep={2} className="flex-wrap" />
      </NarrowScreen>
    </Example>
  )
}

// Stepper ou Tabs? (node 891:8049) --------------------------------------------
// Conta, Extrato e Cartões viraram as seções de um projeto.

const sections = ["Resumo", "Arquivos", "Atividade"]

function ExampleTabs({ labels, active }: { labels: string[]; active: number }) {
  return (
    <Tabs value={active}>
      <TabsList>
        {labels.map((label, index) => (
          <TabsTrigger key={label} value={index}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

export function TabsDoExample() {
  return (
    <Example
      kind="do"
      label="Stepper: as etapas Detalhes, concluída, Equipe, ativa, e Revisão, não iniciada. Tabs: as seções Resumo, ativa, Arquivos e Atividade"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Stepper">
          <Stepper steps={steps} currentStep={2} />
        </Scenario>
        <Scenario title="Tabs">
          <ExampleTabs labels={sections} active={0} />
        </Scenario>
      </div>
    </Example>
  )
}

export function TabsDontExample() {
  return (
    <Example
      kind="dont"
      label="Stepper usado como Tabs: as seções Resumo, Arquivos e Atividade como etapas, com a segunda ativa e nenhuma concluída. Tabs usadas como Stepper: as etapas 1. Detalhes, 2. Equipe, ativa, e 3. Revisão como abas"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Stepper usado como Tabs">
          <SkippedStepper steps={sections.map((label) => ({ label }))} />
        </Scenario>
        <Scenario title="Tabs usadas como Stepper">
          <ExampleTabs
            labels={["1. Detalhes", "2. Equipe", "3. Revisão"]}
            active={1}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Stepper ou Progress Bar? (node 891:8446) ------------------------------------

export function ProgressBarDoExample() {
  return (
    <Example
      kind="do"
      label="Stepper: as etapas Detalhes, concluída, Equipe, ativa, e Revisão, não iniciada. Progress Bar: Enviando arquivos, com a barra na metade e o valor 50%"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Stepper">
          <Stepper steps={steps} currentStep={2} />
        </Scenario>
        <Scenario title="Progress Bar">
          <ProgressBar
            value={50}
            labelLeft="Enviando arquivos…"
            labelRight="50%"
          />
        </Scenario>
      </div>
    </Example>
  )
}

const manySteps = [
  "Detalhes",
  "Objetivo",
  "Prazo",
  "Orçamento",
  "Equipe",
  "Papéis",
  "Arquivos",
  "Integrações",
  "Permissões",
  "Revisão",
].map((label) => ({ label }))

export function ProgressBarDontExample() {
  return (
    <Example
      kind="dont"
      label="Stepper usado como Progress Bar: um Stepper Horizontal de dez etapas que não cabe na tela, mostrando só o fim, com a etapa 9, Permissões, ativa e a 10, Revisão. Progress Bar usada como Stepper: a barra com os textos Etapa 2 de 3 e Equipe, sem mostrar as outras etapas"
    >
      <div className="flex w-100 flex-col gap-10">
        <Scenario title="Stepper usado como Progress Bar">
          {/* Só o fim aparece, cortado à esquerda, como no board. */}
          <div className="flex justify-end overflow-hidden">
            <Stepper
              steps={manySteps}
              currentStep={9}
              className="w-max shrink-0"
            />
          </div>
        </Scenario>
        <Scenario title="Progress Bar usada como Stepper">
          <ProgressBar
            value={66}
            labelLeft="Etapa 2 de 3"
            labelRight="Equipe"
          />
        </Scenario>
      </div>
    </Example>
  )
}
