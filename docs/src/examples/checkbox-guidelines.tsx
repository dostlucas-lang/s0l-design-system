import type { ReactNode } from "react"

import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import {
  Checkbox,
  CheckboxGroup,
  CheckboxNestedGroup,
} from "@/components/ui/checkbox"
import { HugeiconsIcon } from "@/components/ui/icon"
import { ListItem } from "@/components/ui/list-item"
import { RadioButton, RadioGroup } from "@/components/ui/radio-button"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { Example } from "../layout/doc"
import { HeightMeasurement, WidthMeasurement } from "../layout/schematic"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import {
  channels,
  emailOf,
  GroupByHand,
  people,
  reports,
  Scenario,
  Scenarios,
  terms,
} from "./checkbox-content"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Checkbox. Figma:
// Documentações DS APP (Rascunho), Checkbox (node 61:45588), com os
// Checkbox, Radio Button, Toggle Switch, List Item e Button reais. O que o
// componente não deixa errar (o pai indeterminado com tudo desmarcado, a
// caixa centralizada, o texto truncado, dois Radio Buttons marcados) é
// montado com as peças reais, por classes ou fora do grupo.

/** Um grupo de checkboxes com os valores marcados. */
function Group({
  label,
  options,
  checked,
  direction,
  className,
}: {
  label?: string
  options: string[]
  checked: string[]
  direction?: "vertical" | "horizontal"
  className?: string
}) {
  return (
    <CheckboxGroup
      label={label}
      aria-label={label ? undefined : "Opções"}
      value={checked}
      direction={direction}
      className={className}
    >
      {options.map((option) => (
        <Checkbox key={option} value={option} label={option} />
      ))}
    </CheckboxGroup>
  )
}

/** O grupo com um pai que marca todos: aninhado ou não. */
function ParentGroup({
  label,
  parent,
  options,
  checked,
  nested = true,
}: {
  label: string
  parent: string
  options: string[]
  checked: string[]
  nested?: boolean
}) {
  const children = options.map((option) => (
    <Checkbox key={option} value={option} label={option} />
  ))
  return (
    <CheckboxGroup label={label} allValues={options} value={checked}>
      <Checkbox parent label={parent} />
      {nested ? (
        <CheckboxNestedGroup>{children}</CheckboxNestedGroup>
      ) : (
        children
      )}
    </CheckboxGroup>
  )
}

// Estado indeterminado ------------------------------------------------------
// O componente atualiza o pai sozinho (`parent` + `allValues`). O Não fazer é
// um "Todos" fora do grupo, em `indeterminate`, com tudo desmarcado.

export function IndeterminateDoExample() {
  return (
    <Example
      kind="do"
      label="Grupo Canais de contato: Todos com traço, indeterminado, porque E-mail e SMS estão marcados e WhatsApp não"
    >
      <ParentGroup
        label="Canais de contato"
        parent="Todos"
        options={channels}
        checked={channels.slice(0, 2)}
        nested={false}
      />
    </Example>
  )
}

export function IndeterminateDontExample() {
  return (
    <Example
      kind="dont"
      label="Grupo Canais de contato: Todos com traço, indeterminado, mas E-mail, SMS e WhatsApp estão todos desmarcados"
    >
      <GroupByHand label="Canais de contato">
        <Checkbox label="Todos" indeterminate />
        {channels.map((option) => (
          <Checkbox key={option} label={option} />
        ))}
      </GroupByHand>
    </Example>
  )
}

// Com ou sem label? ---------------------------------------------------------
// O Fazer é uma lista de List Items com o Checkbox sem label: o nome e o
// e-mail de cada pessoa dão o contexto. Os e-mails do board eram de um
// domínio da empresa; aqui, @empresa.com.

