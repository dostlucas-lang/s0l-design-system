import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { CommandIcon, Settings01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownGroup,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  DropdownSub,
  DropdownSubContent,
  DropdownSubTrigger,
  DropdownTrigger,
} from "@/components/ui/dropdown"
import { InputSearch } from "@/components/ui/input-search"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

import { argGates } from "../arg-gates"

// Story-only args matching the Figma Dropdown: Type × Sections × Mobile, plus
// the item and content toggles (Show Icon / Description / Kbd / Header /
// Footer).
type DropdownStoryArgs = React.ComponentProps<typeof Dropdown> & {
  type: "actions" | "single" | "multiple"
  sections: number
  showIcon: boolean
  showDescription: boolean
  showKbd: boolean
  showHeader: boolean
  showFooter: boolean
  side: "top" | "right" | "bottom" | "left"
  align: "start" | "center" | "end"
}

const defaultArgs = {
  mobile: false,
  type: "actions",
  sections: 2,
  showIcon: false,
  showDescription: false,
  showKbd: false,
  showHeader: false,
  showFooter: false,
  side: "bottom",
  align: "start",
} satisfies Partial<DropdownStoryArgs>

// Only the action items have a Kbd, and it is hidden on mobile.
const gates = argGates<DropdownStoryArgs>({
  gateShowKbd: (args) => args.type === "actions" && !args.mobile,
})

const shortcut = (key: string) => (
  <KbdGroup>
    <Kbd label="Command">
      <HugeiconsIcon icon={CommandIcon} />
    </Kbd>
    <Kbd>{key}</Kbd>
  </KbdGroup>
)

function Items({
  type,
  section,
  showIcon,
  showDescription,
  showKbd,
  checked,
  onToggle,
}: Pick<
  DropdownStoryArgs,
  "type" | "showIcon" | "showDescription" | "showKbd"
> & {
  section: number
  checked: string[]
  onToggle: (key: string, next: boolean) => void
}) {
  return [0, 1].map((item) => {
    const key = `${section}-${item}`
    const content = {
      icon: showIcon ? <HugeiconsIcon icon={Settings01Icon} /> : undefined,
      description: showDescription ? "Description" : undefined,
      children: "Label",
    }

    if (type === "single") {
      return <DropdownRadioItem key={key} value={key} {...content} />
    }

    if (type === "multiple") {
      return (
        <DropdownCheckboxItem
          key={key}
          checked={checked.includes(key)}
          onCheckedChange={(next) => onToggle(key, next)}
          closeOnClick={false}
          {...content}
        />
      )
    }

    return (
      <DropdownItem key={key} kbd={showKbd && shortcut("B")} {...content} />
    )
  })
}

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Serve para exibir uma lista de opções ou ações de forma contextual, permitindo seleção única, múltipla ou execução de ações.",
      },
    },
  },
  args: gates.withGates(defaultArgs),
  argTypes: {
    ...gates.argTypes,
    showKbd: { control: "boolean", if: { arg: "gateShowKbd" } },
    mobile: { control: "boolean" },
    type: {
      control: "inline-radio",
      options: ["actions", "single", "multiple"],
    },
    sections: { control: { type: "range", min: 1, max: 4 } },
    // The Bottom Sheet is always at the bottom of the screen.
    side: {
      control: "inline-radio",
      options: ["top", "right", "bottom", "left"],
      if: { arg: "mobile", truthy: false },
    },
    align: {
      control: "inline-radio",
      options: ["start", "center", "end"],
      if: { arg: "mobile", truthy: false },
    },
    open: { table: { disable: true } },
    defaultOpen: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  decorators: [gates.decorator],
  // The menu opens and closes on its own; the selection is local state.
  render: function Render({
    type,
    sections,
    showIcon,
    showDescription,
    showKbd,
    showHeader,
    showFooter,
    side,
    align,
    ...args
  }) {
    const [value, setValue] = React.useState("0-0")
    const [checked, setChecked] = React.useState<string[]>(["0-0"])

    const groups = Array.from({ length: sections }, (_, section) => (
      <React.Fragment key={section}>
        {section > 0 && <DropdownSeparator />}
        <DropdownGroup>
          <Items
            type={type}
            section={section}
            showIcon={showIcon}
            showDescription={showDescription}
            showKbd={showKbd}
            checked={checked}
            onToggle={(key, next) =>
              setChecked((current) =>
                next
                  ? [...current, key]
                  : current.filter((item) => item !== key)
              )
            }
          />
        </DropdownGroup>
      </React.Fragment>
    ))

    return (
      <Dropdown {...args}>
        <DropdownTrigger render={<Button variant="secondary" />}>
          Open menu
        </DropdownTrigger>
        <DropdownContent
          side={side}
          align={align}
          header={
            showHeader && (
              <InputSearch
                placeholder="Buscar"
                onKeyDown={(event) => event.stopPropagation()}
              />
            )
          }
          footer={
            showFooter && (
              <>
                <Button variant="secondary" size="sm">
                  Clear
                </Button>
                <Button size="sm">Apply</Button>
              </>
            )
          }
        >
          {type === "single" ? (
            <DropdownRadioGroup
              value={value}
              onValueChange={(next) => setValue(next as string)}
            >
              {groups}
            </DropdownRadioGroup>
          ) : (
            groups
          )}
        </DropdownContent>
      </Dropdown>
    )
  },
} satisfies Meta<DropdownStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Actions: Story = {}

