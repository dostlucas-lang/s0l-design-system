import { DropdownRadioGroup, DropdownRadioItem } from "@/components/ui/dropdown"
import { InputSelect, InputSelectItem } from "@/components/ui/input-select"
import { RadioButton, RadioGroup } from "@/components/ui/radio-button"

import { Example, Scenario } from "../layout/doc"
import { ContainerFrame, WidthMeasurement } from "../layout/schematic"
import { SelectWithMenu } from "./dropdown-content"
import { ERROR, Field, ForcedState, LABEL, VALUE } from "./input-select-content"

// Exemplos das regras de uso do Input Select. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Select (node 1346:3553), e DS APP (node
// 369:21238), boards da BMP adaptados ao DS, com conteúdo genérico
// (aprovado; veja `input-select-content.tsx`).

// Largura ---------------------------------------------------------------------
// Board IB node 1344:3245, APP node 2846:3066. O mínimo de 96px (o do APP e
// das cotas dos dois boards) é do componente (`min-w-24`). O campo de 96px não
// mostra o Button Clear, como no board: com ele, o valor não caberia. O Não
// fazer tira o mínimo por classe (`min-w-0`), com 80px, como no board. O
// contêiner pai tem 360px, com 20px de margem de cada lado, e as margens
// ficam por cima do campo, como no Input Number.

const PAGE_SIZE_LABEL = "Itens por pág."

function PageSize({ className }: { className: string }) {
  return (
    <InputSelect
      label={PAGE_SIZE_LABEL}
      defaultValue="10"
      clearable={false}
      className={className}
    >
      {["10", "25", "50"].map((size) => (
        <InputSelectItem key={size} value={size}>
          {size}
        </InputSelectItem>
      ))}
    </InputSelect>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura do Input Select. Máx: 100%: o Input Select Departamento ocupa toda a largura do contêiner pai, entre as margens marcadas. Mín: 96px: o Input Select Itens por página com 10"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máx: 100%" className="w-80" />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <Field className="relative w-full" />
          </ContainerFrame>
        </div>
        <div className="flex w-24 flex-col gap-4">
          <WidthMeasurement label="Mín: 96px" />
          <PageSize className="w-24" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de largura do Input Select. Mais de 100%: o Input Select Departamento, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 96px: o Input Select Itens por página com 80px, com o valor apertado"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          {/* A cota acompanha o campo: começa na margem esquerda e vai até
              onde ele passa do contêiner. */}
          <div className="w-90 pl-5">
            <WidthMeasurement label="> 100%" className="w-89" />
          </div>
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <Field className="relative w-89 shrink-0" />
          </ContainerFrame>
        </div>
        <div className="flex w-20 flex-col gap-4">
          <WidthMeasurement label="< 96px" />
          <PageSize className="w-20 min-w-0" />
        </div>
      </div>
    </Example>
  )
}

// Transbordo ------------------------------------------------------------------
// Board IB node 1346:3316, APP node 2846:2709. O Value trunca e o Text Help
// quebra linha no componente. Os erros do Não fazer, que o componente não
// comete sozinho, são montados por classes no Input Select real (a label
// numa linha só, o Value sem truncar, o Text Help truncado); a label em duas
// linhas é o que o componente faz com uma label longa. Um título roxo em cada
// cenário (no board, os quatro campos sem título).

// A label longa passa pouco do campo (cerca de 50px), para o cenário "Label
// maior que o campo" caber no box sem ser reduzido.
const LONG_LABEL = "Departamento responsável pela aprovação do pedido"
const LONG_VALUE = "Planejamento estratégico e novos negócios"
const LONG_HELP =
  "Departamento responsável pela aprovação e pelo acompanhamento do pedido"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Select Departamento com o valor ${LONG_VALUE} truncado com reticências numa linha e o Text Help ${LONG_HELP} em duas linhas`}
    >
      <Field defaultValue={LONG_VALUE} helpText={LONG_HELP} />
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Quatro erros de transbordo. Label em duas linhas: ${LONG_LABEL}. Label maior que o campo: a mesma label numa linha só, passando da borda direita do campo. Value em duas linhas: ${LONG_VALUE}. Text Help truncado: ${LONG_HELP}, cortado com reticências numa linha só`}
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Label em duas linhas">
          <Field label={LONG_LABEL} />
        </Scenario>
        <Scenario title="Label maior que o campo">
          <Field
            label={LONG_LABEL}
            className="[&_[data-slot=label]_label]:whitespace-nowrap"
          />
        </Scenario>
        <Scenario title="Value com quebra de linha">
          <Field
            defaultValue={LONG_VALUE}
            className="[&_[data-slot=input-select-value]]:whitespace-normal"
          />
        </Scenario>
        <Scenario title="Text Help truncado">
          <Field
            helpText={LONG_HELP}
            className="[&_[data-slot=input-help]]:truncate"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Label -----------------------------------------------------------------------