const listPeople = people.slice(0, 3)

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Lista de três pessoas, cada uma com um Checkbox sem label à esquerda, o nome e o e-mail ao lado e um botão de mais ações à direita: Adriana Cunha e Bruno Oliveira marcadas, Carla Souza desmarcada"
    >
      <div className="w-80 rounded-md bg-background-primary px-4">
        {listPeople.map((name, index) => (
          <ListItem
            key={name}
            type="divider"
            label={name}
            description={emailOf(name)}
            checkbox={
              <Checkbox
                defaultChecked={index < 2}
                aria-label={`Selecionar ${name}`}
              />
            }
            actions={
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={`Mais ações de ${name}`}
              >
                <HugeiconsIcon icon={MoreHorizontalIcon} />
              </Button>
            }
          />
        ))}
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Grupo Selecione as opções desejadas com três Checkboxes sem label: dois marcados e um desmarcado, sem dizer o que cada um seleciona"
    >
      <CheckboxGroup label="Selecione as opções desejadas" value={["1", "2"]}>
        {["1", "2", "3"].map((value) => (
          <Checkbox key={value} value={value} aria-label={`Opção ${value}`} />
        ))}
      </CheckboxGroup>
    </Example>
  )
}

// Transbordo ----------------------------------------------------------------
// O componente quebra a linha e alinha a caixa ao topo. O Não fazer força o
// erro por classes: a label truncada e a caixa centralizada. Os títulos dos
// cenários foram escritos e aprovados (o board não tem títulos aqui).

const longTerms =
  "Declaro que li e concordo com os termos do contrato de prestação de serviços e autorizo o uso de assinatura eletrônica com validade jurídica."

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Checkbox marcado com uma label longa em quatro linhas, Declaro que li e concordo com os termos do contrato de prestação de serviços e autorizo o uso de assinatura eletrônica com validade jurídica, com a caixa alinhada à primeira linha"
    >
      <div className="w-72">
        <Checkbox defaultChecked label={longTerms} />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Texto truncado: a label longa cortada com reticências numa linha só. Caixa centralizada: a label longa em quatro linhas com a caixa no meio da altura do texto"
    >
      <Scenarios className="w-72">
        <Scenario title="Texto truncado">
          <Checkbox
            defaultChecked
            label={longTerms}
            className="w-full [&_[data-slot=checkbox-label]]:truncate"
          />
        </Scenario>
        <Scenario title="Caixa centralizada">
          <Checkbox defaultChecked label={longTerms} className="items-center" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Checkbox Group ------------------------------------------------------------

export function GroupDoExample() {
  return (
    <Example
      kind="do"
      label="Grupo Canais de contato: Todos indeterminado, E-mail e SMS marcados e WhatsApp desmarcado"
    >
      <ParentGroup
        label="Canais de contato"
        parent="Todos"
        options={channels}
        checked={channels.slice(0, 2)}
        nested={false}
      />
    </Example>
  )
}

export function GroupDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo grupo sem a label: Todos indeterminado, E-mail e SMS marcados e WhatsApp desmarcado, sem dizer a que categoria as opções pertencem"
    >
      <CheckboxGroup
        aria-label="Canais de contato"
        allValues={channels}
        value={channels.slice(0, 2)}
      >
        <Checkbox parent label="Todos" />
        {channels.map((option) => (
          <Checkbox key={option} value={option} label={option} />
        ))}
      </CheckboxGroup>
    </Example>
  )
}

// Horizontal ou empilhado? ---------------------------------------------------
// A direção é a prop `direction` do CheckboxGroup. No Não fazer, as labels
// das permissões são truncadas por classes para caber na linha.

