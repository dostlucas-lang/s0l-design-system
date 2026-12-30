import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { Example, Scenario } from "../layout/doc"
import { HeightMeasurement, WidthMeasurement } from "../layout/schematic"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import { GroupByHand, Scenarios } from "./checkbox-content"
import {
  backup,
  messages,
  NOTIFICATIONS,
  notifications,
} from "./toggle-switch-content"
import { BinaryDemo, ImmediateDemo } from "./toggle-switch-demos"

// Exemplos de "Fazer" / "Não fazer" do Toggle Switch. Figma: Documentações DS
// IB (Rascunho), node 62:45652, e DS APP (Rascunho), node 2112:10233. O que o
// componente não deixa errar é montado por classes. As comparações com o
// Checkbox, o Radio Button e os Chips são os exemplos das páginas deles.

// Seleção binária (IB node 325:73370, APP 2112:10234) ------------------------
// No Fazer do APP, "Todos" aparece ligado com itens desligados, o que a
// própria regra proíbe: aqui, como no IB.

export function BinaryDoExample() {
  return (
    <Example
      kind="do"
      label="Animação com o Toggle Switch Todos acima de Mensagem via e-mail, via SMS e via WhatsApp. Com só o e-mail ligado, Todos aparece desligado. Um clique em Todos liga os três itens, e outro clique desliga os três"
    >
      <BinaryDemo />
    </Example>
  )
}

export function BinaryDontExample() {
  return (
    <Example
      kind="dont"
      label="O Toggle Switch Todos num estado inventado, meio ligado, com o círculo no meio do controle, acima de Mensagem via e-mail, ligado, e via SMS e via WhatsApp, desligados"
    >
      <div className="flex w-70 flex-col gap-6">
        <div className="flex">
          <ToggleSwitch
            label="Todos"
            className="[&_[data-slot=toggle-switch-button]]:translate-x-2.5"
          />
        </div>
        <Divider />
        <div className="flex flex-col items-start gap-6">
          {messages.map((message, index) => (
            <ToggleSwitch
              key={message}
              label={message}
              defaultChecked={index === 0}
            />
          ))}
        </div>
      </div>
    </Example>
  )
}

// Efeito imediato (IB node 325:73444, APP 2112:10264) ------------------------
// "A mensagem foi enviada", no Toast do board, não é o efeito de ligar a
// opção: aqui, o Toast diz o que mudou.

export function ImmediateDoExample() {
  return (
    <Example
      kind="do"
      label="Animação com Mensagem via e-mail, ligado, via SMS e via WhatsApp, desligados. Um clique em Mensagem via SMS liga a opção na hora, e um Toast confirma: Mensagens via SMS ativadas. Outro clique desliga, e o Toast diz: Mensagens via SMS desativadas"
    >
      <ImmediateDemo />
    </Example>
  )
}

export function ImmediateDontExample() {
  return (
    <Example
      kind="dont"
      label="Mensagem via e-mail, ligado, via SMS e via WhatsApp, desligados, com um botão Aplicar abaixo, que precisa ser clicado para a mudança valer"
    >
      <div className="flex flex-col items-start gap-8">
        <div className="flex flex-col items-start gap-6">
          {messages.map((message, index) => (
            <ToggleSwitch
              key={message}
              label={message}
              defaultChecked={index === 0}
            />
          ))}
        </div>
        <Button size="sm">Aplicar</Button>
      </div>
    </Example>
  )
}

