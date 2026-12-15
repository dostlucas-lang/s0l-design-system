import { Chip, ChipGroup } from "@/components/ui/chip"
import { InputSelect } from "@/components/ui/input-select"
import { InputText } from "@/components/ui/input-text"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { Example } from "../layout/doc"
import { WidthMeasurement } from "../layout/schematic"
import { GroupByHand, Scenario, Scenarios } from "./checkbox-content"
import {
  chipsOf,
  filterChips,
  fileTypes,
  GridScreen,
  Group,
  iconOf,
  longLabel,
  menuOptions,
  periods,
} from "./chip-content"
import { ChipMenuDemo, MenuDropdown } from "./chip-menu-demo"
import { OverflowScrollDemo } from "./chip-overflow-demo"
import { SelectionMixDemo } from "./chip-selection-demo"

// Exemplos de "Fazer" / "Cuidado" / "Não fazer" do Chip. Figma:
// Documentações DS APP (Rascunho), Chips (node 2247:9399), com os Chip,
// Chip Group, Button, Dropdown (as peças reais numa cópia parada; no board,
// o Menu abria no Bottom Sheet), Input Text, Input Select, Toggle Switch e
// Tabs reais. Os boxes usam 360px, a largura dos cenários do board, salvo os
// do Chip com Menu (384px, em chip-menu-demo.tsx).
//
// O componente aplica as regras de largura (no máximo ¾ do Chip Group,
// label truncada), de transbordo (rolagem horizontal por padrão) e de
// seleção ("Todos" só em seleção única, Limpar só em múltipla). Os Não
// fazer que ele impede são montados à mão com as peças reais: Chips fora
// do grupo, com a largura e a quebra de linha forçadas por classe
// (`w-full`, `whitespace-normal`), e o "Todos" como um Chip comum, num
// grupo sem `selection`.

// Uso de ícone ----------------------------------------------------------------

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="Grupo Tipo de arquivo com os Chips Todos (marcado, sem ícone), Documentos, Imagens e Vídeos, cada um com um ícone próprio no início"
    >
      <Group
        label="Tipo de arquivo"
        className="w-90"
        selection="single"
        all
        chips={chipsOf(fileTypes, [], (name) => ({ icon: iconOf(name) }))}
      />
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois grupos. Tipo de arquivo: Todos, Documentos com ícone, Imagens sem ícone e Vídeos com ícone. Período: Todos, Hoje, 7 dias e 30 dias, os três com o mesmo ícone de calendário"
    >
      <div className="flex w-90 flex-col gap-10">
        <Group
          label="Tipo de arquivo"
          selection="single"
          all
          chips={chipsOf(fileTypes, [], (name) =>
            name === "Imagens" ? {} : { icon: iconOf(name) }
          )}
        />
        <Group
          label="Período"
          selection="single"
          all
          chips={chipsOf(periods, [], (name) => ({ icon: iconOf(name) }))}
        />
      </div>
    </Example>
  )
}

// Largura ---------------------------------------------------------------------
// A tela de 360px do board, com as colunas do grid tracejadas e a cota em
// cima. O conteúdo começa a 20px da borda; ¾ dos 320px úteis são 240px.