export function DirectionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Horizontal: o grupo Canais de contato com E-mail, SMS e WhatsApp lado a lado. Vertical: o grupo Permissões com Criar relatórios, Editar relatórios e Consultar relatórios um embaixo do outro"
    >
      <Scenarios>
        <Scenario title="Horizontal">
          <Group
            label="Canais de contato"
            options={channels}
            checked={channels.slice(0, 2)}
            direction="horizontal"
          />
        </Scenario>
        <Scenario title="Vertical">
          <Group
            label="Permissões"
            options={reports}
            checked={reports.slice(0, 2)}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function DirectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Grupo Permissões na horizontal, com as três labels cortadas com reticências para caber na linha: Criar…, Editar… e Consultar…"
    >
      <CheckboxGroup
        label="Permissões"
        value={reports.slice(0, 2)}
        direction="horizontal"
        className="w-60 [&>div]:flex-nowrap"
      >
        {reports.map((option) => (
          <Checkbox
            key={option}
            value={option}
            label={option}
            className="min-w-0 [&_[data-slot=checkbox-label]]:truncate"
          />
        ))}
      </CheckboxGroup>
    </Example>
  )
}

// Indentação ----------------------------------------------------------------
// O board separa os dois cenários do Fazer com "ou"; aqui, cada um tem o seu
// título (escritos e aprovados). O pai é atualizado pelo componente.

export function NestingDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Com opção pai: o grupo Permissões com Relatórios indeterminado e, recuados abaixo dele, Criar relatórios e Editar relatórios marcados e Consultar relatórios desmarcado. Só a label de grupo: o grupo Permissões de relatórios com as mesmas três opções, sem pai e sem recuo"
    >
      <Scenarios>
        <Scenario title="Com opção pai">
          <ParentGroup
            label="Permissões"
            parent="Relatórios"
            options={reports}
            checked={reports.slice(0, 2)}
          />
        </Scenario>
        <Scenario title="Só a label de grupo">
          <Group
            label="Permissões de relatórios"
            options={reports}
            checked={reports.slice(0, 2)}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function NestingDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Ausência de hierarquia: Relatórios indeterminado alinhado às opções Criar, Editar e Consultar relatórios, sem recuo. Indentação sob Todos: as três opções recuadas abaixo de um pai Todos"
    >
      <Scenarios>
        <Scenario title="Ausência de hierarquia">
          <ParentGroup
            label="Permissões"
            parent="Relatórios"
            options={reports}
            checked={reports.slice(0, 2)}
            nested={false}
          />
        </Scenario>
        <Scenario title="Indentação sob “Todos”">
          <ParentGroup
            label="Permissões"
            parent="Todos"
            options={reports}
            checked={reports.slice(0, 2)}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Área de seleção -----------------------------------------------------------
// No componente, a label inteira seleciona (o Checkbox é um <label>), mas a
// área tem a altura da caixa, 24px. O exemplo aplica os 40px do board por
// classe (`py-2`), como quem usa o componente faria (decisão da pessoa); a
// caixa do DS tem 24px, não os 20px do board. No Não fazer, só a caixa
// seleciona: o texto fica fora do Checkbox.

const wholeField: TapArea[] = [
  { selector: "[data-slot=checkbox-field]", cursor: { x: 0.55, y: 0.75 } },
]
const boxOnly: TapArea[] = [
  { selector: "[data-slot=checkbox]", cursor: { x: 0.6, y: 0.75 } },
]

export function AreaDoExample() {
  return (
    <Example
      kind="do"
      label="Checkbox marcado Li e aceito os termos de uso com a área de seleção em roxo cobrindo a caixa e a label: cotas de 100% de largura e 40px de altura, e a mão tocando a label"
    >
      <div className="inline-grid grid-cols-[auto_auto] gap-2">
        <span />
        <WidthMeasurement label="100%" />
        <HeightMeasurement label="40px" />
        <TapAreas areas={wholeField}>
          <Checkbox defaultChecked label={terms} className="py-2" />
        </TapAreas>
      </div>
    </Example>
  )
}

