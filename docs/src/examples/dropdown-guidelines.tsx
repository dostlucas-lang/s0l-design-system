import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import {
  DropdownCheckboxItem,
  DropdownGroup,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
} from "@/components/ui/dropdown"
import { cn } from "@/lib/utils"

import { Cursor } from "../layout/cursor"
import { Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import {
  HeightMeasurement,
  StaticTooltip,
  WidthMeasurement,
} from "../layout/schematic"
import { StaticDropdown } from "../layout/static-dropdown"

import { people, Scenario, Scenarios } from "./checkbox-content"
import { BehaviorDemo } from "./dropdown-behavior-demo"
import { menuOptions } from "./chip-content"
import {
  actions,
  ActionItems,
  fileActions,
  icon,
  MoreButton,
  MoreWithMenu,
  OFFSET,
  SelectWithMenu,
} from "./dropdown-content"

// Regras de uso do Dropdown. Figma: Documentações DS IB (Rascunho), seção
// Doc. Dropdown (node 61:45589), board da BMP adaptado ao componente e às
// medidas do DS. Conteúdo genérico em dropdown-content.tsx.

// Largura ----------------------------------------------------------------------
// Figma: node 427:28578. O mínimo de 160px do componente (`min-w-40`), com a
// cota do board em cima; acima dele, o Dropdown tem a largura do trigger,
// como no segundo Input Select. O máximo de 400px do board não entra: o
// componente não tem largura máxima (decisão da pessoa). O Não fazer usa as
// mesmas opções com 120px.

const pageSizes = ["10", "50", "100"]
const widthPeople = people.slice(0, 3)

function WidthBlock({
  label,
  width,
  measureClassName,
  children,
}: {
  label: string
  width: string
  measureClassName?: string
  children: ReactNode
}) {
  return (
    <div className={cn("flex flex-col gap-4", width)}>
      <WidthMeasurement label={label} className={measureClassName} />
      {children}
    </div>
  )
}

function PageSizeMenu({ width }: { width: string }) {
  return (
    <SelectWithMenu placeholder="Páginas" width={width}>
      <DropdownRadioGroup value={null}>
        {pageSizes.map((size) => (
          <DropdownRadioItem key={size} value={size}>
            {size}
          </DropdownRadioItem>
        ))}
      </DropdownRadioGroup>
    </SelectWithMenu>
  )
}

function PeopleMenu({ width }: { width: string }) {
  return (
    <SelectWithMenu placeholder="Participantes" width={width}>
      {widthPeople.map((name) => (
        <DropdownCheckboxItem key={name} checked={false}>
          {name}
        </DropdownCheckboxItem>
      ))}
    </SelectWithMenu>
  )
}

export function WidthDoExample() {
  return (
    <Example
      kind="do"
      label="Dois Input Selects com o Dropdown aberto na largura do campo. Com a cota Mín: 160px, o campo Páginas e as opções 10, 50 e 100. Mais largo, o campo Participantes e três pessoas com Checkbox"
    >
      <div className="flex w-80 flex-col items-center gap-10">
        <WidthBlock label="Mín: 160px" width="w-40">
          <PageSizeMenu width="w-40" />
        </WidthBlock>
        <PeopleMenu width="w-80" />
      </div>
    </Example>
  )
}

export function WidthDontExample() {
  return (
    <Example
      kind="dont"
      label="O Input Select Páginas com o Dropdown aberto, com a cota menor que 160px: o campo com 120px e as opções 10, 50 e 100"
    >
      <WidthBlock label="< 160px" width="w-30">
        <PageSizeMenu width="w-30" />
      </WidthBlock>
    </Example>
  )
}

// Altura e rolagem -------------------------------------------------------------
// Figma: node 427:28560. A altura máxima de 320px do board, aplicada por
// classe (`max-h-80` no `DropdownContent`); no componente, a altura máxima é
// o espaço disponível na tela (a revisar: pergunta da página). As seções
// rolam com a barra do próprio componente, e o último item visível aparece
// cortado. A cota fica à direita, como no board. O Não fazer tem 152px de
// altura (três itens), abaixo dos 172px da regra.

function HeightMenu({ className }: { className: string }) {
  return (
    <StaticDropdown label="Ações" className={className}>
      <ActionItems items={fileActions} />
    </StaticDropdown>
  )
}

export function HeightDoExample() {
  return (
    <Example
      kind="do"
      label="Dropdown de ações com 320px de altura, marcado pela cota Máx: 320px à direita, e a barra de rolagem. Aparecem Ver detalhes, Baixar PDF, Compartilhar, Duplicar, Mover e Ver histórico, e o último item, Arquivar, cortado na base"
    >
      <div className="inline-grid grid-cols-[auto_auto] gap-2">
        <HeightMenu className="max-h-80" />
        <HeightMeasurement label="Máx: 320px" className="flex-row-reverse" />
      </div>
    </Example>
  )
}

export function HeightDontExample() {
  return (
    <Example
      kind="dont"
      label="O mesmo Dropdown de ações com 152px de altura, só com Ver detalhes, Baixar PDF e Compartilhar visíveis e a barra de rolagem"
    >
      <HeightMenu className="max-h-38" />
    </Example>
  )
}

// Posicionamento ---------------------------------------------------------------
// Figma: node 427:28669. O Dropdown abaixo do trigger e, sem espaço embaixo,
// acima dele (o flip do componente), alinhado à direita do Button
// (`align="end"`), a 12px dele, com a cota do board à esquerda. O terceiro
// cenário do board repete o segundo, com a cota à direita: não entra. O Não
// fazer é uma tela (o viewport) que corta o Dropdown na borda direita: alinhado
// à esquerda do Button, perto da borda, ele passa da tela.

/** A cota de 12px entre o trigger e o Dropdown. */
function OffsetMeasurement() {
  return <HeightMeasurement label="12px" className="h-3" />
}

const positionActions = [actions.details, actions.download, actions.share]

export function PositionDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Abaixo do trigger: o Button de reticências e, 12px abaixo, o Dropdown com Ver detalhes, Baixar PDF e Compartilhar, alinhado à direita do Button. Acima do trigger: sem espaço embaixo, o mesmo Dropdown 12px acima do Button. A cota de 12px fica à esquerda, entre os dois"
    >
      <Scenarios>
        <Scenario title="Abaixo do trigger">
          <div className="grid grid-cols-[auto_auto] items-start gap-x-3.5">
            <div className="flex flex-col">
              <span className="h-10" />
              <OffsetMeasurement />
            </div>
            <MoreWithMenu>
              <ActionItems items={positionActions} />
            </MoreWithMenu>
          </div>
        </Scenario>
        <Scenario title="Acima do trigger">
          <div className="grid grid-cols-[auto_auto] items-end gap-x-3.5">
            <div className="flex flex-col">
              <OffsetMeasurement />
              <span className="h-10" />
            </div>
            <div className={cn("flex w-max flex-col items-end", OFFSET)}>
              <StaticDropdown label="Mais ações">
                <ActionItems items={positionActions} />
              </StaticDropdown>
              <MoreButton />
            </div>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function PositionDontExample() {
  return (
    <Example
      kind="dont"
      label="Uma tela com o Button de reticências perto da borda direita e o Dropdown aberto embaixo, alinhado à esquerda do Button, cortado pela borda da tela: só aparece o começo de Ver detalhes, Baixar PDF e Compartilhar"
    >
      <div className="relative h-63 w-90 overflow-hidden bg-background-primary">
        <div
          className={cn(
            "absolute top-6 left-74 flex w-max flex-col items-start",
            OFFSET
          )}
        >
          <MoreButton />
          <StaticDropdown label="Mais ações">
            <ActionItems items={positionActions} />
          </StaticDropdown>
        </div>
      </div>
    </Example>
  )
}

// Selecionar todos -------------------------------------------------------------
// Figma: node 427:28702. Fazer: exportar relatórios de vários projetos (no
// board, extratos de várias contas), com "Selecionar todos" na primeira
// seção, indeterminado (prop `indeterminate`), como no board: dois projetos
// marcados e "Selecionar todos" com o traço. Não fazer: um filtro de tipo de arquivo (no board, de tipo
// de transação), no Chip com Menu, com "Selecionar todos".

const exportProjects = [
  "Site institucional",
  "Aplicativo de agendamento",
  "Campanhas regionais",
]

export function SelectAllDoExample() {
  return (
    <Example
      kind="do"
      label="Input Select Projetos para exportar, com dois projetos, e o Dropdown aberto: Selecionar todos indeterminado, sozinho na primeira seção, e, depois da linha, Site institucional e Aplicativo de agendamento marcados e Campanhas regionais desmarcado"
    >
      <SelectWithMenu
        label="Projetos para exportar"
        placeholder="Selecione"
        value={exportProjects.slice(0, 2).join(", ")}
        width="w-70"
      >
        <DropdownGroup>
          <DropdownCheckboxItem checked={false} indeterminate>
            Selecionar todos
          </DropdownCheckboxItem>
        </DropdownGroup>
        <DropdownSeparator />
        <DropdownGroup>
          {exportProjects.map((project, index) => (
            <DropdownCheckboxItem key={project} checked={index < 2}>
              {project}
            </DropdownCheckboxItem>
          ))}
        </DropdownGroup>
      </SelectWithMenu>
    </Example>
  )
}

export function SelectAllDontExample() {
  return (
    <Example
      kind="dont"
      label="Chip Group Filtros com o Chip Tipo de arquivo e o Dropdown aberto embaixo: Selecionar todos na primeira seção e, depois da linha, Documentos, Apresentações, Planilhas e Imagens, nada marcado"
    >
      <div className={cn("flex w-70 flex-col", OFFSET)}>
        <ChipGroup label="Filtros">
          <Chip menu>Tipo de arquivo</Chip>
        </ChipGroup>
        <StaticDropdown label="Tipo de arquivo" className="w-70">
          <DropdownGroup>
            <DropdownCheckboxItem checked={false}>
              Selecionar todos
            </DropdownCheckboxItem>
          </DropdownGroup>
          <DropdownSeparator />
          <DropdownGroup>
            {menuOptions.slice(0, 4).map((option) => (
              <DropdownCheckboxItem key={option} checked={false}>
                {option}
              </DropdownCheckboxItem>
            ))}
          </DropdownGroup>
        </StaticDropdown>
      </div>
    </Example>
  )
}

// Transbordo -------------------------------------------------------------------
// Figma: node 427:28726. O Dropdown de seleção única com label e
// description. O componente limita a label e a description a 2 linhas e
// mostra o texto completo no tooltip do navegador, como o Chip; o exemplo
// desenha o Tooltip do DS no lugar dele. Fazer: a description do
// primeiro item passa de 2 linhas e é truncada; com o ponteiro sobre o item
// (em hover), o Tooltip mostra o texto completo. A legenda "Hover" do board
// sai: o hover do item e a mão já mostram. Cuidado: as descriptions com 3
// linhas: o Cuidado tira a truncagem do componente (`line-clamp-none`) para
// mostrar o texto longo.

const authOptions = [
  {
    label: "Autenticação com verificação por SMS",
    short:
      "Envia um código de 6 dígitos por SMS para o celular cadastrado na sua conta, válido por 10 minutos",
    long: "Use o seu dispositivo gerador de senhas temporárias para confirmar a operação com segurança",
  },
  {
    label: "Autenticação com verificação por e-mail",
    short: "Envia um código de validação para o e-mail cadastrado",
    long: "Confirme a operação com reconhecimento facial pelo aplicativo instalado no seu celular",
  },
]

const noClamp =
  "[&_[data-slot=dropdown-item-description]]:line-clamp-none [&_[data-slot=dropdown-item-label]]:line-clamp-none"

export function OverflowDoExample() {
  useForcedStates()
  return (
    <Example
      kind="do"
      label="Dropdown de seleção única com duas opções de autenticação, com label e description em até 2 linhas. A primeira, marcada, está em hover, com o ponteiro do mouse em cima: a description dela, truncada com reticências no fim da segunda linha, aparece inteira no Tooltip acima do Dropdown: Envia um código de 6 dígitos por SMS para o celular cadastrado na sua conta, válido por 10 minutos"
    >
      <div className="relative pt-[66px]">
        <StaticTooltip label={authOptions[0].short} className="flex">
          <StaticDropdown label="Autenticação">
            <DropdownRadioGroup value={authOptions[0].label}>
              {authOptions.map((option, index) => (
                <DropdownRadioItem
                  key={option.label}
                  value={option.label}
                  description={option.short}
                  data-force-hover={index === 0 ? "" : undefined}
                >
                  {option.label}
                </DropdownRadioItem>
              ))}
            </DropdownRadioGroup>
          </StaticDropdown>
        </StaticTooltip>
        <Cursor className="absolute top-[152px] left-[214px] z-50" />
      </div>
    </Example>
  )
}

export function OverflowCautionExample() {
  return (
    <Example
      kind="caution"
      label="O mesmo Dropdown, com descriptions de 3 linhas: Use o seu dispositivo gerador de senhas temporárias para confirmar a operação com segurança, e Confirme a operação com reconhecimento facial pelo aplicativo instalado no seu celular"
    >
      <StaticDropdown label="Autenticação" className={noClamp}>
        <DropdownRadioGroup value={null}>
          {authOptions.map((option) => (
            <DropdownRadioItem
              key={option.label}
              value={option.label}
              description={option.long}
            >
              {option.label}
            </DropdownRadioItem>
          ))}
        </DropdownRadioGroup>
      </StaticDropdown>
    </Example>
  )
}

// Quantidade de ações ----------------------------------------------------------
// Figma: node 427:28746. Fazer: um Dropdown com duas ações e, no lugar de um
// Dropdown com uma ação, o Button direto (Secondary, como no board). Os dois
// cenários com título, no lugar do "ou" do board. Cuidado: o Dropdown com
// uma ação só.

export function ActionCountDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Duas ações: o Button de reticências com o Dropdown aberto embaixo, com Ver detalhes e Baixar PDF. Uma ação: o Button Ver detalhes, direto"
    >
      <Scenarios>
        <Scenario title="Duas ações">
          <MoreWithMenu>
            <ActionItems items={[actions.details, actions.download]} />
          </MoreWithMenu>
        </Scenario>
        <Scenario title="Uma ação">
          <div className="flex">
            <Button variant="secondary">Ver detalhes</Button>
          </div>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function ActionCountCautionExample() {
  return (
    <Example
      kind="caution"
      label="O Button de reticências com o Dropdown aberto embaixo, com uma ação só: Ver detalhes"
    >
      <MoreWithMenu>
        <ActionItems items={[actions.details]} />
      </MoreWithMenu>
    </Example>
  )
}

// Uso de ícone -----------------------------------------------------------------
// Figma: node 427:28769. Fazer: três ações com ícone. Cuidado: cinco ações
// sem ícone. Não fazer: as mesmas cinco, com e sem ícone na mesma seção.

const fiveActions = fileActions.slice(0, 5)

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="Dropdown com três ações, todas com ícone: Ver detalhes, Baixar PDF e Compartilhar"
    >
      <StaticDropdown label="Ações">
        <ActionItems items={fiveActions.slice(0, 3)} withIcon={() => true} />
      </StaticDropdown>
    </Example>
  )
}

