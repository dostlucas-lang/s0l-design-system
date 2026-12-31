import { useId, type ReactNode } from "react"

import { DropdownRadioGroup, DropdownRadioItem } from "@/components/ui/dropdown"
import { InputNumber } from "@/components/ui/input-number"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { AnnotationLabel, Example } from "../layout/doc"
import { ContainerFrame, WidthMeasurement } from "../layout/schematic"
import { SelectWithMenu } from "./dropdown-content"
import { Field, LABEL, VALUE } from "./input-number-content"

// Exemplos das regras de uso do Input Number. Figma: Documentações DS IB
// (Rascunho), seção Doc Input Number (node 406:13684), board da BMP
// adaptado ao DS. Conteúdo genérico no lugar dos termos bancários do
// board (aprovado):
// - "Parcelas" → "Participantes" (Slider) e "Quantidade" (Table);
// - "Percentual da entrada" → "Volume";
// - "Valor da parcela" → "Orçamento".

/** Um cenário com título roxo: 24px do título ao cenário. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Largura ---------------------------------------------------------------------
// Board node 427:37025. O board tem dois mínimos (132px no Small, 180px no
// Medium); o DS tem um tamanho só, o do Small (a label fora do campo de
// 40px), e o mínimo de 132px é do componente (`min-w-33`). O Não fazer tira
// o mínimo por classe (`min-w-0`), com 112px, como no board. O contêiner pai
// tem 360px, com 20px de margem de cada lado (no board, 368px e 24px), e as
// margens ficam por cima do campo, como no Input Area.

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura do Input Number Quantidade. Máx: 100%, ocupando toda a largura do contêiner pai, entre as margens marcadas. Mín: 132px"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máx: 100%" className="w-80" />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <Field className="relative w-full" />
          </ContainerFrame>
        </div>
        <div className="flex w-33 flex-col gap-4">
          <WidthMeasurement label="Mín: 132px" />
          <Field className="w-33" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de largura do Input Number Quantidade. Mais de 100%: o campo, com a cota > 100% em toda a largura dele, passa da margem direita do contêiner pai. Menor que 132px: o campo com 112px, com o valor apertado entre a borda e os botões"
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
        <div className="flex w-28 flex-col gap-4">
          <WidthMeasurement label="< 132px" />
          <Field className="w-28 min-w-0" />
        </div>
      </div>
    </Example>
  )
}

// Label -----------------------------------------------------------------------
// Board node 427:37066. O Cuidado é uma coluna de uma Table real, com o
// título "Quantidade" (no board, "Parcelas") e um Input Number sem label em
// cada linha: o título da coluna dá o contexto. A coluna tem 156px, como no
// board: o campo fica com o mínimo de 132px.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Input Number com a label Quantidade acima do campo e o valor 3"
    >
      <Field />
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Coluna Quantidade de uma tabela com três linhas, cada uma com um Input Number sem label e o valor 3"
    >
      {/* O contêiner da Table ocupa a largura do pai: o bloco de 156px
          deixa a coluna no centro do box. */}
      <div className="w-39">
        <Table caption="Quantidade por item">
          <TableHeader>
            <TableRow>
              <TableHead>{LABEL}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3].map((row) => (
              <TableRow key={row}>
                <TableCell type="input-text">
                  <InputNumber
                    aria-label={LABEL}
                    defaultValue={VALUE}
                    className="w-33"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Example>
  )
}

// Mensagem de erro ------------------------------------------------------------
// Board node 427:36952. As mensagens são as do board, com ponto no fim.

export function ErrorDoExample() {
  return (
    <Example
      kind="do"
      label="Input Number Quantidade vazio, com erro: Defina um valor."
    >
      <Field defaultValue={undefined} error="Defina um valor." />
    </Example>
  )
}

export function ErrorDontExample() {
  return (
    <Example
      kind="dont"
      label="Input Number Quantidade com o valor 1 e a mensagem de erro genérica Erro desconhecido"
    >
      <Field defaultValue={1} error="Erro desconhecido" />
    </Example>
  )
}

