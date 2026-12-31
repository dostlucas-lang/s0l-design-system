import {
  Alert02Icon,
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Download01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

import { Example, Scenario } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { MiniScreen, MiniToast, WidthMeasurement } from "../layout/schematic"
import { StaticToast } from "../layout/static-toast"
import { MiniBottomBar } from "./bottom-bar-guidelines"
import { TimeDoDemo, TimeDontDemo } from "./toast-time-demo"

// Regras de uso do Toast. Figma: Documentações DS IB (Rascunho), node
// 62:45649, e Documentações DS APP (Rascunho), node 2163:42150. O Toast é uma
// cópia parada (`StaticToast`), nos 380px do componente.

// Largura (nodes 427:51036 e 2783:14092) -------------------------------------
// Só a cota e o componente. No IB, a máxima é 480px, e no APP a mínima é
// 320px; aqui, as do componente.

const widthToast = {
  color: "warning",
  actions: ["Tentar novamente"],
  children: "Alguns anexos estavam corrompidos e não foram salvos.",
} as const

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="O mesmo Toast, Alguns anexos estavam corrompidos e não foram salvos, com a ação Tentar novamente, nas duas larguras. Máxima: 380px. Mínima: 280px, com o texto em mais linhas"
    >
      <div className="flex w-95 flex-col gap-10">
        <div className="flex flex-col gap-6">
          <WidthMeasurement label="Máx: 380px" />
          <StaticToast {...widthToast} />
        </div>
        <div className="mx-auto flex w-70 flex-col gap-6">
          <WidthMeasurement label="Mín: 280px" />
          <StaticToast {...widthToast} className="w-full" />
        </div>
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de largura do mesmo Toast. Mais de 380px: largo demais, com o texto numa linha longa. Menos de 280px: estreito demais, com o texto quebrado em muitas linhas"
    >
      <div className="flex w-95 flex-col gap-10">
        <div className="flex flex-col gap-6">
          <WidthMeasurement label="> 380px" />
          <FitWidth>
            <StaticToast {...widthToast} className="w-130" />
          </FitWidth>
        </div>
        <div className="mx-auto flex w-55 flex-col gap-6">
          <WidthMeasurement label="< 280px" />
          <StaticToast {...widthToast} className="w-full" />
        </div>
      </div>
    </Example>
  )
}

// Transbordo de texto (nodes 427:51138 e 2783:14363) -------------------------

const overflowToast = {
  color: "danger",
  title: "Erro no envio do documento",
  children:
    "O documento não pôde ser enviado devido a um erro no sistema. Verifique sua conexão e tente novamente.",
} as const

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Toast de erro com o título Erro no envio do documento e a descrição inteira, em várias linhas: O documento não pôde ser enviado devido a um erro no sistema. Verifique sua conexão e tente novamente"
    >
      <StaticToast {...overflowToast} />
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Toast de erro, com a descrição cortada com reticências em uma linha: O documento não pôde ser…"
    >
      {/* O componente nunca trunca: a truncagem entra por classe. */}
      <StaticToast
        {...overflowToast}
        className="[&_[data-slot=toast-description]]:truncate"
      />
    </Example>
  )
}

// Mensagem concisa (nodes 427:51121 e 2783:13501) ----------------------------
// No board, "múltiplos signatários".

export function ConciseDoExample() {
  return (
    <Example
      kind="do"
      label="Toast de sucesso com uma mensagem curta: Documento enviado para a equipe"
    >
      <StaticToast color="success">
        Documento enviado para a equipe.
      </StaticToast>
    </Example>
  )
}

export function ConciseDontExample() {
  return (
    <Example
      kind="dont"
      label="Toast de sucesso com uma mensagem longa, em cinco linhas, que explica o envio e como acompanhar o progresso pelo menu principal"
    >
      <StaticToast color="success">
        O documento foi enviado com sucesso para todas as pessoas da equipe
        cadastradas anteriormente e agora você pode acompanhar o progresso
        acessando a área de documentos enviados no menu principal da plataforma.
      </StaticToast>
    </Example>
  )
}

// Uso de ícones (nodes 427:51061 e 2783:13629) -------------------------------
// As quatro cores do APP. O Neutral com outro ícone não está nos boards: é a
// exceção que o texto cita.

const iconMessages = [
  {
    color: "info",
    wrong: Alert02Icon,
    text: "O envio do documento pode demorar alguns minutos.",
  },
  {
    color: "success",
    wrong: AlertCircleIcon,
    text: "O documento foi enviado com sucesso.",
  },
  {
    color: "warning",
    wrong: CheckmarkCircle02Icon,
    text: "Alguns anexos estavam corrompidos e não foram salvos.",
  },
  {
    color: "danger",
    wrong: InformationCircleIcon,
    text: "Ocorreu um erro ao enviar o documento.",
  },
] as const

