import type { ReactNode } from "react"

import { Card } from "@/components/ui/card"
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton"

import { AnnotationNumber, Example } from "../layout/doc"
import { ListSkeleton, MediaSkeleton } from "./skeleton-content"

// Formatos. Figma: nodes 1304:16897 (IB) e 2218:29426 (APP). Diferenças:
// - os números ficam em cima de cada item, porque os itens são largos;
// - o Card é o do DS, com o padding dele (16px, contra 24px no board);
// - a lista foi acrescentada: o texto diz "Card/List", e o board só tem o
//   Card.

function Format({ number, children }: { number: number; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

export function SkeletonFormatsExample() {
  return (
    <Example label="Formatos do Skeleton: 1. Text, uma linha mais alta, de título, e três linhas de texto, a última pela metade; 2. Avatar/Icon, um círculo e um quadrado menor; 3. Media, um bloco grande; 4. Card/List, um Card com um bloco de imagem, um título e três linhas, e uma lista de três itens, cada um com um quadrado e duas linhas">
      <div className="flex w-68 flex-col gap-10">
        <Format number={1}>
          <SkeletonGroup className="flex flex-col gap-3">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </SkeletonGroup>
        </Format>
        <Format number={2}>
          <SkeletonGroup className="flex items-center gap-10">
            <Skeleton className="size-10 rounded-full" />
            <Skeleton className="size-5" />
          </SkeletonGroup>
        </Format>
        <Format number={3}>
          <SkeletonGroup>
            <Skeleton className="h-43.5 w-full" />
          </SkeletonGroup>
        </Format>
        <Format number={4}>
          <Card>
            <MediaSkeleton />
          </Card>
          <ListSkeleton rows={3} />
        </Format>
      </div>
    </Example>
  )
}