export function AreaDontExample() {
  return (
    <Example
      kind="dont"
      label="Checkbox marcado com a área de seleção em roxo só sobre a caixa, de 24 por 24px, e o texto Li e aceito os termos de uso ao lado, fora da área; a mão toca a caixa"
    >
      <div className="inline-grid grid-cols-[auto_auto] gap-2">
        <span />
        <WidthMeasurement label="24px" className="w-6" />
        <HeightMeasurement label="24px" />
        <TapAreas areas={boxOnly}>
          <div className="flex items-start gap-3">
            <Checkbox defaultChecked aria-label={terms} />
            <span className="text-body-medium text-text-primary">{terms}</span>
          </div>
        </TapAreas>
      </div>
    </Example>
  )
}

// Checkbox ou Radio Button? (no board, "Checkbox ou Radio?") -----------------
// Os Radio Buttons marcados juntos e o Radio Button misturado aos Checkboxes
// ficam cada um no seu RadioGroup, fora de um grupo só (o RadioGroup não
// deixa marcar dois).

function Radios({
  label,
  options,
  checked,
}: {
  label?: string
  options: string[]
  checked: string
}) {
  return (
    <RadioGroup
      label={label}
      aria-label={label ? undefined : options[0]}
      value={checked}
    >
      {options.map((option) => (
        <RadioButton key={option} value={option} label={option} />
      ))}
    </RadioGroup>
  )
}

/** Um Radio Button sozinho, marcado ou não, num RadioGroup próprio. */
function LoneRadio({ label, checked }: { label: string; checked: boolean }) {
  return (
    <RadioGroup aria-label={label} value={checked ? label : null}>
      <RadioButton value={label} label={label} />
    </RadioGroup>
  )
}