const restChips = ["Relatório mensal", "Relatório anual"]

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Uma tela com o Chip marcado Relatório trimestral de desempenho da equipe truncado com reticências em três quartos da largura, medido pela cota máx: 3/4, seguido de Relatório mensal e Relatório anual, cortado na borda da tela"
    >
      <GridScreen className="h-32">
        <WidthMeasurement
          label="máx: 3/4"
          className="absolute top-5 left-5 w-60"
        />
        {/* O Chip Group real, com 320px: o Chip para em ¾ (240px) e trunca. */}
        <ChipGroup
          aria-label="Relatórios"
          className="absolute top-19 left-5 w-80"
        >
          <Chip active>{longLabel}</Chip>
          {restChips.map((name) => (
            <Chip key={name}>{name}</Chip>
          ))}
        </ChipGroup>
      </GridScreen>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários numa tela. Chips ocupando a largura da tela: os três Chips empilhados em toda a largura, medidos pela cota Fill container. Chips ultrapassando 3/4 da tela: o primeiro Chip truncado depois de três quartos, medido pela cota maior que 3/4. Quebra de linha na label do Chip: o primeiro Chip com a label em duas linhas"
    >
      <Scenarios className="w-90">
        <Scenario title="Chips ocupando a largura da tela">
          <GridScreen className="h-52">
            <div className="absolute top-5 left-5 flex w-80 flex-col gap-4">
              <WidthMeasurement label="Fill container" />
              <div className="flex flex-col gap-2">
                <Chip active className="w-full">
                  {longLabel}
                </Chip>
                {restChips.map((name) => (
                  <Chip key={name} className="w-full">
                    {name}
                  </Chip>
                ))}
              </div>
            </div>
          </GridScreen>
        </Scenario>
        <Scenario title="Chips ultrapassando 3/4 da tela">
          <GridScreen className="h-32">
            <WidthMeasurement
              label="> 3/4"
              className="absolute top-5 left-5 w-[283px]"
            />
            <div className="absolute top-19 left-5 flex gap-2">
              <Chip active className="max-w-[283px]">
                {longLabel}
              </Chip>
              {restChips.map((name) => (
                <Chip key={name}>{name}</Chip>
              ))}
            </div>
          </GridScreen>
        </Scenario>
        <Scenario title="Quebra de linha na label do Chip">
          <GridScreen className="h-[94px]">
            <div className="absolute top-5 left-5 flex items-center gap-2">
              {/* O componente não quebra a label; aqui, forçado. */}
              <Chip
                active
                className="w-48 py-1.5 whitespace-normal [&_[data-slot=chip-text]]:whitespace-normal"
              >
                {longLabel}
              </Chip>
              {restChips.map((name) => (
                <Chip key={name}>{name}</Chip>
              ))}
            </div>
          </GridScreen>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Chip com Menu -----------------------------------------------------------------
// No board, um fluxo parado com o Menu no Bottom Sheet; aqui, uma animação
// com o Menu no Dropdown (pedido da pessoa), em chip-menu-demo.tsx. O Chip
// mostra as opções como o componente faz (separadas por vírgula até 40
// caracteres, depois "+X"; o board mostrava só a primeira e "+1"). O Não
// fazer usa a mesma cópia do Dropdown e a mesma largura (384px).

export function MenuDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: no grupo Filtros, com o Chip com Menu Tipo de arquivo (com o chevron) e o Chip Favoritos, a mão clica em Tipo de arquivo e o Dropdown abre embaixo, com Documentos, Apresentações, Planilhas, Imagens e Vídeos e o rodapé Limpar, Voltar e Aplicar. A mão marca Apresentações, Planilhas, Imagens e Vídeos e clica em Aplicar; o Dropdown fecha e o Chip fica marcado, com Apresentações, Planilhas, Imagens +1 no lugar da label. A mão abre o Menu de novo, clica em Limpar e em Aplicar, e o Chip volta a Tipo de arquivo"
    >
      <ChipMenuDemo />
    </Example>
  )
}

export function MenuDontExample() {
  return (
    <Example
      kind="dont"
      label="Quatro cenários. Remover ícone chevron: o Chip Tipo de arquivo sem o chevron. Remover botão Limpar: o Dropdown com Apresentações, Planilhas, Imagens e Vídeos marcados e o rodapé só com Voltar e Aplicar. Ocultar opções selecionadas: o Chip marcado ainda com a label Tipo de arquivo. Exibir todas as opções selecionadas: o Chip com Apresentações, Planilhas, Imagens, Vídeos, sem o contador"
    >
      <Scenarios className="w-96">
        <Scenario title="Remover ícone “chevron”">
          <div>
            <Chip>Tipo de arquivo</Chip>
          </div>
        </Scenario>
        <Scenario title="Remover botão “Limpar”">
          <MenuDropdown checked={menuOptions.slice(1)} clear={false} />
        </Scenario>
        <Scenario title="Ocultar opções selecionadas">
          <div>
            <Chip menu active>
              Tipo de arquivo
            </Chip>
          </div>
        </Scenario>
        <Scenario title="Exibir todas as opções selecionadas">
          <div>
            <Chip menu values={menuOptions.slice(1)} maxLength={100}>
              Tipo de arquivo
            </Chip>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Chip Group --------------------------------------------------------------------

export function GroupDoExample() {
  return (
    <Example
      kind="do"
      label="Grupo Tipo de arquivo com um Chip para cada opção: Todos, Documentos (marcado), Imagens e Vídeos"
    >
      <Group
        label="Tipo de arquivo"
        className="w-90"
        selection="single"
        all
        chips={chipsOf(fileTypes, ["Documentos"])}
      />
    </Example>
  )
}

export function GroupDontExample() {
  return (
    <Example
      kind="dont"
      label="Um Chip com Menu Tipo de arquivo sozinho, fora de um grupo, com o Dropdown aberto embaixo, com as opções Documentos (marcada), Imagens e Vídeos e o rodapé Limpar, Voltar e Aplicar"
    >
      {/* O Menu aberto, como no Dropdown real: preso 4px abaixo do Chip. */}
      <div className="flex w-90 flex-col items-start gap-1">
        <Chip menu>Tipo de arquivo</Chip>
        <MenuDropdown options={fileTypes} checked={fileTypes.slice(0, 1)} />
      </div>
    </Example>
  )
}

// Seleção única e múltipla --------------------------------------------------------

export function SelectionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Seleção única: o grupo Período com Todos, Hoje (marcado), 7 dias e 30 dias. Seleção múltipla: o grupo Tipo de arquivo com Documentos e Imagens marcados e Vídeos desmarcado"
    >
      <Scenarios className="w-90">
        <Scenario title="Seleção única">
          <Group
            label="Período"
            selection="single"
            all
            chips={chipsOf(periods, ["Hoje"])}
          />
        </Scenario>
        <Scenario title="Seleção múltipla">
          <Group
            label="Tipo de arquivo"
            selection="multiple"
            chips={chipsOf(fileTypes, ["Documentos", "Imagens"])}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function SelectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação: no grupo Tipo de arquivo, com Imagens e Vídeos marcados, a mão clica em Documentos, que fica marcado, e Imagens e Vídeos são desmarcados. Depois clica em Imagens, e Documentos é desmarcado; por fim clica em Vídeos, que fica marcado junto com Imagens, e o ciclo recomeça"
    >
      <SelectionMixDemo />
    </Example>
  )
}

