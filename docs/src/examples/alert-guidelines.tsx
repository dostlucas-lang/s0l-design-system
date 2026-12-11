import type { CSSProperties, ReactNode } from "react"
import { Alert02Icon } from "@hugeicons/core-free-icons"

import { Alert, AlertAction } from "@/components/ui/alert"
import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

import { AnnotationLabel, Example } from "../layout/doc"
import { MiniAlert, MiniButton, MiniPage, MiniToast } from "../layout/schematic"

import frameWidth from "../assets/frame-width.svg"

// Exemplos de "Fazer" / "Não fazer" do Alert. Regras de texto, ícone e ação
// usam o Alert real com mensagens plausíveis; regras de lugar na página
// (posicionamento, quantidade por bloco, Alert ou Toast) usam a página em
// miniatura, com o Alert e o Toast em miniatura (`MiniAlert`, `MiniToast`).
// Largura segue o Figma; nos demais, ainda sem board do Alert, medidas do
// componente e dos esqueletos do Button.

/** As ações do formulário da página em miniatura. */
const formActions = (
  <>
    <MiniButton variant="ghost" />
    <span className="flex-1" />
    <MiniButton variant="secondary" />
    <MiniButton variant="primary" />
  </>
)

/** Um cenário de uma coluna de cenários, com a legenda roxa em cima. */
function Scenario({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationLabel>{label}</AnnotationLabel>
      {children}
    </div>
  )
}

// Largura -----------------------------------------------------------------

// Figma: [S0L] Design System Documentação, .Example Do e Don't da Largura
// (nodes 74:3482 e 74:3497). As anotações são do Figma, no roxo #9747FF (não
// é token): cota com legenda em cima (.Measurements Width Top) e, no Máximo,
// a moldura do contêiner pai (.Frame Width, asset baixado do Figma). O Alert
// do Máximo é o real, numa largura grande e reduzido na proporção (41,72%),
// como no Figma, para caber no box.

/** O Alert de aviso dos exemplos de largura (texto e ação do Figma). */
function PlanAlert({
  direction,
  className,
  style,
}: {
  direction: "inline" | "stacked"
  className?: string
  style?: CSSProperties
}) {
  return (
    <Alert
      color="warning"
      direction={direction}
      title="Plano vencendo"
      actions={<AlertAction>Renovar</AlertAction>}
      dismissible
      className={className}
      style={style}
    >
      Renove em até 3 dias para manter acesso aos relatórios
    </Alert>
  )
}

/**
 * .Measurements Width Top: a legenda (Body/Medium) e, 8px abaixo, a cota de
 * 8px com marcas nas pontas, na largura do pai. 40px de altura.
 */
function WidthMeasurement({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <p className="text-body-medium leading-[1.5] whitespace-nowrap text-[#9747ff]">
        {label}
      </p>
      <span className="relative block h-2 w-full">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#9747ff]" />
        <span className="absolute inset-y-0 left-0 w-px bg-[#9747ff]" />
        <span className="absolute inset-y-0 right-0 w-px bg-[#9747ff]" />
      </span>
    </div>
  )
}

/**
 * Escala do Alert do Máximo no Figma: o padding de 16px aparece com 6,675px.
 * A largura real do Alert é a da tela dividida por ela.
 */
const MAX_SCALE = 6.675 / 16

/**
 * O Máximo (320 × 99px): a cota de 300px e, 16px abaixo, a moldura do
 * contêiner (320 × 43px), com as áreas de 10px dos lados e o Alert a 10px
 * do topo. `alertWidth` é a largura do Alert na tela: 300px entre as
 * áreas, ou 310px no Não fazer, cobrindo a área da direita. A cota fica
 * com 300px nos dois, como no Figma.
 */
