import {
  AlertCircleIcon,
  ChartColumnIcon,
  FavouriteIcon,
  Folder01Icon,
  Search01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import type { ReactNode } from "react"

import { Alert, AlertAction } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { InputSearch } from "@/components/ui/input-search"
import { Skeleton } from "@/components/ui/skeleton"

import { AnnotationLabel, Example } from "../layout/doc"
import { ContainerFrame, WidthMeasurement } from "../layout/schematic"
import { Empty, MembersEmpty, ProjectsEmpty } from "./empty-state-content"

// Exemplos das regras de uso do Empty State. Figma: Documentações DS APP
// (Rascunho), seção Doc (node 2397:1482), e Documentações DS IB (Rascunho),
// seção Doc (node 61:45590). O conteúdo bancário dos boards virou o de uma
// equipe com projetos (veja empty-state-content.tsx). O Empty State tem
// 320px, a largura dos boards, salvo nos exemplos de largura.

/** Cenário com título roxo em cima: 24px até o conteúdo. */
function Scenario({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{title}</AnnotationLabel>
      {children}
    </div>
  )
}

// Conteúdo e mensagem -----------------------------------------------------

// Board: "Nenhum cartão vinculado" (Fazer) e "Erro 404" (Não fazer), nodes
// 2739:25494 e 2739:25497.
export function MessageDoExample() {
  return (
    <Example
      kind="do"
      label="Empty State com o título Nenhum projeto criado, a descrição Crie um projeto para organizar as tarefas da equipe e a ação Criar projeto"
    >
      <ProjectsEmpty className="w-80" />
    </Example>
  )
}

export function MessageDontExample() {
  return (
    <Example
      kind="dont"
      label="Empty State com o título vago Erro 404, a descrição técnica Sua solicitação causou um erro inesperado e nenhuma ação"
    >
      <Empty
        icon={AlertCircleIcon}
        title="Erro 404"
        description="Sua solicitação causou um erro inesperado."
        className="w-80"
      />
    </Example>
  )
}

// Largura e layout --------------------------------------------------------

// Board APP (node 2739:25858): o Mínimo com a cota e o Empty State
// centralizado num contêiner; board IB (node 427:32439): o Máximo dentro de
// uma seção, com as áreas que sobram dos lados. O texto do APP diz 180px, e
// a cota do board diz 240px: segue o texto. O máximo é o do componente
// (360px, `max-w-90`), não os 480px do IB (decisão aprovada). O componente
// não tem largura mínima: os 180px são aplicados por classe (`w-45`), como
// quem usa o componente faria.

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura do Empty State Nenhum projeto criado, com as ações Criar projeto e Importar. Mínimo: 180px, com as ações empilhadas em toda a largura. Máximo: 360px, centralizado num contêiner mais largo, com as áreas que sobram dos lados marcadas e as ações lado a lado"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex w-45 flex-col gap-4">
          <WidthMeasurement label="Mínimo: 180px" />
          <ProjectsEmpty two className="w-45" />
        </div>
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="Máximo: 360px" className="w-90" />
          <ContainerFrame margins>
            <ProjectsEmpty
              direction="inline"
              two
              className="relative mx-auto"
            />
          </ContainerFrame>
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Três erros de largura do mesmo Empty State. Menos de 180px: com 144px e as ações lado a lado, cortadas em Cri… e Imp…. Largura total: o Empty State ocupando o contêiner inteiro, sobre as áreas dos lados. Alinhado à esquerda: o ícone, o texto e as ações encostados à esquerda do contêiner"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex w-36 flex-col gap-4">
          <WidthMeasurement label="< 180px" />
          {/* Só no Não fazer: os botões encolhem e truncam, em vez de
              passarem da largura do Empty State. */}
          <Empty
            icon={Folder01Icon}
            title="Nenhum projeto criado"
            description="Crie um projeto para organizar as tarefas da equipe."
            direction="inline"
            className="w-36 [&_[data-slot=button]]:min-w-0 [&_[data-slot=button]]:shrink [&_[data-slot=button]]:px-3"
            actions={
              <>
                <Button>
                  <span className="truncate">Criar projeto</span>
                </Button>
                <Button variant="secondary">
                  <span className="truncate">Importar</span>
                </Button>
              </>
            }
          />
        </div>
        <div className="flex flex-col items-center gap-4">
          <WidthMeasurement label="> 360px" className="w-100" />
          {/* O componente limita a largura a 360px: a classe `max-w-none`
              monta o erro, como quem sobrescrevesse o limite. */}
          <ContainerFrame margins>
            <ProjectsEmpty
              direction="inline"
              two
              className="relative max-w-none"
            />
          </ContainerFrame>
        </div>
        <Scenario title="Alinhado à esquerda">
          {/* O componente centraliza tudo: as classes alinham à esquerda,
              como no board. */}
          <ContainerFrame className="px-6">
            <ProjectsEmpty
              direction="inline"
              two
              className="items-start text-left [&_[data-slot=empty-state-actions]]:justify-start [&_[data-slot=empty-state-header]]:items-start"
            />
          </ContainerFrame>
        </Scenario>
      </div>
    </Example>
  )
}

// Transbordo --------------------------------------------------------------

// Board: nodes 2739:25586 e 2739:25589 ("Você ainda não possui chaves Pix
// cadastradas para recebimentos").

