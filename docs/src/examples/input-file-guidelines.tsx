import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { FileItem } from "@/components/ui/input-file"

import { AnnotationLabel, Example } from "../layout/doc"
import { screenScale } from "../layout/fit"
import { StaticTooltip, WidthMeasurement } from "../layout/schematic"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import {
  FIELD_ERROR,
  items,
  LABEL,
  LONG_FILE,
  SIZE,
  Upload,
} from "./input-file-content"
import { UploadDemo } from "./input-file-upload-demo"

// Exemplos das regras de uso do Input File. Figma: Documentações DS IB
// (Rascunho), seção Input file (node 74:20682). Conteúdo genérico no lugar
// do CNAB 400 do board (ver input-file-content.tsx).

const noop = () => {}

/** Um cenário com título roxo: 24px do título ao cenário. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Área de upload --------------------------------------------------------------
// Board node 431:10326. O Fazer é a animação do clique e do arraste
// (input-file-upload-demo.tsx). O Não fazer marca só o ícone como área de
// clique, como no board; o componente não deixa errar (a área inteira é o
// `<label>` do input).

const iconOnly: TapArea[] = [
  {
    selector: "[data-slot=input-file-area] [data-slot=icon-colors]",
    cursor: { x: 0.55, y: 0.6 },
  },
]

export function AreaDoExample() {
  return (
    <Example
      kind="do"
      label="Animação da Upload Area do Input File: a mão clica no meio da área, longe do ícone; depois arrasta um arquivo PDF de baixo para dentro da área, que fica destacada, e solta"
    >
      <UploadDemo />
    </Example>
  )
}

export function AreaDontExample() {
  return (
    <Example
      kind="dont"
      label="Upload Area do Input File com só o ícone de upload marcado como área de clique, e a mão sobre ele"
    >
      <TapAreas areas={iconOnly}>
        <Upload />
      </TapAreas>
    </Example>
  )
}

// Validação e erros -----------------------------------------------------------
// Board node 431:10351. As mensagens são as do board.

export function ValidationDoExample() {
  return (
    <Example
      kind="do"
      label={`Input File ${LABEL} com a Description das regras de importação, a mensagem de erro ${FIELD_ERROR} e dois arquivos: um enviado e um com Falha na importação`}
    >
      <Upload label={LABEL} error={FIELD_ERROR}>
        {items.uploaded()}
        {items.error()}
      </Upload>
    </Example>
  )
}

const LATE_RULES =
  "Ocorreu uma falha na importação. Os arquivos devem ser PDF ou DOCX (tamanho máx. 10MB)."

export function ValidationDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input File ${LABEL} sem a Description, com as regras de importação só na mensagem de erro: ${LATE_RULES}`}
    >
      <Upload label={LABEL} description={undefined} error={LATE_RULES} />
    </Example>
  )
}

// Lista de arquivos -----------------------------------------------------------
// Board node 431:10309. No Não fazer, o File Item sem a Description (tipo e
// tamanho) e sem os botões.

export function ListDoExample() {
  return (
    <Example
      kind="do"
      label="Quatro File Items do arquivo Relatório anual.pdf: enviando, 25%; enviado, PDF - 32 MB, com os botões de baixar e remover; com Falha na importação; e desabilitado"
    >
      <div className="flex w-90 flex-col gap-4">
        {items.loading()}
        {items.uploaded()}
        {items.error()}
        {items.disabled()}
      </div>
    </Example>
  )
}

export function ListDontExample() {
  return (
    <Example
      kind="dont"
      label="File Item Relatório anual.pdf só com o nome, sem o tipo, o tamanho e os botões"
    >
      <FileItem fileName="Relatório anual.pdf" className="w-90" />
    </Example>
  )
}

// Largura e transbordo --------------------------------------------------------
// Board node 431:10284. O mínimo de 320px é do componente (`min-w-80`); o
// Não fazer tira o mínimo por classe (`min-w-0`) e solta a quebra de linha
// do nome do arquivo, que o componente trunca. O nome longo, com o Tooltip
// do navegador desenhado parado (`StaticTooltip`), é um cenário a mais: o
// board fala da truncagem, mas não a mostra.

/**
 * O File Item com o nome longo truncado e o Tooltip do navegador desenhado
 * parado sobre o nome (o `title` que o componente põe quando o nome não
 * cabe). O Tooltip é medido no nome, como o `FieldWithTip` do Input Area,
 * num `span` `flex` (sem a linha de texto que o empurraria para baixo).
 */
function NameWithTip() {
  const ref = useRef<HTMLDivElement>(null)
  const [spot, setSpot] = useState<{ left: number; top: number } | null>(null)

  useLayoutEffect(() => {
    const root = ref.current
    const name = root?.querySelector("[data-slot=file-item-name]")
    if (!root || !name) return
    const measure = () => {
      const k = screenScale(root)
      const a = root.getBoundingClientRect()
      const b = name.getBoundingClientRect()
      setSpot({
        left: (b.left + b.width / 2 - a.left) / k,
        top: (b.top - a.top) / k,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative w-80 pt-[66px]">
      <FileItem
        fileName={LONG_FILE}
        description={SIZE}
        onDownload={noop}
        onRemove={noop}
      />
      {spot && (
        <span className="absolute flex" style={spot}>
          <StaticTooltip label={LONG_FILE}>
            <span />
          </StaticTooltip>
        </span>
      )}
    </div>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois cenários. Largura: o Input File ${LABEL} com 320px, a Upload Area com o texto em duas linhas e um arquivo enviado. Nome longo: o nome ${LONG_FILE} truncado, com o nome inteiro num Tooltip acima`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Largura">
          <div className="flex w-80 flex-col gap-4">
            <WidthMeasurement label="Mín: 320px" />
            <Upload label={LABEL} className="w-80">
              {items.uploaded()}
            </Upload>
          </div>
        </Scenario>
        <Scenario title="Nome longo">
          <NameWithTip />
        </Scenario>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label={`Input File ${LABEL} com 250px, menos que o mínimo: a Upload Area com o texto em quatro linhas e o nome do arquivo Relatório anual.pdf quebrando em duas linhas`}
    >
      <div className="flex w-62.5 flex-col gap-4">
        <WidthMeasurement label="< 320px" />
        <Upload label={LABEL} className="w-62.5 min-w-0">
          {items.uploaded({
            className: "[&_[data-slot=file-item-name]]:whitespace-normal",
          })}
        </Upload>
      </div>
    </Example>
  )
}
