import { File01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ListItem } from "@/components/ui/list-item"
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

import { Example, Scenario } from "../layout/doc"
import { files } from "./list-item-content"
import { ListSkeleton, MediaSkeleton } from "./skeleton-content"

// Regras de uso do Skeleton. Figma: Documentações DS IB (Rascunho), node
// 491:916, e Documentações DS APP (Rascunho), node 2218:29421. As comparações
// com a Progress Bar e o Empty State usam os exemplos das páginas deles.

// Dimensões (nodes 1304:16801 e 2218:29321) -----------------------------------
// O board mostra só o Skeleton. Aqui, o conteúdo final aparece embaixo, para
// comparar as dimensões e a quantidade: no Fazer, a lista em Skeleton ocupa o
// mesmo espaço da carregada; no Não fazer, as seis linhas genéricas do board.

function FileList() {
  return (
    <div className="flex flex-col">
      {files.map((file) => (
        <ListItem key={file.label} type="divider" icon={File01Icon} {...file} />
      ))}
    </div>
  )
}

export function DimensionsDoExample() {
  return (
    <Example
      kind="do"
      label="Carregando: uma lista em Skeleton com três itens, cada um com um quadrado e duas linhas. Conteúdo final: três arquivos, cada um com ícone, nome e descrição, no mesmo espaço e nas mesmas posições do Skeleton"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Carregando">
          <ListSkeleton rows={files.length} />
        </Scenario>
        <Scenario title="Conteúdo final">
          <FileList />
        </Scenario>
      </div>
    </Example>
  )
}

export function DimensionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Carregando: seis linhas de Skeleton iguais, sem relação com o conteúdo. Conteúdo final: três arquivos, cada um com ícone, nome e descrição, numa lista mais alta que o Skeleton"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Carregando">
          <SkeletonGroup className="flex flex-col gap-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-4 w-full" />
            ))}
          </SkeletonGroup>
        </Scenario>
        <Scenario title="Conteúdo final">
          <FileList />
        </Scenario>
      </div>
    </Example>
  )
}

// Skeleton ou Spinner? (nodes 1304:16848 e 2218:29463) ------------------------
// O board do Fazer mostra só o Skeleton; o Spinner (no Loading do Button) foi
// acrescentado, para a primeira regra ter exemplo.

export function SpinnerDoExample() {
  return (
    <Example
      kind="do"
      label="Skeleton: um Card com um bloco de imagem, um título e três linhas de texto em Skeleton. Spinner: o botão Salvar alterações carregando, com o Spinner ao lado do texto"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Skeleton">
          <Card>
            <MediaSkeleton />
          </Card>
        </Scenario>
        <Scenario title="Spinner">
          <Button loading className="self-start">
            Salvar alterações
          </Button>
        </Scenario>
      </div>
    </Example>
  )
}

export function SpinnerDontExample() {
  return (
    <Example
      kind="dont"
      label="Um Card vazio, com um Spinner e o texto Carregando conteúdo no centro, no lugar da imagem, do título e do texto que vão aparecer"
    >
      <Card className="w-80">
        {/* A altura do MediaSkeleton, o mesmo Card do Fazer. */}
        <div className="flex h-75.5 flex-1 flex-col items-center justify-center gap-6 text-label-medium text-text-primary">
          <Spinner size={56} />
          Carregando conteúdo…
        </div>
      </Card>
    </Example>
  )
}