export function IconsDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Neutral, com ícone livre: Exportação iniciada, com o ícone de download. Demais cores, com ícone fixo: Info com o ícone de informação, Success com o de confirmação, Warning com o de atenção e Danger com o de erro"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Neutral: ícone livre">
          <StaticToast icon={Download01Icon}>Exportação iniciada.</StaticToast>
        </Scenario>
        <Scenario title="Demais cores: ícone fixo">
          {iconMessages.map(({ color, text }) => (
            <StaticToast key={color} color={color}>
              {text}
            </StaticToast>
          ))}
        </Scenario>
      </div>
    </Example>
  )
}

export function IconsDontExample() {
  return (
    <Example
      kind="dont"
      label="Quatro Toasts com ícones trocados: Info com o ícone de erro, Success com o de atenção, Warning com o de confirmação e Danger com o de informação"
    >
      {/* O componente não deixa trocar o ícone dessas cores. */}
      <div className="flex flex-col gap-6">
        {iconMessages.map(({ color, text, wrong }) => (
          <StaticToast key={color} color={color} icon={wrong}>
            {text}
          </StaticToast>
        ))}
      </div>
    </Example>
  )
}

// Posicionamento (nodes 427:51155 e 2783:13936) ------------------------------
// Esquemas de tela, como no Modal, sem o overlay. As distâncias são
// proporcionais ao esquema (12px no web, como no Empilhamento, e 8px no
// mobile), não as reais: quem dá a medida são as legendas.

const line = "absolute bg-[#9747ff]"

/** A legenda de uma margem: branco sobre o roxo de anotação. */
function MarginBadge({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "absolute bg-[#9747ff] px-1 text-body-small whitespace-nowrap text-white",
        className
      )}
    >
      {label}
    </span>
  )
}

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Três esquemas de tela, com o Toast flutuando sobre a página. Web: no canto inferior direito, a 32px do fundo e a 24px da lateral. Mobile: embaixo e no centro, na largura da tela, com 16px de margem dos lados e do fundo. Mobile com Bottom Bar: 16px acima da barra"
    >
      <div className="flex flex-col items-start gap-10">
        <Scenario title="Web">
          <MiniScreen device="web" overlay={false}>
            <div className="absolute right-3 bottom-3 flex">
              <MiniToast />
              <span className={cn(line, "top-1/2 left-full h-px w-3")} />
              <MarginBadge
                label="24px"
                className="bottom-1/2 left-[calc(100%+2px)] mb-1"
              />
              <span className={cn(line, "top-full left-1/2 h-3 w-px")} />
              <MarginBadge
                label="32px"
                className="top-[calc(100%+12px)] left-1/2 -translate-x-1/2"
              />
            </div>
          </MiniScreen>
        </Scenario>
        <Scenario title="Mobile">
          <MiniScreen device="mobile" overlay={false}>
            <div className="absolute inset-x-2 bottom-2 flex">
              <MiniToast className="w-full" />
              <span className={cn(line, "top-1/2 right-full h-px w-2")} />
              <span className={cn(line, "top-1/2 left-full h-px w-2")} />
              <span className={cn(line, "top-full left-1/2 h-2 w-px")} />
              <MarginBadge
                label="16px"
                className="bottom-1/2 -left-2 mb-2 -translate-x-1/2"
              />
              <MarginBadge
                label="16px"
                className="-right-2 bottom-1/2 mb-2 translate-x-1/2"
              />
              <MarginBadge
                label="16px"
                className="top-[calc(100%+8px)] left-1/2 -translate-x-1/2"
              />
            </div>
          </MiniScreen>
        </Scenario>
        <Scenario title="Mobile com Bottom Bar">
          <MiniScreen device="mobile" overlay={false}>
            <div className="absolute inset-x-2 bottom-2 flex flex-col gap-2">
              <div className="relative flex">
                <MiniToast className="w-full" />
                <span className={cn(line, "top-full left-1/2 h-2 w-px")} />
                <MarginBadge
                  label="16px"
                  className="top-full left-[calc(100%+16px)] -translate-y-1/4"
                />
              </div>
              <MiniBottomBar />
            </div>
          </MiniScreen>
        </Scenario>
      </div>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois esquemas de tela web. Toast em meio ao conteúdo: entre o título e os campos da página, empurrando o formulário. Posicionamento diferente do recomendado: no canto superior esquerdo da tela"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Toast em meio ao conteúdo">
          <MiniScreen
            device="web"
            overlay={false}
            beforeForm={<MiniToast className="h-5 w-full shadow-none" />}
          />
        </Scenario>
        <Scenario title="Posicionamento diferente do recomendado">
          <MiniScreen device="web" overlay={false}>
            <MiniToast className="absolute top-3 left-3" />
          </MiniScreen>
        </Scenario>
      </div>
    </Example>
  )
}

