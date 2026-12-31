import { Search01Icon } from "@hugeicons/core-free-icons"

import { DropdownItem } from "@/components/ui/dropdown"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tag } from "@/components/ui/tag"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { StaticDropdown } from "../layout/static-dropdown"
import {
  CommandKeys,
  HoveredTooltip,
  NamedKeys,
  Rows,
  TooltipKeys,
} from "./kbd-content"

// Exemplos das regras de uso do Kbd, criados para esta página (não há board
// no Figma). Todos com 320px, direto no fundo do box; o branco do Dropdown é a
// superfície do próprio componente.

// Nome das teclas ---------------------------------------------------------------

export function KeyNameDoExample() {
  return (
    <Example
      kind="do"
      label="Lista de atalhos: Buscar, Command e K; Copiar, Command e C; Fechar, Esc. Command aparece sempre com o mesmo símbolo"
    >
      <Rows
        rows={[
          { label: "Buscar", right: <CommandKeys>K</CommandKeys> },
          { label: "Copiar", right: <CommandKeys>C</CommandKeys> },
          { label: "Fechar", right: <Kbd>Esc</Kbd> },
        ]}
      />
    </Example>
  )
}

export function KeyNameDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Ação no lugar da tecla: ao lado de Fechar, um Kbd com o texto Sair da tela. Nome e símbolo para a mesma tecla: Buscar com o símbolo de Command e K, e Copiar com a palavra Command e C"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Ação no lugar da tecla">
          <Rows rows={[{ label: "Fechar", right: <Kbd>Sair da tela</Kbd> }]} />
        </Scenario>
        <Scenario title="Nome e símbolo para a mesma tecla">
          <Rows
            rows={[
              { label: "Buscar", right: <CommandKeys>K</CommandKeys> },
              {
                label: "Copiar",
                right: (
                  <KbdGroup>
                    <Kbd>Command</Kbd>
                    <Kbd>C</Kbd>
                  </KbdGroup>
                ),
              },
            ]}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Combinação de teclas ------------------------------------------------------------

export function CombinationDoExample() {
  return (
    <Example
      kind="do"
      label="Lista de atalhos com um Kbd para cada tecla: Buscar, Ctrl + K; Abrir comandos, Ctrl + Shift + P"
    >
      <Rows
        rows={[
          { label: "Buscar", right: <NamedKeys keys={["Ctrl", "K"]} /> },
          {
            label: "Abrir comandos",
            right: <NamedKeys keys={["Ctrl", "Shift", "P"]} />,
          },
        ]}
      />
    </Example>
  )
}

export function CombinationDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Combinação num Kbd só: Buscar, com Ctrl + K dentro da mesma tecla. Tecla de caractere primeiro: Buscar, com K + Ctrl"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Combinação num Kbd só">
          <Rows rows={[{ label: "Buscar", right: <Kbd>Ctrl + K</Kbd> }]} />
        </Scenario>
        <Scenario title="Tecla de caractere primeiro">
          <Rows
            rows={[
              { label: "Buscar", right: <NamedKeys keys={["K", "Ctrl"]} /> },
            ]}
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Contexto de uso -----------------------------------------------------------------
// O cenário "No Menu" (com esse título) foi pedido pela pessoa, no lugar de
// "No Button". O menu é o Dropdown do DS.

const menuShortcuts = [
  { label: "Copiar", keyName: "C" },
  { label: "Duplicar", keyName: "D" },
  { label: "Imprimir", keyName: "P" },
]

/**
 * O Dropdown com um atalho em cada item. O `DropdownItem` não tem um lugar
 * para o atalho à direita: ele vai junto do texto, que ocupa a linha toda.
 */
function ShortcutMenu() {
  return (
    <StaticDropdown label="Ações" className="w-80">
      {menuShortcuts.map(({ label, keyName }) => (
        <DropdownItem key={label}>
          <span className="flex items-center justify-between gap-3">
            {label}
            <CommandKeys>{keyName}</CommandKeys>
          </span>
        </DropdownItem>
      ))}
    </StaticDropdown>
  )
}

export function ContextDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. No Tooltip: a mão sobre um botão com o ícone de busca, em hover, e o Tooltip Buscar, com Command e K. No Menu: um Dropdown com Copiar, Command e C; Duplicar, Command e D; Imprimir, Command e P, com as teclas à direita de cada item"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="No Tooltip">
          <div className="flex w-80 justify-center">
            <HoveredTooltip
              icon={Search01Icon}
              label="Buscar"
              tip={
                <TooltipKeys label="Buscar">
                  <CommandKeys>K</CommandKeys>
                </TooltipKeys>
              }
            />
          </div>
        </Scenario>
        <Scenario title="No Menu">
          <ShortcutMenu />
        </Scenario>
      </div>
    </Example>
  )
}

export function ContextDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Atalho sem a ação: a mão sobre um botão com o ícone de busca, em hover, e um Tooltip só com Command e K, sem dizer o que o atalho faz. Kbd como botão: a mão clica num Kbd Esc sozinho"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Atalho sem a ação">
          <div className="flex w-80 justify-center">
            <HoveredTooltip
              icon={Search01Icon}
              label="Buscar"
              tip={
                <TooltipKeys>
                  <CommandKeys>K</CommandKeys>
                </TooltipKeys>
              }
            />
          </div>
        </Scenario>
        <Scenario title="Kbd como botão">
          <div className="flex w-80 justify-center">
            <span className="relative flex">
              <Kbd>Esc</Kbd>
              <span className="absolute right-1 bottom-0.5 size-0">
                <Cursor />
              </span>
            </span>
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Kbd ou Tag? -----------------------------------------------------------------------

export function KbdOrTagDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Kbd: a lista de atalhos Buscar, com Command e K, e Fechar, com Esc. Tag: a lista de documentos Contrato, com a Tag Aprovado, e Orçamento, com a Tag Em análise"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Kbd">
          <Rows
            rows={[
              { label: "Buscar", right: <CommandKeys>K</CommandKeys> },
              { label: "Fechar", right: <Kbd>Esc</Kbd> },
            ]}
          />
        </Scenario>
        <Scenario title="Tag">
          <Rows
            rows={[
              { label: "Contrato", right: <Tag color="success">Aprovado</Tag> },
              {
                label: "Orçamento",
                right: <Tag color="warning">Em análise</Tag>,
              },
            ]}
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function KbdOrTagDontExample() {
  return (
    <Example
      kind="dont"
      label="Os componentes trocados. Kbd usado como Tag: os documentos Contrato e Orçamento com os status Aprovado e Em análise em Kbds cinza. Tag usada como Kbd: os atalhos Buscar, com Ctrl e K, e Fechar, com Esc, em Tags"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Kbd usado como Tag">
          <Rows
            rows={[
              { label: "Contrato", right: <Kbd>Aprovado</Kbd> },
              { label: "Orçamento", right: <Kbd>Em análise</Kbd> },
            ]}
          />
        </Scenario>
        <Scenario title="Tag usada como Kbd">
          <Rows
            rows={[
              {
                label: "Buscar",
                right: (
                  <span className="flex gap-1">
                    <Tag>Ctrl</Tag>
                    <Tag>K</Tag>
                  </span>
                ),
              },
              { label: "Fechar", right: <Tag>Esc</Tag> },
            ]}
          />
        </Scenario>
      </div>
    </Example>
  )
}