export function IconCautionExample() {
  return (
    <Example
      kind="caution"
      label="Dropdown com cinco ações, nenhuma com ícone: Ver detalhes, Baixar PDF, Compartilhar, Duplicar e Mover"
    >
      <StaticDropdown label="Ações">
        <ActionItems items={fiveActions} />
      </StaticDropdown>
    </Example>
  )
}

export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="Dropdown com cinco ações na mesma seção, umas com ícone e outras sem: Ver detalhes, Baixar PDF e Duplicar com ícone, Compartilhar e Mover sem"
    >
      <StaticDropdown label="Ações">
        <ActionItems
          items={fiveActions}
          withIcon={(index) => index !== 2 && index !== 4}
        />
      </StaticDropdown>
    </Example>
  )
}

// Ação destrutiva --------------------------------------------------------------
// Figma: node 427:28790. Fazer: Excluir no fim, na própria seção, com o
// ícone e a cor do item `destructive`. Não fazer: dois cenários, com título
// (no board, dois Dropdowns sem título): Excluir com a aparência neutra, e
// Excluir com a cor de destrutivo, mas sem ícone, no meio da lista e na
// mesma seção.

const neutralActions = fileActions.slice(0, 3)

export function DestructiveDoExample() {
  return (
    <Example
      kind="do"
      label="Dropdown com Ver detalhes, Baixar PDF e Compartilhar e, depois da linha, numa seção própria no fim, Excluir em vermelho com o ícone de lixeira"
    >
      <StaticDropdown label="Ações">
        <DropdownGroup>
          <ActionItems items={neutralActions} />
        </DropdownGroup>
        <DropdownSeparator />
        <DropdownGroup>
          <DropdownItem destructive icon={icon(actions.delete.icon)}>
            {actions.delete.label}
          </DropdownItem>
        </DropdownGroup>
      </StaticDropdown>
    </Example>
  )
}