export const SelectionSingle: Story = {
  args: gates.withGates({ type: "single" }, defaultArgs),
}

export const SelectionMultiple: Story = {
  args: gates.withGates({ type: "multiple" }, defaultArgs),
}

export const HeaderAndFooter: Story = {
  args: gates.withGates(
    { type: "multiple", sections: 1, showHeader: true, showFooter: true },
    defaultArgs
  ),
}

export const IconsAndDescriptions: Story = {
  args: { showIcon: true, showDescription: true },
}

// Figma Show Kbd, in the Default, Disabled and Destructive items.
export const WithKbd: Story = {
  render: function Render({ side, align, ...args }) {
    return (
      <Dropdown mobile={args.mobile}>
        <DropdownTrigger render={<Button variant="secondary" />}>
          Editar
        </DropdownTrigger>
        <DropdownContent side={side} align={align} className="min-w-60">
          <DropdownGroup>
            <DropdownItem kbd={shortcut("C")}>Copiar</DropdownItem>
            <DropdownItem
              kbd={shortcut("D")}
              description="Cria uma cópia na mesma pasta"
            >
              Duplicar
            </DropdownItem>
            <DropdownItem kbd={shortcut("V")} disabled>
              Colar
            </DropdownItem>
          </DropdownGroup>
          <DropdownSeparator />
          <DropdownGroup>
            <DropdownItem kbd={<Kbd>Del</Kbd>} destructive>
              Excluir
            </DropdownItem>
          </DropdownGroup>
        </DropdownContent>
      </Dropdown>
    )
  },
}

const projects = ["Site institucional", "Aplicativo", "Campanhas"]

// Usage rule: "Selecionar todos" in the first section, indeterminate while
// only some options are selected.
export const SelectAll: Story = {
  args: gates.withGates({ type: "multiple" }, defaultArgs),
  render: function Render({ side, align, ...args }) {
    const [checked, setChecked] = React.useState<string[]>([projects[0]])
    const all = checked.length === projects.length

    return (
      <Dropdown mobile={args.mobile}>
        <DropdownTrigger render={<Button variant="secondary" />}>
          Projetos
        </DropdownTrigger>
        <DropdownContent side={side} align={align}>
          <DropdownGroup>
            <DropdownCheckboxItem
              checked={all}
              indeterminate={checked.length > 0 && !all}
              onCheckedChange={() => setChecked(all ? [] : projects)}
            >
              Selecionar todos
            </DropdownCheckboxItem>
          </DropdownGroup>
          <DropdownSeparator />
          <DropdownGroup>
            {projects.map((project) => (
              <DropdownCheckboxItem
                key={project}
                checked={checked.includes(project)}
                onCheckedChange={(next) =>
                  setChecked((current) =>
                    next
                      ? [...current, project]
                      : current.filter((item) => item !== project)
                  )
                }
              >
                {project}
              </DropdownCheckboxItem>
            ))}
          </DropdownGroup>
        </DropdownContent>
      </Dropdown>
    )
  },
}

// Usage rule: labels and descriptions wrap up to 2 lines, then truncate; the
// whole text shows as a tooltip on hover.
export const LongText: Story = {
  render: function Render({ side, align, ...args }) {
    return (
      <Dropdown mobile={args.mobile}>
        <DropdownTrigger render={<Button variant="secondary" />}>
          Autenticação
        </DropdownTrigger>
        <DropdownContent side={side} align={align}>
          <DropdownRadioGroup defaultValue="sms">
            <DropdownRadioItem
              value="sms"
              description="Envia um código de 6 dígitos por SMS para o celular cadastrado na sua conta, válido por 10 minutos"
            >
              Autenticação com verificação por SMS
            </DropdownRadioItem>
            <DropdownRadioItem
              value="email"
              description="Envia um código de validação para o e-mail cadastrado"
            >
              Autenticação com verificação por e-mail
            </DropdownRadioItem>
          </DropdownRadioGroup>
        </DropdownContent>
      </Dropdown>
    )
  },
}

// Figma Multi-Level. On mobile the submenu replaces the content of the same
// Bottom Sheet, with a Back button.
export const Submenu: Story = {
  render: function Render({ side, align, ...args }) {
    return (
      <Dropdown mobile={args.mobile}>
        <DropdownTrigger render={<Button variant="secondary" />}>
          Projeto
        </DropdownTrigger>
        <DropdownContent side={side} align={align}>
          <DropdownGroup>
            <DropdownItem>Renomear</DropdownItem>
            <DropdownSub>
              <DropdownSubTrigger>Mover para</DropdownSubTrigger>
              <DropdownSubContent>
                <DropdownItem>Marketing</DropdownItem>
                <DropdownItem>Produto</DropdownItem>
                <DropdownSub>
                  <DropdownSubTrigger>Outras equipes</DropdownSubTrigger>
                  <DropdownSubContent>
                    <DropdownItem>Atendimento</DropdownItem>
                    <DropdownItem>Vendas</DropdownItem>
                  </DropdownSubContent>
                </DropdownSub>
              </DropdownSubContent>
            </DropdownSub>
          </DropdownGroup>
        </DropdownContent>
      </Dropdown>
    )
  },
}

// Figma Dropdown on Bottom Sheet.
export const Mobile: Story = {
  args: gates.withGates(
    { mobile: false, type: "multiple", showFooter: true },
    defaultArgs
  ),
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
