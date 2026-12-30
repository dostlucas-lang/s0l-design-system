import { DataItem } from "@/components/ui/data-item"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import {
  HeightMeasurement,
  MarginFrame,
  PartTip,
  StaticTooltip,
  TooltipBox,
  WidthMeasurement,
  type TooltipAlign,
} from "../layout/schematic"
import { Scenarios } from "./checkbox-content"
import { InfoTrigger, SHARE, ShareButton, SLA } from "./tooltip-content"
import { InteractionDoDemo, InteractionDontDemo } from "./tooltip-demos"

// Exemplos de "Fazer" / "Não fazer" do Tooltip. Figma: Documentações DS IB
// (Rascunho) e DS APP (Rascunho), node 62:45651 nos dois. O Tooltip real abre
// num portal e muda de lado sozinho: aqui, a cópia parada (`TooltipBox` e
// `StaticTooltip`).

// Largura e transbordo (IB node 428:54152, APP 2181:1041) --------------------
// No IB, o primeiro Tooltip quebra a linha antes dos 240px: aqui, uma linha
// só, como no APP e no componente.

const FILE_TIP = "Arquivos acima de 25 MB podem demorar mais para carregar."

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Dois Tooltips com as cotas de largura. Menor que 240px: a caixa se ajusta ao texto curto, Salvo há 2 minutos. Máximo de 240px: um texto maior, que quebra em duas linhas"
    >
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col gap-3">
          <WidthMeasurement label="< 240px: hug contents" />
          <TooltipBox className="self-center">
            Salvo há 2 minutos por você
          </TooltipBox>
        </div>
        <div className="flex w-60 flex-col gap-3">
          <WidthMeasurement label="Máx: 240px" />
          <TooltipBox className="w-60">{FILE_TIP}</TooltipBox>
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Label truncada: um Tooltip de 240px com o texto cortado com reticências. Acima da largura máxima: um Tooltip mais largo que 240px, com a cota"
    >
      <Scenarios className="w-80">
        <Scenario title="Label truncada">
          <TooltipBox className="w-60">
            <span className="truncate">{FILE_TIP}</span>
          </TooltipBox>
        </Scenario>
        <Scenario title="Acima da largura máxima">
          <div className="flex flex-col gap-3">
            <WidthMeasurement label="> 240px" />
            <TooltipBox className="w-80 max-w-none">
              {FILE_TIP} Aguarde o envio terminar antes de fechar a página.
            </TooltipBox>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Label concisa (IB node 428:54178, APP 2182:1203) ---------------------------
// No IB, o texto longo tem 4 linhas, o máximo permitido: aqui, passa de 4,
// como no APP. "Múltiplos tópicos" e "linguagem vaga" não têm exemplo nos
// boards.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Tooltip com um texto curto e direto: O link expira após 24h sem uso."
    >
      <TooltipBox>O link expira após 24h sem uso.</TooltipBox>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários. Texto longo: a mesma informação sobre o link em mais de quatro linhas. Vários tópicos: o prazo do link, quem pode editar e o tamanho dos arquivos no mesmo Tooltip. Texto vago: O link pode parar de funcionar em algum momento."
    >
      <Scenarios className="w-60">
        <Scenario title="Texto longo">
          <TooltipBox>
            Este link de compartilhamento possui uma política de expiração
            automática, configurada para ocorrer após um período de 24 horas
            consecutivas sem qualquer tipo de utilização por parte das pessoas
            convidadas.
          </TooltipBox>
        </Scenario>
        <Scenario title="Vários tópicos">
          <TooltipBox>
            O link expira em 24h. Só administradores podem editar. Envie
            arquivos de até 25 MB.
          </TooltipBox>
        </Scenario>
        <Scenario title="Texto vago">
          <TooltipBox>
            O link pode parar de funcionar em algum momento.
          </TooltipBox>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Posicionamento (IB node 428:54193, APP 2182:1252) --------------------------
// As seis posições dos boards, com as das bordas lado a lado (nos boards, uma
// por linha). As margens de 24px estão no componente (decisão da pessoa).