function LongEmpty({ truncate = false }: { truncate?: boolean }) {
  return (
    <Empty
      icon={Folder01Icon}
      title="Você ainda não tem projetos criados nesta equipe"
      description="Crie um projeto para organizar as tarefas e acompanhar as entregas da equipe."
      actions={<Button>Criar projeto</Button>}
      // Só no Não fazer: força a truncagem com reticências.
      className={
        truncate
          ? "w-80 [&_[data-slot=empty-state-description]]:truncate [&_[data-slot=empty-state-title]]:truncate"
          : "w-80"
      }
    />
  )
}

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Empty State com o título longo Você ainda não tem projetos criados nesta equipe, quebrando em duas linhas, a descrição completa em duas linhas e a ação Criar projeto"
    >
      <LongEmpty />
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Empty State com o título e a descrição cortados em uma linha com reticências"
    >
      <LongEmpty truncate />
    </Example>
  )
}

// Ações -------------------------------------------------------------------

// Board: nodes 2739:25682 e 2739:25685 ("Você ainda não realizou
// transferências" e "Nenhuma movimentação encontrada"). O Não fazer usa o
// mesmo título do Fazer, para mostrar só a diferença da regra.

export function ActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Empty State Nenhum membro na equipe, com a descrição Convide pessoas para colaborar nos projetos da equipe e a ação principal Convidar"
    >
      <MembersEmpty className="w-80" />
    </Example>
  )
}

export function ActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Empty State Nenhum membro na equipe, com a descrição genérica Consulte informações para começar e nenhuma ação"
    >
      <Empty
        icon={UserGroupIcon}
        title="Nenhum membro na equipe"
        description="Consulte informações para começar."
        className="w-80"
      />
    </Example>
  )
}

// Uso de ícone ------------------------------------------------------------

// Board: nodes 2739:25774 e 2739:25777 ("Ainda não há dados suficientes"),
// com o ícone de gráfico no Fazer e o de coração no Não fazer.

function ReportsEmpty({ icon }: { icon: typeof ChartColumnIcon }) {
  return (
    <Empty
      icon={icon}
      title="Ainda não há dados suficientes"
      description="Os relatórios aparecem conforme as tarefas forem concluídas."
      actions={<Button>Ver tarefas</Button>}
      className="w-80"
    />
  )
}

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="Empty State Ainda não há dados suficientes, sobre relatórios, com o ícone de gráfico de colunas e a ação Ver tarefas"
    >
      <ReportsEmpty icon={ChartColumnIcon} />
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Empty State sobre relatórios com o ícone de coração, sem relação com a mensagem"
    >
      <ReportsEmpty icon={FavouriteIcon} />
    </Example>
  )
}

// Empty State ou Skeleton? ------------------------------------------------

// Board: nodes 2739:26039 e 2739:26042. A busca por uma pessoa sem
// resultado (Empty State) e a lista carregando (Skeleton), com o Input
// Search real.

const SEARCH = "Adriana Cunha"

function SearchEmpty({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex w-80 flex-col gap-6">
      <InputSearch defaultValue={SEARCH} />
      <Empty icon={Search01Icon} title={title} description={description} />
    </div>
  )
}

export function SkeletonDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Empty State: a busca por Adriana Cunha sem resultado, com o Empty State Nenhum resultado encontrado, Revise os termos de busca e tente novamente. Skeleton: o campo de busca vazio e cinco linhas de Skeleton enquanto a lista carrega"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Empty State">
          <SearchEmpty
            title="Nenhum resultado encontrado"
            description="Revise os termos de busca e tente novamente."
          />
        </Scenario>
        <Scenario title="Skeleton">
          <div className="flex w-80 flex-col gap-6">
            <InputSearch />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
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
      label="A busca por Adriana Cunha ainda carregando, com um Empty State Aguarde, Buscando resultados… no lugar do Skeleton"
    >
      <SearchEmpty title="Aguarde" description="Buscando resultados…" />
    </Example>
  )
}

// Empty State ou Alert? ---------------------------------------------------

// Board: nodes 2739:26222 e 2739:26225. O aviso de manutenção era do Pix;
// aqui, das notificações.

const OUTAGE_TITLE = "Notificações indisponíveis"
const OUTAGE =
  "As notificações estão indisponíveis devido a uma manutenção programada. O serviço será restabelecido em breve."

export function AlertDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Empty State: Nenhum membro na equipe, com a ação Convidar. Alert: um aviso Notificações indisponíveis, sobre uma manutenção programada"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Empty State">
          <MembersEmpty className="w-80" />
        </Scenario>
        <Scenario title="Alert">
          <Alert
            color="warning"
            direction="stacked"
            title={OUTAGE_TITLE}
            className="w-80"
          >
            {OUTAGE}
          </Alert>
        </Scenario>
      </div>
    </Example>
  )
}

export function AlertDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com as funções trocadas. Empty State usado como Alert: o aviso de manutenção das notificações num Empty State. Alert usado como Empty State: Nenhum membro na equipe num Alert de aviso, com a ação Convidar"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Empty State usado como Alert">
          <Empty
            icon={AlertCircleIcon}
            title={OUTAGE_TITLE}
            description={OUTAGE}
            className="w-80"
          />
        </Scenario>
        <Scenario title="Alert usado como Empty State">
          <Alert
            color="warning"
            direction="stacked"
            title="Nenhum membro na equipe"
            actions={<AlertAction>Convidar</AlertAction>}
            className="w-80"
          >
            Convide pessoas para colaborar nos projetos da equipe.
          </Alert>
        </Scenario>
      </div>
    </Example>
  )
}
