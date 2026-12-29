import { FileItem } from "@/components/ui/input-file"
import { ProgressBar } from "@/components/ui/progress-bar"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

import { Example, Scenario } from "../layout/doc"
import { ContainerFrame, PartTip, WidthMeasurement } from "../layout/schematic"

// Regras de uso da Progress Bar. Figma: Documentações DS APP (Rascunho),
// seção Doc (node 2118:5699). Conteúdo genérico no lugar do board: CNAB
// 400.pdf → arquivos de uma equipe; "Validando lote de transferências para
// aprovação" → "Sincronizando fotos e documentos da equipe".

// Uso de label (node 2118:5434) ----------------------------------------------

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Três Progress Bars com 60%, a descrição Enviando documento e o valor 60%: com as labels acima da barra, abaixo da barra e nas laterais"
    >
      <div className="flex flex-col items-center gap-10">
        {(["top", "bottom", "side"] as const).map((position) => (
          <ProgressBar
            key={position}
            value={60}
            labelPosition={position}
            labelLeft="Enviando documento"
            labelRight="60%"
            // Na lateral, a barra estreita para o conjunto caber no box.
            className={position === "side" ? "w-100" : undefined}
          />
        ))}
      </div>
    </Example>
  )
}

const uploads = [
  { file: "Relatório anual.pdf", value: 25 },
  { file: "Cronograma.pdf", value: 50 },
  { file: "Orçamento.pdf", value: 80 },
]

// O File Item não tem lugar para a barra: ela fica por cima, a 16px da borda,
// e o padding reserva o espaço dela (120px + 16px até o texto).
export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label="Lista com três arquivos em envio, cada um com uma Progress Bar sem label à direita. O texto do item já diz o progresso: Relatório anual.pdf, 25% - Enviando arquivo; Cronograma.pdf, 50% - Enviando arquivo; Orçamento.pdf, 80% - Enviando arquivo"
    >
      <div className="flex w-95 flex-col gap-3">
        {uploads.map(({ file, value }) => (
          <div key={file} className="relative">
            <FileItem
              state="loading"
              format="PDF"
              fileName={file}
              description={`${value}% - Enviando arquivo…`}
              className="pr-[151px]"
            />
            <ProgressBar
              value={value}
              aria-label={file}
              className="absolute top-1/2 right-4 w-30 -translate-y-1/2"
            />
          </div>
        ))}
      </div>
    </Example>
  )
}

// Largura e layout (node 2118:5419) ------------------------------------------
// O contêiner pai tem 360px, com 20px de margem de cada lado, como nas outras
// páginas (no board, 380px e 24px). O mínimo é do componente (`min-w-30`); o
// Não fazer tira o mínimo por classe. A lista vertical não está nos exemplos
// do board, só no texto.

const projects = [
  { label: "Marketing", value: 75 },
  { label: "Vendas", value: 50 },
  { label: "Produto", value: 25 },
]

