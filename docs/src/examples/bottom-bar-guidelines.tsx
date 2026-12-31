import { useRef, type ReactNode } from "react"
import {
  Calendar03Icon,
  Clock01Icon,
  DashboardSquare01Icon,
  Delete01Icon,
  Download01Icon,
  File01Icon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputText } from "@/components/ui/input-text"

import { Example, Scenario } from "../layout/doc"
import { MiniScreen } from "../layout/schematic"
import { useScrollLoop } from "../layout/scroll-loop"
import { BottomBarActiveDemo } from "./bottom-bar-active-demo"
import {
  alerts,
  BAR_WIDTH,
  DemoBar,
  destinations,
  home,
  more,
  PhoneScreen,
  profile,
  Rows,
  ScreenTitle,
  search,
  sectionRows,
  type Destination,
  type Row,
} from "./bottom-bar-content"
import { BottomBarNavigationDemo } from "./bottom-bar-navigation-demo"
import { DemoTabs, sections } from "./tabs-content"

// Exemplos das regras de uso da Bottom Bar. Sem board no Figma: as regras
// seguem as práticas de navegação em aplicativos e as convenções das outras
// páginas, e foram aprovadas pela pessoa. As barras ficam direto no fundo do
// box; a tela só aparece quando a regra depende dela.

/** Os cenários com a barra avulsa, na largura de quatro itens. */
function Bars({ children }: { children: ReactNode }) {
  return <div className={cn("flex flex-col gap-10", BAR_WIDTH)}>{children}</div>
}

function BarScenario({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <Scenario title={title}>
      <div className="flex">{children}</div>
    </Scenario>
  )
}

function Screens({ children }: { children: ReactNode }) {
  return <div className="flex w-90 flex-col gap-10">{children}</div>
}

// Quantidade de itens ---------------------------------------------------------

const agenda: Destination = { label: "Agenda", icon: Calendar03Icon }

export function ItemsDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários, com Início ativo. Mínimo: dois itens, Início e Perfil. Máximo: quatro itens, Início, Buscar, Avisos e Perfil. Mais de quatro seções: Início, Buscar, Avisos e Mais, com o ícone de três pontos"
    >
      <Bars>
        <BarScenario title="Mínimo">
          <DemoBar items={[home, profile]} />
        </BarScenario>
        <BarScenario title="Máximo">
          <DemoBar />
        </BarScenario>
        <BarScenario title="Mais de quatro seções">
          <DemoBar items={[home, search, alerts, more]} />
        </BarScenario>
      </Bars>
    </Example>
  )
}

export function ItemsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários, com Início ativo. Itens demais: cinco itens apertados na mesma largura, Início, Buscar, Agenda, Avisos e Perfil. Um único item: só Início"
    >
      <Bars>
        <BarScenario title="Itens demais">
          <DemoBar items={[home, search, agenda, alerts, profile]} />
        </BarScenario>
        <BarScenario title="Um único item">
          <DemoBar items={[home]} />
        </BarScenario>
      </Bars>
    </Example>
  )
}

// Label e ícone ---------------------------------------------------------------

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Bottom Bar com quatro itens, cada um com um ícone diferente e uma palavra: Início, uma casa, ativo; Buscar, uma lupa; Avisos, um sino; Perfil, uma pessoa"
    >
      <Bars>
        <DemoBar />
      </Bars>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários. Labels longas: Página inicial, Buscar conteúdo, Avisos recentes e Meu perfil de usuário, cortadas com reticências. Sem label: só os quatro ícones. Ícones repetidos: Início, Buscar, Avisos e Perfil, todos com o ícone de casa"
    >
      <Bars>
        <BarScenario title="Labels longas">
          <DemoBar
            active="Página inicial"
            items={[
              { ...home, label: "Página inicial" },
              { ...search, label: "Buscar conteúdo" },
              { ...alerts, label: "Avisos recentes" },
              { ...profile, label: "Meu perfil de usuário" },
            ]}
          />
        </BarScenario>
        <BarScenario title="Sem label">
          {/* A label é obrigatória no componente: aqui, ela sai por classe. */}
          <DemoBar itemClassName="[&_[data-slot=bottom-bar-item-label]]:hidden" />
        </BarScenario>
        <BarScenario title="Ícones repetidos">
          <DemoBar
            items={destinations.map((item) => ({ ...item, icon: home.icon }))}
          />
        </BarScenario>
      </Bars>
    </Example>
  )
}

