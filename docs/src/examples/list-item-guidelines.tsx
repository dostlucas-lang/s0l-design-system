import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { HugeiconsIcon } from "@/components/ui/icon"
import { ListItem, type ListItemProps } from "@/components/ui/list-item"
import { Pagination } from "@/components/ui/pagination"

import { Example, Scenario } from "../layout/doc"
import { TapAreas, type TapArea } from "../layout/tap-areas"
import {
  ActionButton,
  files,
  ListPanel,
  noop,
  people,
  type ActionName,
} from "./list-item-content"
import { ReorderDemo } from "./list-item-reorder-demo"
import { SelectionDemo } from "./list-item-selection-demo"

// Exemplos de "Fazer" / "Não fazer" do List Item. Figma: Documentações DS
// APP (Rascunho), nodes 2443:20437 (Reordenação), 2443:20745 (Seleção),
// 2443:21905 (Ações) e 2443:21184 (Área de interação). "List Item ou Card?"
// (2443:21478) usa os exemplos da página do Card (card-guidelines.tsx).

// Reordenação ---------------------------------------------------------------

export function ReorderDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: uma lista com Adriana Cunha, Bruno Oliveira e Carla Souza, cada item com um Drag Handle à esquerda. A mão pega Bruno pelo Drag Handle, arrasta para baixo de Carla, que sobe, e depois arrasta de volta"
    >
      <ReorderDemo />
    </Example>
  )
}

export function ReorderDontExample() {
  return (
    <Example
      kind="dont"
      label="A mesma lista, com Drag Handle em cada item, numa lista paginada: embaixo, a Pagination mostra Página 1, 1 a 3 de 6 itens"
    >
      <ListPanel>
        {people.slice(0, 3).map((person) => (
          <ListItem
            key={person.name}
            type="divider"
            dragHandle
            label={person.name}
            description={person.email}
            actions={<ActionButton action="delete" />}
          />
        ))}
        <Pagination
          type="simple"
          className="justify-center pt-6"
          page={1}
          pageCount={2}
          pageSize={3}
          itemCount={people.length}
        />
      </ListPanel>
    </Example>
  )
}

// Seleção -------------------------------------------------------------------

export function SelectionDoExample() {
  return (
    <Example
      kind="do"
      label="Animação: uma lista paginada com Checkbox em cada item, com Adriana Cunha e Bruno Oliveira marcados e a barra 2 selecionados acima da lista. A mão avança para a página 2, a barra continua com 2 selecionados, e ao voltar para a página 1 os dois continuam marcados"
    >
      <SelectionDemo preserve />
    </Example>
  )
}

export function SelectionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Seleção única: uma lista com Checkbox em que só Adriana Cunha pode ser marcada, e os outros Checkboxes ficam desabilitados. Apagar seleção ao navegar, animado: a mão avança para a página 2, a barra 2 selecionados some e, ao voltar para a página 1, Adriana Cunha e Bruno Oliveira aparecem desmarcados"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Seleção única">
          <ListPanel>
            {people.slice(0, 3).map((person, index) => (
              <ListItem
                key={person.name}
                type="divider"
                checkbox={
                  <Checkbox
                    aria-label={person.name}
                    checked={index === 0}
                    disabled={index > 0}
                  />
                }
                label={person.name}
                description={person.email}
                actions={<ActionButton action="delete" />}
              />
            ))}
          </ListPanel>
        </Scenario>
        <Scenario title="Apagar seleção ao navegar">
          <SelectionDemo preserve={false} />
        </Scenario>
      </div>
    </Example>
  )
}

// Ações ---------------------------------------------------------------------
// No Fazer, o Compartilhar do Cronograma fica desabilitado: a regra do botão
// indisponível em uma linha está no texto do board, sem exemplo.

function FileItem({
  file,
  actions,
  disabled,
}: {
  file: (typeof files)[number]
  actions: ActionName[]
  disabled?: ActionName
}) {
  return (
    <ListItem
      type="container"
      {...file}
      actions={actions.map((action) => (
        <ActionButton
          key={action}
          action={action}
          disabled={action === disabled}
        />
      ))}
    />
  )
}

export function ActionsDoExample() {
  return (
    <Example
      kind="do"
      label="Três arquivos, Contrato de serviço, Orçamento anual e Cronograma, todos com os mesmos três botões: Copiar link, Compartilhar e Mais ações. No Cronograma, o Compartilhar está desabilitado"
    >
      <div className="flex w-90 flex-col gap-4">
        {files.map((file, index) => (
          <FileItem
            key={file.label}
            file={file}
            actions={["copy", "share", "more"]}
            disabled={index === 2 ? "share" : undefined}
          />
        ))}
      </div>
    </Example>
  )
}

