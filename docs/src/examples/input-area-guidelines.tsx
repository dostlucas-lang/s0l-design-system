import type { ReactNode } from "react"

import { InputArea } from "@/components/ui/input-area"
import { InputText } from "@/components/ui/input-text"

import { AnnotationLabel, Example } from "../layout/doc"
import { ContainerFrame, WidthMeasurement } from "../layout/schematic"
import {
  Field,
  FieldWithTip,
  LONG_VALUE,
  REMAINING,
  TIP,
  VALUE,
} from "./input-area-content"
import { ResizeDemo } from "./input-area-resize-demo"

// Exemplos das regras de uso do Input Area. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Area (node 406:10009). Conteúdo genérico no
// lugar da cobrança e do NDA do board (ver input-area-content.tsx).

/** Um cenário com título roxo: 24px do título ao cenário. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Largura -------------------------------------------------------------------
// Board node 406:10010. O texto diz 140px de mínimo, e a cota do board diz
// 220px: segue o texto. O mínimo é do componente (`min-w-35`); o Não fazer
// tira o mínimo por classe (`min-w-0`), como quem o sobrescrevesse. O
// contêiner pai tem 360px, com 20px de margem de cada lado (no board, 368px
// e 24px), para caber no box sem reduzir. O mínimo usa um texto curto: o
// resumo inteiro passaria do limite de altura numa coluna tão estreita. As
// margens e as bordas do contêiner ficam por cima do campo, como no board.

const SHORT_VALUE = "Resumo de agosto"

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura do Input Area Descrição. Máx: 100%, ocupando toda a largura do contêiner pai, entre as margens marcadas. Mín: 140px"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máx: 100%" className="w-80" />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <Field defaultValue={VALUE} className="relative w-full" />
          </ContainerFrame>
        </div>
        <div className="flex w-35 flex-col gap-4">
          <WidthMeasurement label="Mín: 140px" />
          <Field defaultValue={SHORT_VALUE} className="w-35" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de largura do Input Area Descrição. Mais de 100%: o campo, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 140px: o campo com 112px, com o texto apertado"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          {/* A cota acompanha o campo: começa na margem esquerda e vai até
              onde ele passa do contêiner. */}
          <div className="w-90 pl-5">
            <WidthMeasurement label="> 100%" className="w-89" />
          </div>
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <Field defaultValue={VALUE} className="relative w-89 shrink-0" />
          </ContainerFrame>
        </div>
        <div className="flex w-28 flex-col gap-4">
          <WidthMeasurement label="< 140px" />
          <Field defaultValue={SHORT_VALUE} className="w-28 min-w-0" />
        </div>
      </div>
    </Example>
  )
}

// Transbordo de Value -------------------------------------------------------
// Board node 406:10039. O Fazer é a animação do Resize Handle
// (input-area-resize-demo.tsx). No Não fazer, o texto truncado é montado no
// próprio valor (o componente quebra linha e rola), e o segundo campo tira a
// rolagem por estilo e o Resize Handle pela prop `resizable`.

export function ValueOverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Animação do Input Area Descrição com um texto longo: o campo para nos 152px de altura, com a barra de rolagem; um toque arrasta o Resize Handle para baixo, e o campo se abre até mostrar o texto inteiro; depois o gesto contrário volta o campo aos 152px"
    >
      <ResizeDemo />
    </Example>
  )
}

export function ValueOverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros com um texto longo no Input Area Descrição. Value truncado: o texto cortado com reticências depois de duas linhas. Sem rolagem e sem Resize Handle: o texto cortado no meio de uma linha, sem a barra de rolagem e sem o Resize Handle"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Value truncado">
          <Field defaultValue={`${LONG_VALUE.slice(0, 62)}…`} />
        </Scenario>
        <Scenario title="Sem rolagem e sem Resize Handle">
          <Field
            defaultValue={LONG_VALUE}
            resizable={false}
            style={{ overflow: "hidden" }}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo de Label e Text Help -------------------------------------------
// Board node 406:10061. Os textos do board (o documento e a assinatura
// eletrônica) já são genéricos e ficam como estão. O Não fazer tem 360px,
// como no board; a truncagem é montada por classes (o componente quebra
// linha).

const HELP =
  "Essa descrição será utilizada para identificar o documento na plataforma e pode ser visualizada posteriormente em relatórios e histórico."
const LONG_LABEL =
  "Descrição detalhada do documento que será enviado para assinatura eletrônica"