// Item ativo ------------------------------------------------------------------

export function ActiveDoExample() {
  return (
    <Example
      kind="do"
      label="Uma tela com a lista de Avisos e a Bottom Bar, com o item Avisos ativo. A mão abre Reunião de equipe, uma página interna com o botão Voltar, e depois volta à lista; o item Avisos continua ativo nas duas páginas"
    >
      <BottomBarActiveDemo />
    </Example>
  )
}

export function ActiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com Início, Buscar, Avisos e Perfil. Nenhum item ativo: os quatro itens em cinza. Dois itens ativos: Início e Avisos destacados ao mesmo tempo"
    >
      <Bars>
        <BarScenario title="Nenhum item ativo">
          <DemoBar active={null} />
        </BarScenario>
        <BarScenario title="Dois itens ativos">
          <DemoBar active={[home.label, alerts.label]} />
        </BarScenario>
      </Bars>
    </Example>
  )
}

// Navegação e ação ------------------------------------------------------------

export function NavigationDoExample() {
  return (
    <Example
      kind="do"
      label="Uma tela com a Bottom Bar. A mão toca em Avisos, depois em Perfil e volta a Início; a cada toque, o item fica ativo e a seção dele abre na tela"
    >
      <BottomBarNavigationDemo />
    </Example>
  )
}

export function NavigationCautionExample() {
  return (
    <Example
      kind="caution"
      label="Bottom Bar com Início ativo, Buscar, Avisos Disabled, com o ícone e a label apagados, e Perfil"
    >
      <Bars>
        <DemoBar
          items={[home, search, { ...alerts, disabled: true }, profile]}
        />
      </Bars>
    </Example>
  )
}

export function NavigationDontExample() {
  return (
    <Example
      kind="dont"
      label="Bottom Bar com duas seções, Início, ativo, e Buscar, misturadas com duas ações: Exportar, com o ícone de download, e Excluir, com o de lixeira"
    >
      <Bars>
        <DemoBar
          items={[
            home,
            search,
            { label: "Exportar", icon: Download01Icon },
            { label: "Excluir", icon: Delete01Icon },
          ]}
        />
      </Bars>
    </Example>
  )
}

// Badge -----------------------------------------------------------------------

export function BadgeDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Com novidades: Início ativo, e Avisos com o Badge 3. Depois de abrir a seção: Avisos ativo, sem Badge"
    >
      <Bars>
        <BarScenario title="Com novidades">
          <DemoBar items={[home, search, { ...alerts, badge: 3 }, profile]} />
        </BarScenario>
        <BarScenario title="Depois de abrir a seção">
          <DemoBar active={alerts.label} />
        </BarScenario>
      </Bars>
    </Example>
  )
}

export function BadgeDontExample() {
  return (
    <Example
      kind="dont"
      label="Bottom Bar com Início ativo e um Badge em todos os itens: Início 2, Buscar 5, Avisos 3 e Perfil 1"
    >
      <Bars>
        <DemoBar
          items={[
            { ...home, badge: 2 },
            { ...search, badge: 5 },
            { ...alerts, badge: 3 },
            { ...profile, badge: 1 },
          ]}
        />
      </Bars>
    </Example>
  )
}

// Posicionamento --------------------------------------------------------------
// A posição em esquemas de tela, como no Toast e no Modal; a rolagem com o
// componente real. No esquema, a tela tem metade do tamanho: 8px são os 16px
// da regra.