// Board IB node 1346:3363, APP node 2846:2944. No Cuidado, o campo de 96px
// (o mínimo) sem label, com o texto "itens por página" ao lado, 16px depois
// dele, como no board.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Select com a label ${LABEL} acima do campo e o valor ${VALUE}`}
    >
      <Field />
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Input Select sem label com o valor 10, seguido do texto itens por página"
    >
      <div className="flex w-max items-center gap-4">
        <InputSelect
          aria-label="Itens por página"
          defaultValue="10"
          clearable={false}
          className="w-24"
        >
          {["10", "25", "50"].map((size) => (
            <InputSelectItem key={size} value={size}>
              {size}
            </InputSelectItem>
          ))}
        </InputSelect>
        <span aria-hidden className="text-body-medium text-text-primary">
          itens por página
        </span>
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Select sem label, só o campo com o valor ${VALUE}`}
    >
      <Field label={undefined} aria-label={LABEL} />
    </Example>
  )
}

// Mensagem de erro ------------------------------------------------------------
// Board IB node 1346:3430, APP node 2846:2867. Os dois campos vazios, como no
// board APP; as mensagens são as do board, com ponto no fim.

export function ErrorDoExample() {
  return (
    <Example
      kind="do"
      label={`Input Select ${LABEL} vazio, com erro: ${ERROR}`}
    >
      <Field defaultValue={null} error={ERROR} />
    </Example>
  )
}

export function ErrorDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input Select ${LABEL} vazio, com a mensagem de erro genérica Erro desconhecido`}
    >
      <Field defaultValue={null} error="Erro desconhecido" />
    </Example>
  )
}

// Input Select ou Radio Button/Checkbox? ---------------------------------------
// Board IB node 1346:3489, APP node 2846:3239. O Radio Button real, com o
// grupo na horizontal, e o Input Select real no Active (`ForcedState`), com a
// cópia parada do Dropdown aberta embaixo (`SelectWithMenu`, do Dropdown).
// O Dropdown só com as opções, numa seção, sem as divisões do board APP.
// Conteúdo genérico (aprovado): "Tipo de aprovação" → "Formato do
// arquivo"; "Banco destinatário" e os bancos → "País" e oito países (mais de 6, a
// regra do tópico).

const FORMAT_LABEL = "Formato do arquivo"
const formats = ["PDF", "Planilha"]
const countries = [
  "Brasil",
  "Argentina",
  "Chile",
  "Colômbia",
  "México",
  "Peru",
  "Portugal",
  "Uruguai",
]

/** O Input Select aberto, com uma opção marcada (também no Radio Button). */
export function OpenSelect({
  label,
  value,
  options,
}: {
  label: string
  value: string
  options: string[]
}) {
  return (
    <ForcedState state="active">
      <SelectWithMenu
        label={label}
        placeholder="Selecione"
        value={value}
        width="w-70"
      >
        <DropdownRadioGroup value={value}>
          {options.map((option) => (
            <DropdownRadioItem key={option} value={option}>
              {option}
            </DropdownRadioItem>
          ))}
        </DropdownRadioGroup>
      </SelectWithMenu>
    </ForcedState>
  )
}

export function CompareDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois cenários. Radio Button/Checkbox: o grupo ${FORMAT_LABEL} com duas opções, PDF, marcada, e Planilha. Input Select: País, com Brasil, aberto com o Dropdown de oito opções, ${countries.join(", ")}`}
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Radio Button/Checkbox">
          <RadioGroup
            label={FORMAT_LABEL}
            defaultValue="PDF"
            direction="horizontal"
          >
            {formats.map((format) => (
              <RadioButton key={format} value={format} label={format} />
            ))}
          </RadioGroup>
        </Scenario>
        <Scenario title="Input Select">
          <OpenSelect label="País" value="Brasil" options={countries} />
        </Scenario>
      </div>
    </Example>
  )
}

export function CompareCautionExample() {
  return (
    <Example
      kind="caution"
      label={`Input Select ${FORMAT_LABEL}, com PDF, aberto com o Dropdown de duas opções, PDF e Planilha`}
    >
      <OpenSelect label={FORMAT_LABEL} value="PDF" options={formats} />
    </Example>
  )
}
