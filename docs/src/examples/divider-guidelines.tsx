import { Fragment, type ReactNode } from "react"

import { DataItem } from "@/components/ui/data-item"
import { Divider } from "@/components/ui/divider"
import { ListItem } from "@/components/ui/list-item"
import { cn } from "@/lib/utils"

import { Example, Scenario } from "../layout/doc"
import { ContainerFrame } from "../layout/schematic"
import { GroupTitle, InfoGroup, personal, preferences } from "./divider-content"

// Exemplos das regras de uso do Divider, criados para esta página (não há
// board no Figma). Todos com o Divider real e 320px de largura.

// Separação de conteúdos --------------------------------------------------------

export function SeparationDoExample() {
  return (
    <Example
      kind="do"
      label="Os grupos Dados pessoais, com Nome e E-mail, e Preferências, com Idioma e Fuso horário, com um Divider só, entre os dois grupos"
    >
      <div className="flex w-80 flex-col gap-6">
        <InfoGroup group={personal} />
        <Divider />
        <InfoGroup group={preferences} />
      </div>
    </Example>
  )
}

export function SeparationDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Título separado do conteúdo: um Divider entre o título Dados pessoais e os dados dele. Divider entre todos os elementos: uma linha depois do título e de cada dado, nos dois grupos"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Título separado do conteúdo">
          <div className="flex flex-col gap-4">
            <GroupTitle>{personal.title}</GroupTitle>
            <Divider />
            {personal.items.map((item) => (
              <DataItem key={item.label} {...item} />
            ))}
          </div>
        </Scenario>
        <Scenario title="Divider entre todos os elementos">
          <div className="flex flex-col gap-4">
            {[personal, preferences].map((group, g) => (
              <Fragment key={group.title}>
                {g > 0 && <Divider />}
                <GroupTitle>{group.title}</GroupTitle>
                {group.items.map((item) => (
                  <Fragment key={item.label}>
                    <Divider />
                    <DataItem {...item} />
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Extensão ----------------------------------------------------------------------
// A regra fala das margens do conteúdo: o contêiner aparece com a moldura e as
// margens de 20px em roxo (`ContainerFrame`), como na Largura do Input Text.

const sections = [personal.items[0], preferences.items[0], preferences.items[1]]

/** Três dados com um Divider entre eles; `lines` são as classes de cada um. */
function Sections({ lines = [] }: { lines?: string[] }) {
  return (
    <div className="relative flex w-full flex-col gap-4">
      {sections.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && <Divider className={lines[i - 1]} />}
          <DataItem {...item} />
        </Fragment>
      ))}
    </div>
  )
}

export function ExtentDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Horizontal: três dados num contêiner com as margens marcadas, e dois Dividers da largura do conteúdo, de uma margem à outra. Vertical: três dados lado a lado, e dois Dividers da altura deles"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Horizontal">
          <ContainerFrame margins className="w-90 px-5">
            <Sections />
          </ContainerFrame>
        </Scenario>
        <Scenario title="Vertical">
          <div className="flex gap-4">
            <DataItem label="Projetos" value="12" className="flex-1" />
            <Divider orientation="vertical" />
            <DataItem label="Tarefas" value="48" className="flex-1" />
            <Divider orientation="vertical" />
            <DataItem label="Arquivos" value="96" className="flex-1" />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function ExtentDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de extensão, com três dados num contêiner com as margens marcadas. Além das margens: os dois Dividers passam por cima das margens, até as bordas do contêiner. Extensões diferentes: o primeiro Divider ocupa metade do conteúdo, e o segundo, a largura toda"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Além das margens">
          <ContainerFrame margins className="w-90 px-5">
            <Sections
              lines={[
                "-mx-5 data-horizontal:w-90",
                "-mx-5 data-horizontal:w-90",
              ]}
            />
          </ContainerFrame>
        </Scenario>
        <Scenario title="Extensões diferentes">
          <ContainerFrame margins className="w-90 px-5">
            <Sections lines={["data-horizontal:w-1/2", ""]} />
          </ContainerFrame>
        </Scenario>
      </div>
    </Example>
  )
}

// Espaçamento -------------------------------------------------------------------
// O espaço de cada lado aparece como uma faixa com a medida, no roxo #9747FF
// das anotações do Figma (não é um token do DS).

function Space({ size, className }: { size: string; className: string }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center bg-[#9747ff]/20 text-body-small text-[#9747ff]",
        className
      )}
    >
      {size}
    </span>
  )
}

function Spaced({ above, below }: { above?: ReactNode; below?: ReactNode }) {
  return (
    <div className="flex flex-col">
      <InfoGroup group={personal} />
      {above}
      <Divider />
      {below}
      <InfoGroup group={preferences} />
    </div>
  )
}

export function SpacingDoExample() {
  return (
    <Example
      kind="do"
      label="Os grupos Dados pessoais e Preferências com um Divider no meio e o mesmo espaço marcado dos dois lados: 24px em cima e 24px embaixo"
    >
      <div className="w-80">
        <Spaced
          above={<Space size="24px" className="h-6" />}
          below={<Space size="24px" className="h-6" />}
        />
      </div>
    </Example>
  )
}

export function SpacingDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros de espaçamento entre os grupos Dados pessoais e Preferências. Sem espaço: o Divider encosta no texto de cima e no de baixo. Espaços diferentes: 16px em cima do Divider e 40px embaixo"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Sem espaço">
          <Spaced />
        </Scenario>
        <Scenario title="Espaços diferentes">
          <Spaced
            above={<Space size="16px" className="h-4" />}
            below={<Space size="40px" className="h-10" />}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Divider ou espaço em branco? ----------------------------------------------------
// O Divider separa opções iguais entre si, sem títulos: só com o espaço, elas
// pareceriam uma lista só. Os grupos com título já se separam pelo espaço.

const account = ["Editar perfil", "Notificações"]
const support = ["Central de ajuda", "Sair"]

function Options({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col">
      {items.map((label) => (
        <ListItem key={label} label={label} />
      ))}
    </div>
  )
}

export function SpaceDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Divider: as opções Editar perfil e Notificações separadas por uma linha das opções Central de ajuda e Sair, sem títulos. Espaço em branco: os grupos Dados pessoais e Preferências, cada um com o título, separados só pela distância"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Divider">
          <div className="flex flex-col gap-2">
            <Options items={account} />
            <Divider />
            <Options items={support} />
          </div>
        </Scenario>
        <Scenario title="Espaço em branco">
          <div className="flex flex-col gap-10">
            <InfoGroup group={personal} />
            <InfoGroup group={preferences} />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function SpaceDontExample() {
  return (
    <Example
      kind="dont"
      label="Os grupos Dados pessoais e Preferências apertados, com pouco espaço entre todos os textos e um Divider para tentar separar os dois"
    >
      <div className="flex w-80 flex-col gap-1">
        {[personal, preferences].map((group, g) => (
          <Fragment key={group.title}>
            {g > 0 && <Divider />}
            <GroupTitle>{group.title}</GroupTitle>
            {group.items.map((item) => (
              <DataItem key={item.label} {...item} />
            ))}
          </Fragment>
        ))}
      </div>
    </Example>
  )
}