// Com ou sem label? (IB node 325:73475, APP 2112:10281) ----------------------
// O board separa os cenários do Fazer com "ou"; aqui, cada um tem o seu
// título. "Labels genéricas" não tem exemplo nos boards. O Toggle Switch não
// tem grupo no DS: a label é a do Checkbox Group (`GroupByHand`).

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários com o grupo Notificações: Novas mensagens, ligado, e Atualizações, desligado. Label à direita: os controles à esquerda, com a label ao lado. Label à esquerda: as labels à esquerda e os controles alinhados à direita"
    >
      <Scenarios className="w-60">
        <Scenario title="Label à direita">
          <GroupByHand label={NOTIFICATIONS}>
            {notifications.map((label, index) => (
              <ToggleSwitch
                key={label}
                label={label}
                defaultChecked={index === 0}
              />
            ))}
          </GroupByHand>
        </Scenario>
        <Scenario title="Label à esquerda">
          <GroupByHand label={NOTIFICATIONS}>
            {notifications.map((label, index) => (
              <ToggleSwitch
                key={label}
                label={label}
                labelPosition="left"
                defaultChecked={index === 0}
                className="w-full justify-between"
              />
            ))}
          </GroupByHand>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com o grupo Notificações. Sem label: dois Toggle Switches sem texto, sem dizer o que cada um controla. Labels genéricas: três Toggle Switches chamados Ativar, Status e Opção"
    >
      <Scenarios className="w-60">
        <Scenario title="Sem label">
          <GroupByHand label={NOTIFICATIONS}>
            {notifications.map((label, index) => (
              <ToggleSwitch
                key={label}
                aria-label={label}
                defaultChecked={index === 0}
              />
            ))}
          </GroupByHand>
        </Scenario>
        <Scenario title="Labels genéricas">
          <GroupByHand label={NOTIFICATIONS}>
            {["Ativar", "Status", "Opção"].map((label, index) => (
              <ToggleSwitch
                key={label}
                label={label}
                defaultChecked={index === 0}
              />
            ))}
          </GroupByHand>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Transbordo (IB node 325:73509, APP 2112:10305) -----------------------------
// O componente quebra a linha e alinha o controle ao topo: o Não fazer força
// o erro por classes. Títulos iguais aos do Checkbox.

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Toggle Switch ligado, Backup automático, com a descrição inteira em várias linhas e o controle alinhado à primeira linha"
    >
      <div className="w-70">
        <ToggleSwitch defaultChecked {...backup} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com Backup automático. Texto truncado: a descrição cortada com reticências numa linha só. Controle centralizado: a descrição em várias linhas, com o controle no meio da altura do texto"
    >
      <Scenarios className="w-70">
        <Scenario title="Texto truncado">
          <ToggleSwitch
            defaultChecked
            {...backup}
            className="[&_[data-slot=toggle-switch-description]]:truncate"
          />
        </Scenario>
        <Scenario title="Controle centralizado">
          <ToggleSwitch defaultChecked {...backup} className="items-center" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Área de seleção (IB node 325:73530, APP 2112:10338) ------------------------
// Os 40px estão no componente, 8px a mais em cima e embaixo da label (o
// `::before` medido pelo TapAreas; o `py-2` só abre o espaço para a marca).

const AREA_LABEL = "Receber notificações"

const wholeField: TapArea[] = [
  {
    selector: "[data-slot=toggle-switch-field]",
    before: true,
    cursor: { x: 0.55, y: 0.75 },
  },
]
const thumbOnly: TapArea[] = [
  {
    selector: "[data-slot=toggle-switch-button]",
    cursor: { x: 0.6, y: 0.7 },
  },
]

export function AreaDoExample() {
  return (
    <Example
      kind="do"
      label="Toggle Switch ligado, Receber notificações, com a área de seleção em roxo cobrindo o controle e a label: cotas de 100% de largura e 40px de altura, e a mão tocando a label"
    >
      <div className="inline-grid w-max grid-cols-[auto_auto] gap-2">
        <span />
        <WidthMeasurement label="100%" />
        <HeightMeasurement label="40px" />
        <TapAreas areas={wholeField} className="flex py-2">
          <ToggleSwitch defaultChecked label={AREA_LABEL} />
        </TapAreas>
      </div>
    </Example>
  )
}

export function AreaDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Toggle Switch, com a área de seleção em roxo só sobre o thumb, de 18 por 18px, e a mão tocando nele"
    >
      <div className="inline-grid w-max grid-cols-[auto_auto] gap-2">
        <span />
        {/* O thumb ligado começa a 23px da borda do controle. */}
        <WidthMeasurement label="18px" className="ml-[23px] w-[18px]" />
        <HeightMeasurement label="18px" className="my-[3px] h-[18px]" />
        <TapAreas areas={thumbOnly} className="flex">
          <ToggleSwitch defaultChecked label={AREA_LABEL} />
        </TapAreas>
      </div>
    </Example>
  )
}