export function DestructiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Aparência neutra: Ver detalhes, Baixar PDF, Compartilhar e Excluir, todos iguais, sem ícone e na mesma seção. Fora do fim da lista: Ver detalhes, Baixar PDF, Excluir em vermelho sem ícone e Compartilhar, na mesma seção"
    >
      <Scenarios>
        <Scenario title="Aparência neutra">
          <StaticDropdown label="Ações">
            <ActionItems items={[...neutralActions, actions.delete]} />
          </StaticDropdown>
        </Scenario>
        <Scenario title="Fora do fim da lista">
          <StaticDropdown label="Ações">
            <ActionItems items={neutralActions.slice(0, 2)} />
            <DropdownItem destructive>{actions.delete.label}</DropdownItem>
            <ActionItems items={neutralActions.slice(2)} />
          </StaticDropdown>
        </Scenario>
      </Scenarios>
    </Example>
  )
}

// Abertura e fechamento ---------------------------------------------------------
// Figma: node 427:28807 ("Comportamento"). As animações estão em
// dropdown-behavior-demo.tsx. Fazer: os títulos do board, "Fecha ao clicar"
// (ações e seleção única) e "Permanece aberto ao clicar" (seleção
// múltipla). Não fazer: o Dropdown que abre com o hover.

export function BehaviorDoExample() {
  return (
    <Example
      kind="do"
      label="Animações em loop, em dois cenários. Fecha ao clicar: o ponteiro clica no Button de reticências e o Dropdown abre com Ver detalhes, Baixar PDF e Compartilhar; o clique em Ver detalhes fecha o Dropdown; ele abre de novo e um clique fora fecha. Depois, o ponteiro clica no Input Select Ordenar por, com Nome, e o clique em Data de criação seleciona a opção e fecha o Dropdown; ele abre de novo e volta para Nome. Permanece aberto ao clicar: o ponteiro abre o Input Select Colunas e marca Data de criação e Tamanho, e o Dropdown continua aberto; um clique fora fecha. Ele abre de novo, desmarca as duas e fecha"
    >
      <Scenarios>
        <Scenario title="Fecha ao clicar">
          <div className="flex flex-col gap-10">
            <BehaviorDemo kind="actions" />
            <BehaviorDemo kind="single" />
          </div>
        </Scenario>
        <Scenario title="Permanece aberto ao clicar">
          <BehaviorDemo kind="multiple" />
        </Scenario>
      </Scenarios>
    </Example>
  )
}

export function BehaviorDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop: o ponteiro passa sobre o Button de reticências e, sem clique, o Dropdown abre com Ver detalhes, Baixar PDF e Compartilhar; quando o ponteiro sai, o Dropdown fecha"
    >
      <BehaviorDemo kind="hover" />
    </Example>
  )
}