// Tempo de exibição (nodes 427:51428 e 2783:14315) ---------------------------

export function TimeDoExample() {
  return (
    <Example
      kind="do"
      label="Animação com dois Toasts iguais, Aguarde alguns minutos enquanto validamos os dados, que aparecem juntos. O primeiro some depois de 5 segundos. O segundo continua visível enquanto o cursor está em cima dele e só some depois que o cursor sai"
    >
      <TimeDoDemo />
    </Example>
  )
}

export function TimeDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação do mesmo Toast: ele some depois de 5 segundos, com o cursor ainda em cima dele"
    >
      <TimeDontDemo />
    </Example>
  )
}

// Empilhamento (nodes 427:51454 e 2783:14481) --------------------------------
// Dois cenários em cada um, para as duas regras aparecerem. No Fazer do APP,
// os três Toasts repetem a mensagem, o que o Não fazer proíbe: aqui, são
// mensagens diferentes.

function MiniStack({ count }: { count: number }) {
  return (
    <MiniScreen device="web" overlay={false}>
      <div className="absolute right-3 bottom-3 flex flex-col gap-1">
        {Array.from({ length: count }, (_, index) => (
          <MiniToast key={index} className="h-5" />
        ))}
      </div>
    </MiniScreen>
  )
}

export function StackDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Até 3 Toasts: uma página com três Toasts empilhados no canto inferior direito. Mais novos embaixo: do mais antigo para o mais novo, Documento enviado, Link copiado e Alterações salvas"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Até 3 Toasts">
          <MiniStack count={3} />
        </Scenario>
        <Scenario title="Do mais antigo ao mais novo">
          <div className="flex flex-col gap-3">
            <StaticToast color="success">Documento enviado.</StaticToast>
            <StaticToast color="success">Link copiado.</StaticToast>
            <StaticToast color="success">Alterações salvas.</StaticToast>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function StackDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Empilhamento excessivo: uma página com oito Toasts, que cobrem a lateral direita inteira. Mensagens redundantes: três Toasts seguidos sobre a mesma ação, Alterações salvas, As alterações foram salvas e Suas alterações foram salvas com sucesso"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Empilhamento excessivo">
          <MiniStack count={8} />
        </Scenario>
        <Scenario title="Mensagens redundantes">
          <div className="flex flex-col gap-3">
            <StaticToast color="success">Alterações salvas.</StaticToast>
            <StaticToast color="success">
              As alterações foram salvas.
            </StaticToast>
            <StaticToast color="success">
              Suas alterações foram salvas com sucesso.
            </StaticToast>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Ação (nodes 427:51678 e 2783:14495) ----------------------------------------
// O board tem um cenário em cada um: "O documento foi excluído", em Danger, com
// "Tente novamente" (IB) ou "Desfazer" (APP). Aqui, a exclusão é um Success com
// "Desfazer", e o erro e a ação de vários passos têm cenários próprios.

export function ActionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Desfazer: O documento foi excluído, com a ação Desfazer. Repetir tentativa: Não foi possível enviar o documento, com a ação Tentar novamente"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Desfazer">
          <StaticToast color="success" actions={["Desfazer"]}>
            O documento foi excluído.
          </StaticToast>
        </Scenario>
        <Scenario title="Repetir tentativa">
          <StaticToast color="danger" actions={["Tentar novamente"]}>
            Não foi possível enviar o documento.
          </StaticToast>
        </Scenario>
      </div>
    </Example>
  )
}

export function ActionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Erro sem correção: Não foi possível enviar o documento, sem nenhuma ação. Ação com vários passos: Seu cadastro está incompleto, com a ação Preencher cadastro"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Erro sem correção">
          <StaticToast color="danger">
            Não foi possível enviar o documento.
          </StaticToast>
        </Scenario>
        <Scenario title="Ação com vários passos">
          <StaticToast color="warning" actions={["Preencher cadastro"]}>
            Seu cadastro está incompleto.
          </StaticToast>
        </Scenario>
      </div>
    </Example>
  )
}

// Botão "Fechar" (nodes 427:51695 e 2783:14331) ------------------------------

export function CloseDoExample() {
  return (
    <Example
      kind="do"
      label="Toast de sucesso Sua senha foi atualizada com sucesso!, com o botão Fechar à direita"
    >
      <StaticToast color="success">
        Sua senha foi atualizada com sucesso!
      </StaticToast>
    </Example>
  )
}

export function CloseDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Toast, Sua senha foi atualizada com sucesso!, sem o botão Fechar"
    >
      <StaticToast color="success" dismissable={false}>
        Sua senha foi atualizada com sucesso!
      </StaticToast>
    </Example>
  )
}