// Limpar seleção ----------------------------------------------------------------
// A barra de Chips com Menu usa o Limpar do grupo pelo `onClear`. O Não
// fazer, que o grupo com `selection` impede, monta o "Todos" como um Chip
// comum num grupo sem `selection`. Um título roxo em cada cenário
// (pedido da pessoa).

export function ClearDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Button Limpar: o grupo Filtros com os Chips com Menu Status (marcado, com Concluídas), Responsável, Tipo de arquivo e Data, e o botão Limpar no fim. Chip Todos: o grupo Tipo de arquivo, de seleção única, com o Chip Todos marcado no início, seguido de Documentos, Imagens e Vídeos"
    >
      <Scenarios className="w-90">
        <Scenario title="Button Limpar">
          <Group label="Filtros" chips={filterChips(4)} clear />
        </Scenario>
        <Scenario title="Chip Todos">
          <Group
            label="Tipo de arquivo"
            selection="single"
            all
            chips={chipsOf(fileTypes)}
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function ClearDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com o grupo Tipo de arquivo. Chip Todos em Chip Group de múltipla seleção: o Chip Todos com Documentos e Imagens marcados. Chip Todos e Button Limpar no mesmo grupo: o Chip Todos marcado e o botão Limpar no fim da mesma lista"
    >
      <Scenarios className="w-90">
        <Scenario title="Chip Todos em Chip Group de múltipla seleção">
          <Group
            label="Tipo de arquivo"
            chips={chipsOf(["Todos", ...fileTypes], ["Documentos", "Imagens"])}
          />
        </Scenario>
        <Scenario title="Chip Todos e Button Limpar no mesmo grupo">
          <Group
            label="Tipo de arquivo"
            chips={chipsOf(["Todos", ...fileTypes], ["Todos"])}
            clear
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Transbordo ----------------------------------------------------------------------
// A tela de 360px com 20px de margem. Na rolagem, a linha passa da tela e é
// cortada na borda (a rolagem é o padrão do Chip Group); o gesto de arrastar
// é animado em chip-overflow-demo.tsx, com o ponto de toque no lugar da mão.

function FilterScreen({ count }: { count: number }) {
  return (
    <div className="w-90 overflow-hidden bg-background-primary p-5">
      <Group label="Filtros" chips={filterChips(count)} clear />
    </div>
  )
}

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários numa tela. Rolagem horizontal, animada: o grupo Filtros numa linha só, com Status, Responsável e Tipo de arquivo cortado na borda da tela; um dedo toca a linha e arrasta os Chips para a esquerda, e a linha rola até Data e o botão Limpar; depois o gesto contrário volta a linha ao começo. Quebra de linha: o mesmo grupo em duas linhas, com Status, Responsável, Tipo de arquivo, Data e o botão Limpar"
    >
      <Scenarios className="w-90">
        <Scenario title="Rolagem horizontal">
          <OverflowScrollDemo />
        </Scenario>
        <Scenario title="Quebra de linha">
          <FilterScreen count={4} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function OverflowCautionExample() {
  return (
    <Example
      kind="caution"
      label="O grupo Filtros com oito Chips com Menu e o botão Limpar, quebrando em quatro linhas: Status, Responsável, Tipo de arquivo, Data, Projeto, Categoria, Prioridade e Tamanho"
    >
      <FilterScreen count={8} />
    </Example>
  )
}

