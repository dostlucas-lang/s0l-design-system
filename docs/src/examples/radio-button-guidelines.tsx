import { Card } from "@/components/ui/card"
import { RadioButton, RadioGroup } from "@/components/ui/radio-button"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { Example, Scenario } from "../layout/doc"
import { HeightMeasurement, WidthMeasurement } from "../layout/schematic"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import {
  GroupByHand,
  people,
  Scenarios,
  settings,
  Switches,
  WithApply,
} from "./checkbox-content"
import { OpenSelect } from "./input-select-guidelines"
import {
  adminDescription,
  DATE_LABEL,
  dates,
  LoneRadio,
  memberDescription,
  PROFILE_LABEL,
  profiles,
  Radios,
} from "./radio-button-content"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Radio Button. Figma:
// Documentações DS IB (Rascunho) e DS APP (Rascunho), node 61:45594 nos dois.
// O que o componente não deixa errar é montado por classes ou fora do grupo.
// Os exemplos de "Radio Button ou Checkbox?" são os do Checkbox.

// Com ou sem label? (IB node 427:42882, APP 2101:15038) ----------------------
// O Card real, com o conteúdo livre: o título e a descrição dão o contexto do
// Radio Button sem label.

const cards = [
  { title: profiles[0], description: adminDescription },
  { title: profiles[1], description: memberDescription },
]

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois Cards, cada um com um título, uma descrição e um Radio Button sem label à direita. Administrador, marcado: ${adminDescription} Colaborador, desmarcado: ${memberDescription}`}
    >
      <RadioGroup aria-label={PROFILE_LABEL} value={profiles[0]}>
        {cards.map(({ title, description }) => (
          <Card key={title} className="w-80">
            <div className="flex w-full items-start gap-4">
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-label-medium text-text-primary">
                  {title}
                </span>
                <span className="text-body-small text-text-secondary">
                  {description}
                </span>
              </div>
              <RadioButton value={title} aria-label={title} />
            </div>
          </Card>
        ))}
      </RadioGroup>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Grupo Escolha o tipo de perfil com dois Radio Buttons sem label, o primeiro marcado, sem dizer o que cada um seleciona"
    >
      <RadioGroup label="Escolha o tipo de perfil" value="1">
        {["1", "2"].map((value) => (
          <RadioButton
            key={value}
            value={value}
            aria-label={`Opção ${value}`}
          />
        ))}
      </RadioGroup>
    </Example>
  )
}

// Transbordo (IB node 427:42910, APP 2101:15050) -----------------------------
// O componente quebra a linha e alinha o círculo ao topo. O Não fazer força o
// erro por classes. Os títulos dos cenários não estão nos boards.

const LONG_LABEL =
  "Enviar resumo automaticamente para o e-mail cadastrado da equipe"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label={`Radio Button marcado com uma label longa em duas linhas, ${LONG_LABEL}, com o círculo alinhado à primeira linha`}
    >
      <div className="w-80">
        <LoneRadio checked label={LONG_LABEL} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Texto truncado: a label longa cortada com reticências numa linha só. Radio Button centralizado: a label longa em duas linhas com o círculo no meio da altura do texto"
    >
      <Scenarios className="w-80">
        <Scenario title="Texto truncado">
          <LoneRadio
            checked
            label={LONG_LABEL}
            className="w-full [&_[data-slot=radio-button-label]]:truncate"
          />
        </Scenario>
        <Scenario title="Radio Button centralizado">
          <LoneRadio checked label={LONG_LABEL} className="items-center" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Radio Group (IB node 427:42927, APP 2101:15062) ----------------------------

export function GroupDoExample() {
  return (
    <Example
      kind="do"
      label="Grupo Data de envio com três Radio Buttons: Enviar hoje, marcado, Enviar amanhã e Escolher data"
    >
      <Radios label={DATE_LABEL} options={dates} value={dates[0]} />
    </Example>
  )
}

export function GroupDontExample() {
  return (
    <Example
      kind="dont"
      label="Os mesmos três Radio Buttons sem a label de grupo: Enviar hoje, marcado, Enviar amanhã e Escolher data, sem dizer a que categoria pertencem"
    >
      <Radios aria-label={DATE_LABEL} options={dates} value={dates[0]} />
    </Example>
  )
}

// Horizontal ou empilhado? (IB node 427:42950, APP 2101:15074) ---------------
// A direção é a prop `direction` do RadioGroup. No Não fazer, as labels são
// truncadas por classes para caber na linha.

export function DirectionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Horizontal: o grupo Tipo de perfil com Administrador, marcado, e Colaborador lado a lado. Vertical: o grupo Data de envio com Enviar hoje, marcado, Enviar amanhã e Escolher data um embaixo do outro"
    >
      <Scenarios>
        <Scenario title="Horizontal">
          <Radios
            label={PROFILE_LABEL}
            options={profiles}
            value={profiles[0]}
            direction="horizontal"
          />
        </Scenario>
        <Scenario title="Vertical">
          <Radios label={DATE_LABEL} options={dates} value={dates[0]} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function DirectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Grupo Data de envio na horizontal, com as três labels cortadas com reticências para caber na linha"
    >
      <Radios
        label={DATE_LABEL}
        options={dates}
        value={dates[0]}
        direction="horizontal"
        className="w-70 [&>div]:flex-nowrap"
        optionClassName="min-w-0 [&_[data-slot=radio-button-label]]:truncate"
      />
    </Example>
  )
}

// Área de seleção (IB node 427:42985, APP 2101:15098) ------------------------
// A label inteira seleciona, e a área passa 8px em cima e embaixo dela, os
// 40px dos boards, como no Checkbox. O `py-2` do TapAreas só abre o espaço
// para a marca. No Não fazer, só o círculo seleciona: o texto fica fora.

const wholeField: TapArea[] = [
  {
    selector: "[data-slot=radio-button-field]",
    before: true,
    cursor: { x: 0.55, y: 0.75 },
  },
]
const circleOnly: TapArea[] = [
  { selector: "[data-slot=radio-button]", cursor: { x: 0.6, y: 0.75 } },
]

export function AreaDoExample() {
  return (
    <Example
      kind="do"
      label="Radio Button marcado Enviar amanhã com a área de seleção em roxo cobrindo o círculo e a label: cotas de 100% de largura e 40px de altura, e a mão tocando a label"
    >
      <div className="inline-grid grid-cols-[auto_auto] gap-2">
        <span />
        <WidthMeasurement label="100%" />
        <HeightMeasurement label="40px" />
        <TapAreas areas={wholeField} className="py-2">
          <LoneRadio checked label={dates[1]} />
        </TapAreas>
      </div>
    </Example>
  )
}

export function AreaDontExample() {
  return (
    <Example
      kind="dont"
      label="Radio Button marcado com a área de seleção em roxo só sobre o círculo, de 24 por 24px, e o texto Enviar amanhã ao lado, fora da área; a mão toca o círculo"
    >
      <div className="inline-grid grid-cols-[auto_auto] gap-2">
        <span />
        <WidthMeasurement label="24px" className="w-6" />
        <HeightMeasurement label="24px" />
        <TapAreas areas={circleOnly}>
          <div className="flex items-start gap-3">
            <RadioGroup aria-label={DATE_LABEL} value={dates[1]}>
              <RadioButton value={dates[1]} aria-label={dates[1]} />
            </RadioGroup>
            <span className="text-body-medium text-text-primary">
              {dates[1]}
            </span>
          </div>
        </TapAreas>
      </div>
    </Example>
  )
}

// Radio Button ou Toggle Switch? (IB node 427:42786, APP 2101:15122) ---------
// No board APP, os títulos das camadas são os do Checkbox; aqui, o nome do
// componente de cada cenário.

export function SwitchDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Radio Button: o grupo Tipo de perfil com Administrador, marcado, e Colaborador, e o botão Aplicar abaixo. Toggle Switch: o grupo Configurações com Ativar notificações automáticas ligado e Ativar autenticação em duas etapas desligado, sem botão"
    >
      <Scenarios>
        <Scenario title="Radio Button">
          <WithApply>
            <Radios
              label={PROFILE_LABEL}
              options={profiles}
              value={profiles[0]}
            />
          </WithApply>
        </Scenario>
        <Scenario title="Toggle Switch">
          <Switches label="Configurações" options={settings} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function SwitchDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários, com as funções trocadas. Radio Button: o grupo Configurações em Radio Buttons, com Ativar notificações automáticas marcado. Toggle Switch: o grupo Tipo de perfil em Toggle Switches, com Administrador ligado e Colaborador desligado, e o botão Aplicar abaixo"
    >
      <Scenarios>
        <Scenario title="Radio Button">
          <Radios
            label="Configurações"
            options={settings}
            value={settings[0]}
            className="w-60"
          />
        </Scenario>
        <Scenario title="Toggle Switch">
          <WithApply>
            <GroupByHand label={PROFILE_LABEL}>
              {profiles.map((option, index) => (
                <ToggleSwitch
                  key={option}
                  label={option}
                  defaultChecked={index === 0}
                />
              ))}
            </GroupByHand>
          </WithApply>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Radio Button ou Input Select? (IB node 427:43010; no APP, "ou Menu?", node
// 2101:15134) ----------------------------------------------------------------
// O Input Select do board IB abre com Checkboxes, de seleção múltipla; aqui,
// de seleção única, como o Radio Button. O campo mostra oito opções (no board,
// quatro), para passar das 6 da regra.

const OWNER_LABEL = "Responsável"

export function SelectDoExample() {
  return (
    <Example
      kind="do"
      label={`Dois cenários. Radio Button: o grupo ${OWNER_LABEL} com seis pessoas, Adriana Cunha marcada. Input Select: ${OWNER_LABEL}, com Adriana Cunha, aberto com o Dropdown de oito pessoas`}
    >
      <Scenarios className="w-70">
        <Scenario title="Radio Button">
          <Radios
            label={OWNER_LABEL}
            options={people.slice(0, 6)}
            value={people[0]}
          />
        </Scenario>
        <Scenario title="Input Select">
          <OpenSelect label={OWNER_LABEL} value={people[0]} options={people} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function SelectCautionExample() {
  return (
    <Example
      kind="caution"
      label={`Grupo ${OWNER_LABEL} com oito pessoas em Radio Buttons, Adriana Cunha marcada`}
    >
      <Radios label={OWNER_LABEL} options={people} value={people[0]} />
    </Example>
  )
}
