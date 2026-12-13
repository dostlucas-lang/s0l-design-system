import type { ComponentProps } from "react"

import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

import { ProjectCard, projects, type Project } from "./card-content"

// Conteúdo comum dos exemplos do Carousel (fora da Anatomia, que mostra o
// Slot). O board usa fotos de pessoas pagando com cartão (conteúdo de banco);
// trocadas por Cards de projetos, os mesmos da página do Card, decisão
// aprovada pela pessoa.

export const slides: Project[] = [
  projects.site,
  projects.app,
  {
    label: "Portal do cliente",
    description: "Equipe de Atendimento",
    details: "18 tarefas | 5 pendentes",
    tag: "Em andamento",
  },
  {
    label: "Relatório anual",
    description: "Equipe Financeira",
    details: "9 tarefas | 2 pendentes",
    tag: "Em revisão",
  },
  {
    label: "Central de ajuda",
    description: "Equipe de Suporte",
    details: "15 tarefas | 4 pendentes",
    tag: "Em andamento",
  },
  {
    label: "Loja virtual",
    description: "Equipe de Vendas",
    details: "32 tarefas | 11 pendentes",
    tag: "Em andamento",
  },
  {
    label: "Treinamento interno",
    description: "Equipe de Pessoas",
    details: "7 tarefas | 1 pendente",
    tag: "Em revisão",
  },
  {
    label: "Pesquisa de satisfação",
    description: "Equipe de Produto",
    details: "10 tarefas | 6 pendentes",
    tag: "Em andamento",
  },
]

/**
 * Um Carousel de projetos com o componente real. `controls` escolhe a linha
 * de baixo: as setas e os indicadores (o `CarouselControls` do DS, montado
 * peça por peça para o exemplo poder forçar o hover das setas) ou só os
 * indicadores (o Não fazer dos Controles). `itemClassName` muda quantos itens
 * aparecem por vez (`basis-1/2`, `basis-1/3`): o componente mostra um.
 */
export function ProjectCarousel({
  items = 5,
  startIndex = 0,
  controls = "arrows",
  itemClassName,
  previousProps,
  nextProps,
  setApi,
  className,
}: {
  items?: number
  startIndex?: number
  controls?: "arrows" | "indicators"
  itemClassName?: string
  previousProps?: ComponentProps<typeof CarouselPrevious>
  nextProps?: ComponentProps<typeof CarouselNext>
  setApi?: (api: CarouselApi) => void
  className?: string
}) {
  return (
    <Carousel
      // Alinhado ao início: com mais de um item por vez, o padrão do Embla
      // (centro) cortaria os itens das pontas.
      opts={{ startIndex, align: "start" }}
      setApi={setApi}
      aria-label="Projetos"
      className={cn("w-80", className)}
    >
      <CarouselContent>
        {slides.slice(0, items).map((project) => (
          <CarouselItem key={project.label} className={itemClassName}>
            <ProjectCard project={project} className="h-full w-full" />
          </CarouselItem>
        ))}
      </CarouselContent>
      {controls === "arrows" ? (
        <div
          data-slot="carousel-controls"
          className="flex items-center justify-between"
        >
          <CarouselPrevious {...previousProps} />
          <CarouselIndicators />
          <CarouselNext {...nextProps} />
        </div>
      ) : (
        <CarouselIndicators className="self-center" />
      )}
    </Carousel>
  )
}
