import { Tag } from "@/components/ui/tag"

import { minContrast } from "../layout/contrast"
import { BulletList, DocTopic } from "../layout/doc"
import {
  Breakable,
  TokenRow,
  TokenRows,
  modeVar,
  themes,
} from "../layout/tokens"

// Aba "Acessibilidade" de Cores. O contraste é calculado dos tokens (o menor
// entre os nove modos de Accent), então acompanha as mudanças do Figma.

type Pair = { foreground: string; background: string }

const statuses = ["Accent", "Info", "Success", "Warning", "Danger"]

const groups: {
  title: string
  description: string
  minimum: number
  pairs: Pair[]
}[] = [
  {
    title: "Texto",
    description:
      "Texto de até 24px precisa de contraste mínimo de 4,5:1 com o fundo (WCAG 1.4.3).",
    minimum: 4.5,
    pairs: [
      { foreground: "Text/Primary", background: "Background/Primary" },
      { foreground: "Text/Primary", background: "Background/Secondary" },
      { foreground: "Text/Secondary", background: "Background/Primary" },
      { foreground: "Text/Secondary", background: "Background/Secondary" },
      { foreground: "Text/Read Only", background: "Background/Surface" },
      {
        foreground: "Text/Inverse/Primary",
        background: "Background/Inverse/Primary",
      },
      {
        foreground: "Text/Inverse/Secondary",
        background: "Background/Inverse/Primary",
      },
      { foreground: "Text/On White", background: "Background/White" },
      ...statuses.flatMap((status) => [
        {
          foreground: "Text/On Color",
          background: `Background/${status}/Strong`,
        },
        {
          foreground: `Text/${status}/Standard`,
          background: `Background/${status}/Soft`,
        },
      ]),
    ],
  },
  {
    title: "Texto grande",
    description:
      "A partir de 24px, ou 19px em negrito, o mínimo cai para 3:1. Os tokens Display contam com isso: use só nesses tamanhos e sobre Background/Primary ou Background/Surface.",
    minimum: 3,
    pairs: statuses.flatMap((status) => [
      {
        foreground: `Text/${status}/Display`,
        background: "Background/Primary",
      },
      {
        foreground: `Text/${status}/Display`,
        background: `Background/${status}/Soft`,
      },
    ]),
  },
  {
    title: "Elementos gráficos",
    description:
      "Ícones, gráficos e contornos necessários para entender a tela precisam de 3:1 (WCAG 1.4.11). Border/Primary e Border/Secondary ficam abaixo disso: não podem ser a única forma de identificar um campo ou um estado.",
    minimum: 3,
    pairs: [
      ...[
        "Border/Primary",
        "Border/Secondary",
        "Border/Strong",
        "Border/Accent/Strong",
        "Border/Danger/Strong",
        ...Array.from({ length: 10 }, (_, index) => `Chart/${index + 1}`),
      ].map((foreground) => ({
        foreground,
        background: "Background/Primary",
      })),
      ...statuses.map((status) => ({
        foreground: `Toast/Icon/${status}`,
        background: "Background/Inverse/Primary",
      })),
    ],
  },
]

const columns =
  "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]"

// Arredonda para baixo: 4,49 não pode aparecer como 4,5.
const ratio = (value: number) =>
  `${(Math.floor(value * 100) / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
  })}:1`

function ContrastTable({ pairs, minimum }: { pairs: Pair[]; minimum: number }) {
  return (
    <TokenRows
      headers={["Token", "Sobre", "Claro", "Escuro"]}
      columns={columns}
    >
      {pairs.map(({ foreground, background }) => (
        <TokenRow key={foreground + background} columns={columns}>
          <span className="text-label-medium text-text-primary">
            <Breakable>{foreground}</Breakable>
          </span>
          <span className="text-body-medium text-text-secondary">
            <span className="lg:hidden">Sobre </span>
            <Breakable>{background}</Breakable>
          </span>
          {themes.map((theme) => {
            const value = minContrast(foreground, background, theme)
            return (
              <span
                key={theme}
                className="flex flex-wrap items-center gap-x-3 gap-y-2"
              >
                <span
                  aria-hidden
                  className={`${theme} flex size-8 shrink-0 items-center justify-center rounded-sm border border-border-secondary`}
                  // Fundos translúcidos ficam sobre Background/Primary.
                  style={{
                    background: `linear-gradient(${modeVar(background)} 0 0), ${modeVar("Background/Primary")}`,
                  }}
                >
                  <span
                    className="size-4 rounded-full"
                    style={{ background: modeVar(foreground) }}
                  />
                </span>
                <span className="text-body-medium text-text-primary">
                  <span className="lg:hidden">
                    {theme === "light" ? "Claro: " : "Escuro: "}
                  </span>
                  {ratio(value)}
                </span>
                <Tag color={value >= minimum ? "success" : "warning"}>
                  {value >= minimum ? "Passa" : "Abaixo"}
                </Tag>
              </span>
            )
          })}
        </TokenRow>
      ))}
    </TokenRows>
  )
}

export function ColorAccessibility() {
  return (
    <>
      <DocTopic title="Regras gerais">
        <div className="max-w-[720px] text-body-medium">
          <BulletList
            items={[
              "Não use só a cor para passar uma informação (WCAG 1.4.1). Junte um texto ou um ícone: um campo com erro tem a borda vermelha e também a mensagem.",
              "Mantenha o anel de foco em Border/Accent/Strong. Em ações destrutivas e campos com erro, ele usa Border/Danger/Strong.",
              "Pendente: a borda dos campos, como o Input Text e o Input Select, usa Border/Primary, que fica abaixo de 3:1. No tema claro, com o campo branco sobre a página branca, ela é a única marca do campo (WCAG 1.4.11). A correção ainda não foi definida.",
              "Os tokens Disabled não precisam atingir o contraste mínimo. Por isso, não coloque neles nada que a pessoa precise ler. Para um valor que não pode ser editado, use Read Only.",
              "Nas tabelas, o valor dos tokens Accent é o menor entre as nove cores. O contraste sobre um fundo com transparência considera Background/Primary embaixo.",
            ]}
          />
        </div>
      </DocTopic>
      {groups.map(({ title, description, ...table }) => (
        <DocTopic key={title} title={title}>
          <p className="max-w-[720px] text-body-medium">{description}</p>
          <ContrastTable {...table} />
        </DocTopic>
      ))}
    </>
  )
}