function ProjectBars({ widths }: { widths: string[] }) {
  return (
    <div className="flex w-80 flex-col gap-6">
      {projects.map(({ label, value }, index) => (
        <ProgressBar
          key={label}
          value={value}
          labelLeft={label}
          labelRight={`${value}%`}
          className={widths[index]}
        />
      ))}
    </div>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Largura da Progress Bar. Máx: 100% do contêiner pai, com a barra Carregando arquivo ocupando todo o espaço entre as margens marcadas. Mín: 120px, com a barra Enviando. Lista vertical: as barras Marketing, Vendas e Produto com a mesma largura"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement
            label="Máx: 100% do contêiner pai"
            className="w-80"
          />
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <ProgressBar
              value={50}
              labelLeft="Carregando arquivo…"
              labelRight="50%"
              className="w-full"
            />
          </ContainerFrame>
        </div>
        <div className="flex w-30 flex-col gap-4">
          <WidthMeasurement label="Mín: 120px" />
          <ProgressBar
            value={50}
            labelLeft="Enviando…"
            labelRight="50%"
            className="w-30"
          />
        </div>
        <Scenario title="Lista vertical">
          <ProjectBars widths={["w-full", "w-full", "w-full"]} />
        </Scenario>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Erros de largura da Progress Bar. Mais de 100% do contêiner pai: a barra Carregando arquivo passa da margem direita. Menos de 120px: a barra com 96px e a label Enviando cortada. Lista vertical: as barras Marketing, Vendas e Produto, cada uma com uma largura diferente"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          {/* A cota acompanha a barra: começa na margem esquerda e vai até
              onde ela passa do contêiner. */}
          <div className="w-90 pl-5">
            <WidthMeasurement
              label="> 100% do contêiner pai"
              className="w-89"
            />
          </div>
          <ContainerFrame margins marginsAbove className="w-90 px-5">
            <ProgressBar
              value={50}
              labelLeft="Carregando arquivo…"
              labelRight="50%"
              className="w-89 shrink-0"
            />
          </ContainerFrame>
        </div>
        <div className="flex w-24 flex-col gap-4">
          <WidthMeasurement label="< 120px" />
          <ProgressBar
            value={50}
            labelLeft="Enviando…"
            labelRight="50%"
            className="w-24 min-w-0"
          />
        </div>
        <Scenario title="Lista vertical">
          <ProjectBars widths={["w-full", "w-50", "w-65"]} />
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo (node 2118:5404) ------------------------------------------------
// O componente trunca a label e mostra o texto inteiro no tooltip do
// navegador (`title`), desenhado aqui com um `StaticTooltip` parado (o board
// só cita o tooltip). Os dois erros do Não fazer são montados por classes.

const LONG_LABEL = "Sincronizando fotos e documentos da equipe"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Progress Bar com a label ${LONG_LABEL} cortada com reticências, o texto inteiro num Tooltip acima dela e o valor 50% inteiro à direita`}
    >
      <PartTip
        selector="[data-slot=progress-bar-label-left]"
        tip={LONG_LABEL}
        className="pt-[66px]"
      >
        <ProgressBar value={50} labelLeft={LONG_LABEL} labelRight="50%" />
      </PartTip>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label={`Duas Progress Bars com a label ${LONG_LABEL}. Quebra de linha: a label em duas linhas. Valor truncado: a label e o valor cortados com reticências, sem mostrar os 50%`}
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Quebra de linha">
          <ProgressBar
            value={50}
            labelLeft={LONG_LABEL}
            labelRight="50%"
            className="[&_[data-slot=progress-bar-label-left]]:whitespace-normal"
          />
        </Scenario>
        <Scenario title="Valor truncado">
          <ProgressBar
            value={50}
            labelLeft={LONG_LABEL}
            labelRight="50%"
            className="[&_[data-slot=progress-bar-label-right]]:w-5 [&_[data-slot=progress-bar-label-right]]:truncate"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Progress Bar ou Spinner? (node 2118:5449) ----------------------------------
// O board mostra só um exemplo em cada box; o Spinner do Fazer e a Progress
// Bar sem valor do Não fazer foram acrescentados, para cada regra ter exemplo.

export function SpinnerDoExample() {
  return (
    <Example
      kind="do"
      label="Spinner: só o indicador girando, sem texto. Progress Bar: Enviando documento, com a barra na metade e o valor 50%"
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Spinner">
          <Spinner size={40} className="self-center" />
        </Scenario>
        <Scenario title="Progress Bar">
          <ProgressBar
            value={50}
            labelLeft="Enviando documento…"
            labelRight="50%"
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function SpinnerDontExample() {
  return (
    <Example
      kind="dont"
      label="Spinner com progresso conhecido: o indicador girando com o texto Enviando arquivo, 50% embaixo. Progress Bar sem a evolução: a barra na metade, sem descrição e sem valor"
    >
      <div className="flex w-60 flex-col gap-10">
        <Scenario title="Spinner com progresso conhecido">
          <div className="flex flex-col items-center gap-4 text-center text-body-medium text-text-primary">
            <Spinner size={40} />
            <p>
              Enviando arquivo…
              <br />
              50%
            </p>
          </div>
        </Scenario>
        <Scenario title="Progress Bar sem a evolução">
          <ProgressBar value={50} aria-label="Progresso" />
        </Scenario>
      </div>
    </Example>
  )
}

// Progress Bar ou Skeleton? (node 2118:5464) ---------------------------------
// As formas do Skeleton têm as medidas do board. No Não fazer, a Progress Bar
// sem estimativa foi acrescentada, para a segunda regra ter exemplo.

export function SkeletonDoExample() {
  return (
    <Example
      kind="do"
      label="Progress Bar: Enviando documento, com a barra na metade e o valor 50%. Skeleton: o esqueleto de um conteúdo, com uma imagem, um título e três linhas de texto"
    >
      <div className="flex w-68 flex-col gap-10">
        <Scenario title="Progress Bar">
          <ProgressBar
            value={50}
            labelLeft="Enviando documento…"
            labelRight="50%"
            className="w-full"
          />
        </Scenario>
        <Scenario title="Skeleton">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-43.5 w-full" />
            <Skeleton className="mt-4 mb-2 h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function SkeletonDontExample() {
  return (
    <Example
      kind="dont"
      label="Skeleton com progresso conhecido: uma área em esqueleto com o texto 50%, Carregando por cima. Progress Bar sem estimativa: a barra Carregando projetos quase vazia, com o texto Calculando no lugar do valor"
    >
      <div className="flex w-68 flex-col gap-10">
        <Scenario title="Skeleton com progresso conhecido">
          <div className="relative flex h-43.5 items-center justify-center text-center text-body-medium text-text-primary">
            <Skeleton className="absolute inset-0" />
            <p className="relative">
              50%
              <br />
              Carregando…
            </p>
          </div>
        </Scenario>
        <Scenario title="Progress Bar sem estimativa">
          <ProgressBar
            value={10}
            labelLeft="Carregando projetos…"
            labelRight="Calculando…"
            className="w-full"
          />
        </Scenario>
      </div>
    </Example>
  )
}
