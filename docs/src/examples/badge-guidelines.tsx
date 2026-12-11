import {
  CheckmarkCircle02Icon,
  Clock01Icon,
  FilterIcon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge, BadgeObject } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Example } from "../layout/doc"
import { avatarPhoto } from "./avatar-photo"

// Figma: Documentações DS APP (Rascunho), páginas Posicionamento (node
// 2198:18477) e Limite de caracteres (node 2198:18630) do Badge. Os mesmos
// cenários do Figma (Avatar, Button "Filtro" e Tabs "Concluídas" /
// "Pendentes"; no Figma, "Protestados" / "Negativações", trocadas por abas
// mais genéricas a pedido da pessoa), 40px entre eles, com os componentes reais do DS: as Tabs
// e o Button têm as medidas do DS, não as do board (que é de outra marca).

/** O Button "Filtro" com o Badge depois do texto, como no Figma. */
function FilterButton({ count = "1" }: { count?: string }) {
  return (
    <Button variant="secondary">
      <HugeiconsIcon icon={FilterIcon} data-icon="inline-start" />
      Filtro
      <Badge data-icon="inline-end">{count}</Badge>
    </Button>
  )
}

/** As Tabs do Figma; `badge` é a contagem da aba Pendentes. */
function DemoTabs({ badge }: { badge: string }) {
  return (
    <Tabs defaultValue="concluidas">
      <TabsList>
        <TabsTrigger value="concluidas" icon={CheckmarkCircle02Icon}>
          Concluídas
        </TabsTrigger>
        <TabsTrigger value="pendentes" icon={Clock01Icon} badge={badge}>
          Pendentes
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

// Posicionamento ----------------------------------------------------------

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Três componentes com Badge, um embaixo do outro: um Avatar com foto e o ponto no canto superior direito; o Button Filtro com o Badge 1 depois do texto; e as Tabs Concluídas e Pendentes, com o Badge 1 depois do texto de Pendentes"
    >
      <div className="flex flex-col items-center gap-10">
        <BadgeObject badge={<Badge />}>
          <Avatar size="lg">
            <AvatarImage src={avatarPhoto} alt="" />
          </Avatar>
        </BadgeObject>
        <FilterButton />
        <DemoTabs badge="1" />
      </div>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Os mesmos três componentes com o Badge fora do lugar: no Avatar, o ponto no canto inferior esquerdo; no Button Compartilhar, o Badge 1 sobre a borda, no canto inferior esquerdo; e na aba Pendentes, o Badge 1 antes do ícone"
    >
      <div className="flex flex-col items-center gap-10">
        <span className="relative flex">
          <Avatar size="lg">
            <AvatarImage src={avatarPhoto} alt="" />
          </Avatar>
          <Badge className="absolute bottom-0 left-0" />
        </span>
        {/* No Figma, o Badge fica 4px para fora da esquerda e 4px abaixo do
            meio do Button. */}
        <span className="relative flex">
          <Button variant="secondary">Compartilhar</Button>
          <Badge className="absolute top-7 -left-1">1</Badge>
        </span>
        <Tabs defaultValue="concluidas">
          <TabsList>
            <TabsTrigger value="concluidas" icon={CheckmarkCircle02Icon}>
              Concluídas
            </TabsTrigger>
            {/* O Badge antes do ícone: a TabsTrigger sempre o põe depois do
                texto, então o ícone e o Badge entram no conteúdo. */}
            <TabsTrigger value="pendentes">
              <span className="flex items-center gap-2 [&_svg]:size-5 [&_svg]:text-icon-secondary">
                <Badge>1</Badge>
                <HugeiconsIcon icon={Clock01Icon} />
                Pendentes
              </span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </Example>
  )
}

// Limite de caracteres ----------------------------------------------------

export function CharacterLimitDoExample() {
  return (
    <Example
      kind="do"
      label="O Button Filtro com o Badge 1 e as Tabs Concluídas e Pendentes, com o Badge 999+ em Pendentes"
    >
      <div className="flex flex-col items-center gap-10">
        <FilterButton />
        <DemoTabs badge="999+" />
      </div>
    </Example>
  )
}

export function CharacterLimitDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Button Filtro com o Badge 1 e as mesmas Tabs, com o Badge 1.200 em Pendentes, mais largo"
    >
      <div className="flex flex-col items-center gap-10">
        <FilterButton />
        <DemoTabs badge="1.200" />
      </div>
    </Example>
  )
}