const line = "absolute bg-[#9747ff]"
const legend =
  "absolute bg-[#9747ff] px-1 text-body-small whitespace-nowrap text-white"

/** A Bottom Bar em miniatura: a barra e quatro itens, o primeiro ativo. */
export function MiniBottomBar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-10 items-center rounded-full border border-gray-200 bg-background-surface p-1 shadow-md",
        className
      )}
    >
      {destinations.map(({ label }, i) => (
        <span
          key={label}
          className={cn(
            "flex h-full flex-1 flex-col items-center justify-center gap-1 rounded-full",
            i === 0 && "bg-background-accent-hover"
          )}
        >
          <span
            className={cn(
              "size-2.5 rounded-full bg-gray-300",
              i === 0 && "bg-icon-accent-standard"
            )}
          />
          <span
            className={cn(
              "h-1 w-4 rounded-[2px] bg-gray-300",
              i === 0 && "bg-icon-accent-standard"
            )}
          />
        </span>
      ))}
    </span>
  )
}

const projects: Row[] = [
  { label: "Projeto Horizonte", description: "Atualizado hoje" },
  { label: "Projeto Aurora", description: "Atualizado ontem" },
  { label: "Projeto Vértice", description: "Atualizado há 2 dias" },
  { label: "Projeto Maré", description: "Atualizado há 4 dias" },
  { label: "Projeto Raiz", description: "Atualizado há 1 semana" },
]

/** A lista rola em loop por baixo da barra, que fica parada. */
function ScrollingScreen({ space }: { space: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollLoop(ref)
  return (
    <PhoneScreen scrollRef={ref} space={space} bar={<DemoBar />}>
      <ScreenTitle>Início</ScreenTitle>
      <Rows rows={projects} />
    </PhoneScreen>
  )
}

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Posição: um esquema de tela de celular, com a Bottom Bar embaixo, no centro, a 16px dos lados e do fundo. Rolagem: a lista de projetos rola por baixo da barra, que fica parada; no fim, o último item, Projeto Raiz, aparece inteiro acima dela"
    >
      <Screens>
        <Scenario title="Posição">
          <MiniScreen device="mobile" overlay={false}>
            <div className="absolute inset-x-2 bottom-2">
              <MiniBottomBar />
              <span className={cn(line, "top-1/2 right-full h-px w-2")} />
              <span className={cn(line, "top-1/2 left-full h-px w-2")} />
              <span className={cn(line, "top-full left-1/2 h-2 w-px")} />
              <span
                className={cn(
                  legend,
                  "top-1/2 left-[calc(100%+8px)] -translate-y-1/2"
                )}
              >
                16px
              </span>
              <span
                className={cn(
                  legend,
                  "top-[calc(100%+8px)] left-1/2 -translate-x-1/2"
                )}
              >
                16px
              </span>
            </div>
          </MiniScreen>
        </Scenario>
        <Scenario title="Rolagem">
          <ScrollingScreen space />
        </Scenario>
      </Screens>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários. No topo: um esquema de tela de celular com a Bottom Bar na parte de cima. No meio do conteúdo: a barra entre o título e os campos da página. Sem espaço no fim: a lista de projetos rola até o fim, e a barra cobre o último item, Projeto Raiz"
    >
      <Screens>
        <Scenario title="No topo">
          <MiniScreen device="mobile" overlay={false}>
            <MiniBottomBar className="absolute inset-x-2 top-2" />
          </MiniScreen>
        </Scenario>
        <Scenario title="No meio do conteúdo">
          <MiniScreen
            device="mobile"
            overlay={false}
            beforeForm={<MiniBottomBar />}
          />
        </Scenario>
        <Scenario title="Sem espaço no fim">
          <ScrollingScreen space={false} />
        </Scenario>
      </Screens>
    </Example>
  )
}

// Exibição --------------------------------------------------------------------