function MaxWidthBlock({
  label,
  alertWidth,
}: {
  label: string
  alertWidth: number
}) {
  return (
    <div className="relative h-[99px] w-80 shrink-0">
      <WidthMeasurement
        label={label}
        className="absolute top-0 left-2.5 w-75"
      />
      <PlanAlert
        direction="inline"
        className="absolute top-[66px] left-2.5 origin-top-left"
        style={{
          width: alertWidth / MAX_SCALE,
          transform: `scale(${MAX_SCALE})`,
        }}
      />
      <img
        src={frameWidth}
        alt=""
        className="absolute top-14 left-0 h-[43.39px] w-80"
      />
    </div>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Duas anotações de largura do Alert de aviso Plano vencendo, com a ação Renovar. Máximo: 100% do contêiner pai, com o Alert em uma linha ocupando toda a largura entre as áreas do contêiner. Mínimo: 320px, com o Alert na direção Stacked"
    >
      <div className="flex flex-col items-center gap-10">
        <MaxWidthBlock label="Máximo: 100% do contêiner pai" alertWidth={300} />
        <div className="flex w-80 flex-col gap-4">
          <WidthMeasurement label="Mínimo: 320px" />
          <PlanAlert direction="stacked" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Duas anotações de largura do Alert de aviso Plano vencendo, com a ação Renovar. Largura excessiva: maior que 100% do contêiner pai, com o Alert cobrindo a área do contêiner à direita. Muito estreito: menos de 320px, com o Alert de 280px e o texto quebrando em três linhas"
    >
      <div className="flex flex-col items-center gap-10">
        <MaxWidthBlock
          label="Largura excessiva: > 100% do contêiner pai"
          alertWidth={310}
        />
        <div className="flex w-70 flex-col gap-4">
          <WidthMeasurement label="Muito estreito: < 320px" />
          <PlanAlert direction="stacked" />
        </div>
      </div>
    </Example>
  )
}

// Transbordo de texto -----------------------------------------------------

function SyncAlert({ truncate = false }: { truncate?: boolean }) {
  return (
    <Alert
      color="danger"
      direction="stacked"
      title="Falha na sincronização"
      // Só no Não fazer: força a truncagem com reticências.
      className={
        truncate
          ? "w-80 [&_[data-slot=alert-description]]:truncate [&_[data-slot=alert-title]]:truncate"
          : "w-80"
      }
    >
      Não foi possível sincronizar 3 contatos. Preencha os campos obrigatórios e
      tente de novo.
    </Alert>
  )
}

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Alert de erro Falha na sincronização, com a descrição completa quebrando em várias linhas: Não foi possível sincronizar 3 contatos. Preencha os campos obrigatórios e tente de novo."
    >
      <SyncAlert />
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Alert Falha na sincronização com a descrição cortada em uma linha com reticências: Não foi possível sincronizar 3 contatos…"
    >
      <SyncAlert truncate />
    </Example>
  )
}

// Mensagem concisa --------------------------------------------------------

export function ConciseDoExample() {
  return (
    <Example
      kind="do"
      label="Alert de erro com uma mensagem curta, em duas linhas: Não foi possível enviar o arquivo. Use um PDF de até 10 MB."
    >
      <Alert color="danger" className="w-80">
        Não foi possível enviar o arquivo. Use um PDF de até 10 MB.
      </Alert>
    </Example>
  )
}

export function ConciseDontExample() {
  return (
    <Example
      kind="dont"
      label="Alert de erro com uma mensagem longa e vaga, em várias linhas, que fala de diversos motivos possíveis sem dizer o que fazer"
    >
      <Alert color="danger" className="w-80">
        Infelizmente ocorreu um problema durante o processo de envio do arquivo
        selecionado, que pode ter acontecido por diversos motivos, como o
        tamanho, o formato ou a sua conexão. Tente novamente mais tarde ou entre
        em contato com o suporte.
      </Alert>
    </Example>
  )
}

// Uso de ícones -----------------------------------------------------------

export function IconsDoExample() {
  return (
    <Example
      kind="do"
      label="Alert de sucesso Pagamento confirmado, com o ícone de check em círculo da cor Success"
    >
      <Alert color="success" className="w-80">
        Pagamento confirmado.
      </Alert>
    </Example>
  )
}

export function IconsDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Alert de sucesso Pagamento confirmado, mas com um ícone de triângulo de alerta, que indica erro"
    >
      <Alert
        color="success"
        icon={<HugeiconsIcon icon={Alert02Icon} />}
        className="w-80"
      >
        Pagamento confirmado.
      </Alert>
    </Example>
  )
}