// Input Number ou Slider? -----------------------------------------------------
// Board node 440:18980. O Slider do DS não tem label: o exemplo põe a Label
// do DS acima dele, com o mesmo espaço da label de um campo (8px), e a
// escala só com o mínimo e o máximo, como no board. O balão com o valor
// sobre o handle, do board, não existe no Slider do DS.

function LabeledSlider({
  label,
  value,
  max,
}: {
  label: string
  value: number
  max: number
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <Label id={id} label={label} />
      <Slider
        defaultValue={value}
        max={max}
        scale={[0, max]}
        aria-labelledby={id}
      />
    </div>
  )
}

export function SliderDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Input Number: Participantes, com o valor exato 12. Slider: Volume, em 50, numa escala de 0 a 100"
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Input Number">
          <InputNumber label="Participantes" defaultValue={12} />
        </Scenario>
        <Scenario title="Slider">
          <LabeledSlider label="Volume" value={50} max={100} />
        </Scenario>
      </div>
    </Example>
  )
}

export function SliderDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com os componentes trocados. Input Number: Volume, com 3%. Slider: Participantes, em 6, numa escala de 0 a 12"
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Input Number">
          <InputNumber
            label="Volume"
            defaultValue={0.03}
            format={{ style: "percent" }}
          />
        </Scenario>
        <Scenario title="Slider">
          <LabeledSlider label="Participantes" value={6} max={12} />
        </Scenario>
      </div>
    </Example>
  )
}

// Input Number ou Input Select? -----------------------------------------------
// Board node 440:19055 ("Input Number ou Input Select/Dropdown?": o
// Dropdown é a lista do Input Select). O Input Select real, fechado, com a
// cópia parada do Dropdown aberta embaixo (`SelectWithMenu`, do Dropdown),
// com 160px, como no board. No Não fazer, a lista de valores sequenciais é
// cortada pela altura, com a barra de rolagem.

const BRL = { style: "currency", currency: "BRL" } as const
const brl = new Intl.NumberFormat("pt-BR", BRL)
// Mais de 6 opções: até 6, seria um Radio Button.
const pageSizes = ["5", "10", "15", "20", "25", "50", "75", "100"]

export function SelectDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Input Number: Orçamento, com R$ 1.250,00. Input Select: Resultados por página, com 10 e o Dropdown aberto com 5, 10, 15, 20, 25, 50, 75 e 100"
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Input Number">
          <InputNumber label="Orçamento" defaultValue={1250} format={BRL} />
        </Scenario>
        <Scenario title="Input Select">
          <SelectWithMenu
            label="Resultados por página"
            placeholder="Selecione"
            value="10"
            width="w-40"
          >
            <DropdownRadioGroup value="10">
              {pageSizes.map((size) => (
                <DropdownRadioItem key={size} value={size}>
                  {size}
                </DropdownRadioItem>
              ))}
            </DropdownRadioGroup>
          </SelectWithMenu>
        </Scenario>
      </div>
    </Example>
  )
}

export function SelectDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com os componentes trocados. Input Number: Resultados por página, com 10. Input Select: Orçamento, com o Dropdown aberto numa lista longa de valores em sequência, R$ 1,00, R$ 2,00, R$ 3,00 e assim por diante, com a barra de rolagem"
    >
      <div className="flex w-70 flex-col gap-10">
        <Scenario title="Input Number">
          <InputNumber label="Resultados por página" defaultValue={10} />
        </Scenario>
        <Scenario title="Input Select">
          <SelectWithMenu
            label="Orçamento"
            placeholder="Selecione"
            width="w-40"
            bodyClassName="max-h-60 overflow-y-auto"
          >
            <DropdownRadioGroup value={null}>
              {Array.from({ length: 20 }, (_, i) => brl.format(i + 1)).map(
                (price) => (
                  <DropdownRadioItem key={price} value={price}>
                    {price}
                  </DropdownRadioItem>
                )
              )}
            </DropdownRadioGroup>
          </SelectWithMenu>
        </Scenario>
      </div>
    </Example>
  )
}