export function ActionsDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Mais de 3 ações visíveis: o arquivo Contrato de serviço com quatro botões, Copiar link, Compartilhar, Renomear e Excluir, que apertam o texto. Botões diferentes: três arquivos, cada um com um botão diferente, Copiar link, Compartilhar e Mais ações"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Mais de 3 ações visíveis">
          <FileItem
            file={files[0]}
            actions={["copy", "share", "edit", "delete"]}
          />
        </Scenario>
        <Scenario title="Botões diferentes">
          <div className="flex flex-col gap-4">
            <FileItem file={files[0]} actions={["copy"]} />
            <FileItem file={files[1]} actions={["share"]} />
            <FileItem file={files[2]} actions={["more"]} />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Área de interação ---------------------------------------------------------
// O board mostra o clique (ou o arraste) no meio do item, uma seta e o
// resultado numa etiqueta ("navega para o item"), com "ou" entre os casos.
// Aqui, o resultado é o título de cada cenário, e as áreas de cada controle
// aparecem marcadas. A navegação simples, com a seta, está no texto do board
// sem exemplo; no Não fazer dela, o Checkbox saiu, para ser o mesmo cenário.

const CENTER = { x: 0.72, y: 0.4 }

const more: TapArea = { selector: "[data-slot=list-item-actions] button" }
const checkbox: TapArea = { selector: "[data-slot=checkbox]" }

const wholeItem: TapArea[] = [
  { selector: "[data-slot=list-item]", cursor: CENTER },
]
const itemAndControls: TapArea[] = [...wholeItem, checkbox, more]
const draggableItem: TapArea[] = [
  { selector: "[data-slot=list-item]", cursor: CENTER, grab: true },
  more,
]
const onlyButton: TapArea[] = [{ ...more, cursor: { x: 0.5, y: 0.6 } }]

/** Adriana Cunha com o fundo da lista, 360px, e as áreas marcadas. */
function AreaItem({ areas, ...props }: { areas: TapArea[] } & ListItemProps) {
  return (
    <TapAreas areas={areas} className="w-90 bg-background-surface">
      <ListItem
        type="divider"
        label={people[0].name}
        description={people[0].email}
        {...props}
      />
    </TapAreas>
  )
}

const personCheckbox = (checked: boolean) => (
  <Checkbox aria-label={people[0].name} checked={checked} />
)

export function InteractionAreaDoExample() {
  return (
    <Example
      kind="do"
      label="Quatro cenários do item Adriana Cunha, com as áreas de interação marcadas. Navega para o item: a mão clica no item, e o Checkbox e o botão Mais ações são áreas à parte. Seleciona o item: a mão clica no item, e o Checkbox fica marcado. Arrasta o item: a mão de arrastar sobre o item, com Drag Handle. Navegação simples: o item inteiro é uma área só, com uma seta à direita"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Navega para o item">
          <AreaItem
            areas={itemAndControls}
            onClick={noop}
            checkbox={personCheckbox(false)}
            actions={<ActionButton action="more" />}
          />
        </Scenario>
        <Scenario title="Seleciona o item">
          <AreaItem
            areas={itemAndControls}
            onClick={noop}
            checkbox={personCheckbox(true)}
            actions={<ActionButton action="more" />}
          />
        </Scenario>
        <Scenario title="Arrasta o item">
          <AreaItem
            areas={draggableItem}
            dragHandle
            actions={<ActionButton action="more" />}
          />
        </Scenario>
        <Scenario title="Navegação simples">
          <AreaItem areas={wholeItem} onClick={noop} arrow />
        </Scenario>
      </div>
    </Example>
  )
}

export function InteractionAreaDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários do item Adriana Cunha. Navega para o item e seleciona: o mesmo clique no item marca o Checkbox e abre o item. Botão para navegação simples: só o botão com a seta é clicável, com a mão sobre ele"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Navega para o item e seleciona">
          <AreaItem
            areas={wholeItem}
            onClick={noop}
            checkbox={personCheckbox(true)}
            actions={<ActionButton action="more" />}
          />
        </Scenario>
        <Scenario title="Botão para navegação simples">
          <AreaItem
            areas={onlyButton}
            actions={
              <Button variant="ghost" iconOnly aria-label="Ver detalhes">
                <HugeiconsIcon icon={ArrowRight02Icon} />
              </Button>
            }
          />
        </Scenario>
      </div>
    </Example>
  )
}