// Posicionamento ----------------------------------------------------------

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Página em esqueleto com uma seção de texto e, abaixo, um formulário. O Alert de erro fica logo acima dos campos do formulário"
    >
      <MiniPage section actions={formActions} beforeForm={<MiniAlert />} />
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="A mesma página com o Alert de erro no topo, logo abaixo da barra superior e antes da seção de texto, longe do formulário a que se refere"
    >
      <MiniPage section actions={formActions} top={<MiniAlert />} />
    </Example>
  )
}

// Quantidade por bloco ----------------------------------------------------

export function PerBlockDoExample() {
  return (
    <Example
      kind="do"
      label="Página em esqueleto com um formulário e um único Alert de erro acima dos campos"
    >
      <MiniPage actions={formActions} beforeForm={<MiniAlert />} />
    </Example>
  )
}

export function PerBlockCautionExample() {
  return (
    <Example
      kind="caution"
      label="A mesma página com três Alerts empilhados acima dos campos: um de erro, um de aviso e um de informação"
    >
      <MiniPage
        actions={formActions}
        beforeForm={
          <>
            <MiniAlert />
            <MiniAlert color="warning" />
            <MiniAlert color="info" />
          </>
        }
      />
    </Example>
  )
}

// Ação --------------------------------------------------------------------

export function ActionDoExample() {
  return (
    <Example
      kind="do"
      label="Alert de erro Não foi possível enviar o arquivo, com a ação Tentar novamente ao lado do texto"
    >
      <Alert
        color="danger"
        actions={<AlertAction>Tentar novamente</AlertAction>}
        className="w-80"
      >
        Não foi possível enviar o arquivo.
      </Alert>
    </Example>
  )
}

export function ActionDontExample() {
  return (
    <Example
      kind="dont"
      label="Alert de erro Não foi possível enviar o arquivo. Tente novamente., que pede a ação no texto, sem botão"
    >
      <Alert color="danger" className="w-80">
        Não foi possível enviar o arquivo. Tente novamente.
      </Alert>
    </Example>
  )
}

// Botão "Fechar" ----------------------------------------------------------

export function CloseDoExample() {
  return (
    <Example
      kind="do"
      label="Alert de informação Os dados são atualizados a cada 15 minutos, com o botão Fechar à direita"
    >
      <Alert color="info" dismissible className="w-80">
        Os dados são atualizados a cada 15 minutos.
      </Alert>
    </Example>
  )
}

export function CloseDontExample() {
  return (
    <Example
      kind="dont"
      label="Alert de erro Preencha o CPF para concluir o cadastro, que impede o envio, com o botão Fechar à direita"
    >
      <Alert color="danger" dismissible className="w-80">
        Preencha o CPF para concluir o cadastro.
      </Alert>
    </Example>
  )
}

// Alert ou Toast? ---------------------------------------------------------

export function AlertOrToastDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários na mesma página em esqueleto: o Alert, acima dos campos do formulário, no fluxo da página; e o Toast, flutuando sobre a página no canto inferior direito"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario label="Alert: no fluxo, junto do formulário">
          <MiniPage actions={formActions} beforeForm={<MiniAlert />} />
        </Scenario>
        <Scenario label="Toast: flutuante, sobre o conteúdo">
          <MiniPage actions={formActions} floating={<MiniToast />} />
        </Scenario>
      </div>
    </Example>
  )
}

export function AlertOrToastDontExample() {
  return (
    <Example
      kind="dont"
      label="Os papéis trocados: o Alert flutuando sobre a página no canto inferior direito; ou o Toast fixo acima dos campos do formulário"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario label="Alert flutuando sobre o conteúdo">
          <MiniPage
            actions={formActions}
            floating={<MiniAlert className="w-30 shadow-md" />}
          />
        </Scenario>
        <AnnotationLabel>ou</AnnotationLabel>
        <Scenario label="Toast fixo no formulário">
          <MiniPage
            actions={formActions}
            beforeForm={<MiniToast className="w-full" />}
          />
        </Scenario>
      </div>
    </Example>
  )
}