export function LabelOverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Area Descrição com o Text Help em três linhas: ${HELP}`}
    >
      <Field defaultValue={VALUE} helpText={HELP} />
    </Example>
  )
}

export function LabelOverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros de transbordo. Label em duas linhas: ${LONG_LABEL}. Label e Text Help truncados: os dois cortados com reticências numa linha só`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Label em duas linhas">
          <InputArea label={LONG_LABEL} defaultValue={VALUE} className="w-90" />
        </Scenario>
        <Scenario title="Label e Text Help truncados">
          <InputArea
            label={LONG_LABEL}
            defaultValue={VALUE}
            helpText={HELP}
            className="w-90 [&_[data-slot=input-help]]:truncate [&_[data-slot=label]_label]:min-w-0 [&_[data-slot=label]_label]:truncate"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Label ---------------------------------------------------------------------
// Board node 406:10078.

export function LabelDoExample() {
  return (
    <Example kind="do" label="Input Area com a label Descrição acima do campo">
      <Field defaultValue={VALUE} />
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example kind="dont" label="Input Area sem label, só o campo com o texto">
      <InputArea defaultValue={VALUE} className="w-70" />
    </Example>
  )
}

// Mensagem de erro ----------------------------------------------------------
// Board node 406:10093. A mensagem do Fazer é a do board, com ponto no fim.

const OVER_LIMIT =
  "Resumo das entregas da equipe em agosto, com os prazos cumpridos e os próximos passos de cada projeto."

export function ErrorDoExample() {
  return (
    <Example
      kind="do"
      label="Input Area Descrição com erro: -20 caracteres. Você excedeu o limite de caracteres."
    >
      <Field
        defaultValue={OVER_LIMIT}
        error="-20 caracteres. Você excedeu o limite de caracteres."
      />
    </Example>
  )
}

export function ErrorDontExample() {
  return (
    <Example
      kind="dont"
      label="Input Area Descrição com a mensagem de erro genérica Erro desconhecido"
    >
      <Field defaultValue={OVER_LIMIT} error="Erro desconhecido" />
    </Example>
  )
}

// Icon Help ou Text Help? ---------------------------------------------------
// Board node 406:10108. O Tooltip aberto é uma cópia parada (`FieldWithTip`).
// No board, os dois Não fazer repetem a mesma mensagem no Icon Help e no
// Text Help; aqui o primeiro mostra a outra regra: a contagem de caracteres
// só no Icon Help.

export function HelpDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Input Area Descrição. Icon Help: o Tooltip aberto com uma informação adicional, ${TIP} Text Help: ${REMAINING}, sempre visível abaixo do campo`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Icon Help">
          <FieldWithTip tip={TIP} defaultValue={VALUE} />
        </Scenario>
        <Scenario title="Text Help">
          <Field defaultValue={VALUE} helpText={REMAINING} />
        </Scenario>
      </div>
    </Example>
  )
}

export function HelpDontExample() {
  return (
    <Example
      kind="dont"
      label={`Dois erros com o Icon Help no Input Area Descrição. Informação essencial no Icon Help: ${REMAINING} só no Tooltip. Mensagem repetida: ${TIP} no Tooltip e no Text Help`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Informação essencial no Icon Help">
          <FieldWithTip tip={REMAINING} defaultValue={VALUE} />
        </Scenario>
        <Scenario title="Mensagem repetida">
          <FieldWithTip tip={TIP} defaultValue={VALUE} helpText={TIP} />
        </Scenario>
      </div>
    </Example>
  )
}

// Input Text ou Input Area? -------------------------------------------------
// Board node 406:10133 ("Input Field ou Input Area?": o Input Field do board
// é o Input Text do DS). Os dois com 320px, como no board. No Não fazer, o
// Input Text trunca o texto longo, como o componente faz.

const PROJECT = { label: "Nome do projeto", value: "Site novo" }

export function TextOrAreaDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Area Descrição com um texto de quatro linhas e Input Text ${PROJECT.label} com ${PROJECT.value}`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Input Area">
          <Field defaultValue={OVER_LIMIT} className="w-80" />
        </Scenario>
        <Scenario title="Input Text">
          <InputText
            label={PROJECT.label}
            defaultValue={PROJECT.value}
            className="w-80"
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function TextOrAreaDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Area ${PROJECT.label} com uma palavra só, ${PROJECT.value}, e Input Text Descrição com o texto longo cortado numa linha`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Input Area">
          <InputArea
            label={PROJECT.label}
            defaultValue={PROJECT.value}
            className="w-80"
          />
        </Scenario>
        <Scenario title="Input Text">
          <InputText
            label="Descrição"
            defaultValue={OVER_LIMIT}
            className="w-80"
          />
        </Scenario>
      </div>
    </Example>
  )
}