function Placed({
  side,
  align,
}: {
  side: "top" | "bottom"
  align: TooltipAlign
}) {
  const gap = (
    <HeightMeasurement
      label="16px"
      className={
        align === "end"
          ? "absolute right-full h-4 pr-2"
          : "absolute left-full h-4 flex-row-reverse pl-2"
      }
    />
  )
  return (
    // 80px: o botão (32), a distância (16) e o Tooltip (32). A caixa invisível
    // tem a largura do Tooltip, e a cota fica ao lado dela.
    <div className="relative flex h-20 w-24">
      <div
        className={
          (side === "top" ? "items-end " : "items-start ") +
          {
            start: "justify-start",
            center: "justify-center",
            end: "justify-end",
          }[align] +
          " flex w-full"
        }
      >
        <StaticTooltip side={side} align={align} label={SHARE}>
          <ShareButton />
        </StaticTooltip>
      </div>
      <div className="absolute inset-x-0 top-8 h-4">{gap}</div>
    </div>
  )
}

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="A largura da tela, com as margens laterais de 24px em roxo, e seis Tooltips Compartilhar, cada um a 16px do seu botão. No alto da tela, o Tooltip abre abaixo do botão; no pé, acima. No meio, fica centralizado; perto da borda esquerda, alinhado ao início do botão; perto da direita, ao fim. O pointer aponta sempre para o botão"
    >
      <MarginFrame className="h-auto flex-col items-stretch gap-10 py-8">
        <div className="flex justify-center">
          <Placed side="bottom" align="center" />
        </div>
        {(["bottom", "top"] as const).map((side) => (
          <div key={side} className="flex justify-between">
            <Placed side={side} align="start" />
            <Placed side={side} align="end" />
          </div>
        ))}
        <div className="flex justify-center">
          <Placed side="top" align="center" />
        </div>
      </MarginFrame>
    </Example>
  )
}

// "Não sobreponha conteúdo importante" não tem exemplo nos boards.
export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Fora da área visível: um botão perto da borda esquerda, com o Tooltip fixo no centro dele, que passa da margem e da borda da tela. Sobre conteúdo importante: o Tooltip do ícone de Prazo de entrega cobre quase todo o endereço de entrega, logo acima"
    >
      <div className="flex w-95 flex-col gap-10">
        <Scenario title="Fora da área visível">
          <MarginFrame className="h-36 items-end pb-8">
            <StaticTooltip label="Compartilhar arquivo">
              <ShareButton />
            </StaticTooltip>
          </MarginFrame>
        </Scenario>
        <Scenario title="Sobre conteúdo importante">
          <PartTip
            selector="[data-slot=tooltip-trigger]"
            tip="Conta a partir da confirmação do pagamento."
          >
            <div className="flex flex-col gap-2">
              <DataItem
                label="Endereço de entrega"
                value="Avenida das Palmeiras, 1250, apto 32, São Paulo"
              />
              <DataItem
                label="Prazo de entrega"
                labelInfo="Conta a partir da confirmação do pagamento."
                value="5 dias úteis"
              />
            </div>
          </PartTip>
        </Scenario>
      </div>
    </Example>
  )
}

// Informação complementar (IB node 428:54240; no APP, "Quando usar", node
// 2182:1301) -----------------------------------------------------------------

function TermWithTip({ term, tip }: { term: string; tip: string }) {
  return (
    <div className="flex items-center justify-center gap-2 pt-16">
      <span className="text-label-medium text-text-primary">{term}</span>
      <StaticTooltip label={tip}>
        <InfoTrigger />
        <Cursor className="absolute top-1/2 left-1/2" />
      </StaticTooltip>
    </div>
  )
}

export function ComplementDoExample() {
  return (
    <Example
      kind="do"
      label="A sigla SLA com um ícone de informação ao lado. Com a mão sobre o ícone, o Tooltip explica: Tempo máximo para responder a uma solicitação."
    >
      <div className="flex w-60 justify-center">
        <TermWithTip term="SLA" tip={SLA} />
      </div>
    </Example>
  )
}

// Um cenário para cada regra: nos boards, só a informação crítica.
export function ComplementDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários com um ícone de informação ao lado do texto e o Tooltip aberto. Informação crítica: Excluir conta, com o aviso de que os dados não poderão ser recuperados. Instrução essencial: Senha, com a regra de no mínimo 8 caracteres. Conteúdo sempre necessário: Total do pedido, com o valor de R$ 1.250,00"
    >
      <Scenarios className="w-70">
        <Scenario title="Informação crítica">
          <TermWithTip
            term="Excluir conta"
            tip="Seus dados não poderão ser recuperados."
          />
        </Scenario>
        <Scenario title="Instrução essencial">
          <TermWithTip term="Senha" tip="Use 8 caracteres ou mais." />
        </Scenario>
        <Scenario title="Conteúdo sempre necessário">
          <TermWithTip term="Total do pedido" tip="R$ 1.250,00" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Interação (IB node 428:54265, APP 2182:1350) -------------------------------

export function InteractionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação com três cenários de um ícone de informação. Hover: o Tooltip aparece quando a mão entra no ícone e some quando ela sai. Foco, pelo teclado: aparece quando o ícone recebe o foco e some quando perde. Toque, em telas sem mouse: aparece ao tocar no ícone e some ao tocar fora"
    >
      <InteractionDoDemo />
    </Example>
  )
}

export function InteractionDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação com três cenários de um ícone de informação. Só com clique: a mão fica sobre o ícone e nada aparece até o clique. Tocar e segurar: o Tooltip só aparece depois de um segundo com o dedo no ícone. Fixo na tela: o Tooltip fica sempre aberto, sem interação"
    >
      <InteractionDontDemo />
    </Example>
  )
}