// Chips ou Input Select? --------------------------------------------------------

function Form() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <InputText label="Nome completo" placeholder="Digite" />
      <InputSelect label="Projeto" placeholder="Selecione" />
      <InputSelect label="Categoria" placeholder="Selecione" />
    </div>
  )
}

export function InputDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Input Select: um formulário com Nome completo, e os Input Select Projeto e Categoria. Chips: o grupo Filtros com Status (marcado, com Concluídas), Responsável, Tipo de arquivo e o botão Limpar"
    >
      <Scenarios className="w-90">
        <Scenario title="Input Select">
          <Form />
        </Scenario>
        <Scenario title="Chips">
          <Group
            label="Filtros"
            className="w-80"
            chips={filterChips(3)}
            clear
          />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function InputDontExample() {
  return (
    <Example
      kind="dont"
      label="Um formulário com o campo Nome completo e, no lugar dos Input Select, os Chips com Menu Projeto e Categoria"
    >
      <div className="flex w-90 flex-col items-start gap-4">
        <InputText
          label="Nome completo"
          placeholder="Digite"
          className="w-80"
        />
        <div className="flex gap-2">
          <Chip menu>Projeto</Chip>
          <Chip menu>Categoria</Chip>
        </div>
      </div>
    </Example>
  )
}

// Chips ou Toggle Switch? ---------------------------------------------------------

const notifications = "Receber notificações por e-mail"

export function SwitchDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Chips: o grupo Tipo de arquivo com Documentos e Imagens marcados e Vídeos desmarcado. Toggle Switch: Receber notificações por e-mail, ligado"
    >
      <Scenarios className="w-90">
        <Scenario title="Chips">
          <Group
            label="Tipo de arquivo"
            selection="multiple"
            chips={chipsOf(fileTypes, ["Documentos", "Imagens"])}
          />
        </Scenario>
        <Scenario title="Toggle Switch">
          <ToggleSwitch label={notifications} defaultChecked />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function SwitchDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários, com as funções trocadas. Chips: um Chip marcado Receber notificações por e-mail. Toggle Switch: o grupo Tipo de arquivo em Toggle Switches, com Documentos ligado e Imagens e Vídeos desligados"
    >
      <Scenarios className="w-90">
        <Scenario title="Chips">
          <div>
            <Chip active>{notifications}</Chip>
          </div>
        </Scenario>
        <Scenario title="Toggle Switch">
          <GroupByHand label="Tipo de arquivo">
            {fileTypes.map((name, index) => (
              <ToggleSwitch
                key={name}
                label={name}
                defaultChecked={index === 0}
              />
            ))}
          </GroupByHand>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Chips ou Tabs? ------------------------------------------------------------------

const statuses = ["Todas", "Pendentes", "Concluídas"]
const sections = ["Visão geral", "Arquivos", "Atividades"]

function DemoTabs({ items }: { items: string[] }) {
  return (
    <Tabs defaultValue={items[0]}>
      <TabsList>
        {items.map((item) => (
          <TabsTrigger key={item} value={item}>
            {item}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

export function TabsDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Chips: o grupo Status com Todas (marcado), Pendentes e Concluídas. Tabs: Visão geral (selecionada), Arquivos e Atividades"
    >
      <Scenarios className="w-90">
        <Scenario title="Chips">
          <Group
            label="Status"
            selection="single"
            all="Todas"
            chips={chipsOf(statuses.slice(1))}
          />
        </Scenario>
        <Scenario title="Tabs">
          <DemoTabs items={sections} />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function TabsDontExample() {
  return (
    <Example
      kind="dont"
      label="As funções trocadas: Tabs com Todas (selecionada), Pendentes e Concluídas, usadas como filtro, e abaixo os Chips Visão geral (marcado), Arquivos e Atividades, usados como navegação"
    >
      <div className="flex w-90 flex-col items-start gap-10">
        <DemoTabs items={statuses} />
        <div className="flex gap-2">
          {chipsOf(sections, ["Visão geral"]).map(({ label, ...props }) => (
            <Chip key={String(label)} {...props}>
              {label}
            </Chip>
          ))}
        </div>
      </div>
    </Example>
  )
}