export function RadioDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários. Checkbox, seleção múltipla: Canais de contato com E-mail e SMS marcados. Radio Button, seleção única: Canais de contato com E-mail marcado. Checkbox, opção única: Li e aceito os termos de uso, marcado"
    >
      <Scenarios>
        <Scenario title="Checkbox: seleção múltipla">
          <Group
            label="Canais de contato"
            options={channels}
            checked={channels.slice(0, 2)}
          />
        </Scenario>
        <Scenario title="Radio Button: seleção única">
          <Radios
            label="Canais de contato"
            options={channels}
            checked="E-mail"
          />
        </Scenario>
        <Scenario title="Checkbox: opção única">
          <Checkbox defaultChecked label={terms} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function RadioDontExample() {
  return (
    <Example
      kind="dont"
      label="Quatro cenários. Usar Checkbox para seleção única: Canais de contato com só E-mail marcado em Checkboxes. Usar Radio Button para seleção múltipla: E-mail e SMS marcados em Radio Buttons. Misturar os componentes na mesma lista: E-mail num Radio Button e SMS e WhatsApp em Checkboxes. Usar Radio Button para opção única: Li e aceito os termos de uso num Radio Button"
    >
      <Scenarios>
        <Scenario title="Usar Checkbox para seleção única">
          <Group
            label="Canais de contato"
            options={channels}
            checked={["E-mail"]}
          />
        </Scenario>
        <Scenario title="Usar Radio Button para seleção múltipla">
          <GroupByHand label="Canais de contato">
            {channels.map((option, index) => (
              <LoneRadio key={option} label={option} checked={index < 2} />
            ))}
          </GroupByHand>
        </Scenario>
        <Scenario title="Misturar os componentes na mesma lista">
          <GroupByHand label="Canais de contato">
            <LoneRadio label={channels[0]} checked />
            {channels.slice(1).map((option) => (
              <Checkbox key={option} label={option} />
            ))}
          </GroupByHand>
        </Scenario>
        <Scenario title="Usar Radio Button para opção única">
          <LoneRadio label={terms} checked />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Checkbox ou Toggle Switch? ------------------------------------------------
// Os Toggle Switches não têm grupo no DS: a label "Configurações" tem o
// estilo e o espaço da label do CheckboxGroup.

const settings = [
  "Ativar notificações automáticas",
  "Ativar autenticação em duas etapas",
]

function Switches({ label, options }: { label: string; options: string[] }) {
  return (
    <GroupByHand label={label} className="w-60">
      {options.map((option, index) => (
        <ToggleSwitch
          key={option}
          label={option}
          defaultChecked={index === 0}
        />
      ))}
    </GroupByHand>
  )
}

function WithApply({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6">
      {children}
      <Button size="sm">Aplicar</Button>
    </div>
  )
}

export function SwitchDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Checkbox: o grupo Permissões com Criar e Editar relatórios marcados e Consultar relatórios desmarcado, e o botão Aplicar abaixo. Toggle Switch: o grupo Configurações com Ativar notificações automáticas ligado e Ativar autenticação em duas etapas desligado, sem botão"
    >
      <Scenarios>
        <Scenario title="Checkbox">
          <WithApply>
            <Group
              label="Permissões"
              options={reports}
              checked={reports.slice(0, 2)}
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
      label="Dois cenários, com as funções trocadas. Checkbox: o grupo Configurações em Checkboxes, com Ativar notificações automáticas marcado. Toggle Switch: o grupo Permissões em Toggle Switches, com Criar e Editar relatórios ligados, e o botão Aplicar abaixo"
    >
      <Scenarios>
        <Scenario title="Checkbox">
          <Group
            label="Configurações"
            options={settings}
            checked={settings.slice(0, 1)}
            className="w-60"
          />
        </Scenario>
        <Scenario title="Toggle Switch">
          <WithApply>
            <GroupByHand label="Permissões">
              {reports.map((option, index) => (
                <ToggleSwitch
                  key={option}
                  label={option}
                  defaultChecked={index < 2}
                />
              ))}
            </GroupByHand>
          </WithApply>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Checkbox ou Dropdown? (no board, "Checkbox ou Menu?") ----------------------
// O Dropdown real abre num portal, fora da moldura: a cópia estática usa as
// medidas e as classes do Dropdown de seleção múltipla do DS
// (components/ui/dropdown.tsx), com o Checkbox real em cada item e o rodapé
// Limpar / Voltar / Aplicar do board.

function StaticDropdown({
  options,
  checked,
}: {
  options: string[]
  checked: number
}) {
  const item = (name: string, index: number) => (
    <span key={name} className="flex items-center gap-3 rounded-md px-3 py-2">
      <Checkbox defaultChecked={index < checked} aria-label={name} />
      <span className="text-body-medium text-text-primary">{name}</span>
    </span>
  )
  return (
    // 320px (o mínimo do Dropdown é 268px): o rodapé com Limpar, Voltar e
    // Aplicar cabe sem apertar (pedido da pessoa). Uma seção só.
    <div className="flex w-80 flex-col overflow-hidden rounded-md border border-border-secondary bg-background-primary shadow-md">
      <div className="flex flex-col gap-2 p-2">{options.map(item)}</div>
      <div className="flex items-center justify-end gap-4 border-t border-border-primary px-4 py-3">
        <Button variant="ghost" size="sm" className="mr-auto">
          Limpar
        </Button>
        <Button variant="secondary" size="sm">
          Voltar
        </Button>
        <Button size="sm">Aplicar</Button>
      </div>
    </div>
  )
}

export function MenuDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Checkbox: o grupo Participantes com seis pessoas, Adriana Cunha e Bruno Oliveira marcadas. Dropdown: um menu aberto com oito pessoas, as duas primeiras marcadas, numa seção só, e o rodapé com Limpar, Voltar e Aplicar"
    >
      <Scenarios>
        <Scenario title="Checkbox">
          <Group
            label="Participantes"
            options={people.slice(0, 6)}
            checked={people.slice(0, 2)}
          />
        </Scenario>
        <Scenario title="Dropdown">
          <StaticDropdown options={people} checked={2} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function MenuCautionExample() {
  return (
    <Example
      kind="caution"
      label="Grupo Participantes com oito pessoas em Checkboxes, Adriana Cunha e Bruno Oliveira marcadas"
    >
      <Group
        label="Participantes"
        options={people}
        checked={people.slice(0, 2)}
      />
    </Example>
  )
}
