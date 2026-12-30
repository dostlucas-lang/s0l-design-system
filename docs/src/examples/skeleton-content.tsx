import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// Formas comuns dos exemplos do Skeleton, com as medidas dos boards (nodes
// 491:916 e 2218:29421): imagem de 174px, título de 24px e linhas de 16px.
// Cada região fica num SkeletonGroup, como o componente pede.

/** Uma imagem, um título e três linhas de texto. */
export function MediaSkeleton({ className }: { className?: string }) {
  return (
    <SkeletonGroup className={cn("flex w-full flex-col gap-2", className)}>
      <Skeleton className="h-43.5 w-full" />
      <Skeleton className="mt-4 mb-2 h-6 w-1/2" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </SkeletonGroup>
  )
}

/**
 * Uma lista com `rows` itens, nas medidas do List Item com Icon, Label e
 * Description: 12px em cima e embaixo, forma de 40px e duas linhas de 24px
 * (a barra de 16px com 4px de cada lado).
 */
export function ListSkeleton({ rows }: { rows: number }) {
  return (
    <SkeletonGroup className="flex w-full flex-col">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-start gap-3 py-3">
          <Skeleton className="size-10" />
          <div className="flex flex-1 flex-col">
            <Skeleton className="my-1 h-4 w-2/3" />
            <Skeleton className="my-1 h-4 w-1/3" />
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