export function DisplayDoExample() {
  return (
    <Example
      kind="do"
      label="Duas telas de celular. Seção principal: Início, com a Bottom Bar embaixo. Cadastro: o formulário Criar conta, com os campos Nome e E-mail e o botão Continuar, sem a Bottom Bar"
    >
      <Screens>
        <Scenario title="Seção principal">
          <PhoneScreen bar={<DemoBar />}>
            <ScreenTitle>Início</ScreenTitle>
            <Rows rows={sectionRows.Início} />
          </PhoneScreen>
        </Scenario>
        <Scenario title="Cadastro">
          <PhoneScreen>
            <ScreenTitle>Criar conta</ScreenTitle>
            <InputText label="Nome" defaultValue="Marina Costa" />
            <InputText label="E-mail" defaultValue="marina@email.com" />
            <Button className="mt-auto w-full">Continuar</Button>
          </PhoneScreen>
        </Scenario>
      </Screens>
    </Example>
  )
}

export function DisplayDontExample() {
  return (
    <Example
      kind="dont"
      label="Um esquema de tela grande, com a barra do navegador e uma página com título e campos. A Bottom Bar flutua embaixo, no centro, sobre o formulário"
    >
      <MiniScreen device="web" overlay={false}>
        <MiniBottomBar className="absolute bottom-2 left-1/2 w-41 -translate-x-1/2" />
      </MiniScreen>
    </Example>
  )
}

// Bottom Bar ou Tabs? ---------------------------------------------------------
// As abas são as da página das Tabs (Resumo, Arquivos e Atividade).

const files: Row[] = [
  { label: "Resumo de agosto", description: "Atualizado hoje" },
  { label: "Plano do projeto", description: "Atualizado ontem" },
]

export function BarOrTabsDoExample() {
  return (
    <Example
      kind="do"
      label="Duas telas de celular. Bottom Bar: Início, com a navegação entre Início, ativo, Buscar, Avisos e Perfil embaixo. Tabs: Projeto Horizonte, com as abas Resumo, Arquivos, ativa, e Atividade em cima da lista de arquivos"
    >
      <Screens>
        <Scenario title="Bottom Bar">
          <PhoneScreen bar={<DemoBar />}>
            <ScreenTitle>Início</ScreenTitle>
            <Rows rows={sectionRows.Início} />
          </PhoneScreen>
        </Scenario>
        <Scenario title="Tabs">
          <PhoneScreen>
            <ScreenTitle>Projeto Horizonte</ScreenTitle>
            <DemoTabs tabs={sections} active={1} />
            <Rows rows={files} />
          </PhoneScreen>
        </Scenario>
      </Screens>
    </Example>
  )
}

const projectSections: Destination[] = [
  { label: "Resumo", icon: DashboardSquare01Icon },
  { label: "Arquivos", icon: File01Icon },
  { label: "Atividade", icon: Clock01Icon },
]

export function BarOrTabsDontExample() {
  return (
    <Example
      kind="dont"
      label="Duas telas de celular. Bottom Bar para conteúdos da página: Projeto Horizonte, com Resumo, Arquivos, ativo, e Atividade na barra de baixo. Tabs como navegação principal: as abas Início, ativa, Buscar, Avisos e Perfil no topo da tela"
    >
      <Screens>
        <Scenario title="Bottom Bar para conteúdos da página">
          <PhoneScreen
            bar={<DemoBar items={projectSections} active="Arquivos" />}
          >
            <ScreenTitle>Projeto Horizonte</ScreenTitle>
            <Rows rows={files} />
          </PhoneScreen>
        </Scenario>
        <Scenario title="Tabs como navegação principal">
          <PhoneScreen>
            <DemoTabs tabs={destinations.map(({ label }) => ({ label }))} />
            <ScreenTitle>Início</ScreenTitle>
            <Rows rows={sectionRows.Início} />
          </PhoneScreen>
        </Scenario>
      </Screens>
    </Example>
  )
}
