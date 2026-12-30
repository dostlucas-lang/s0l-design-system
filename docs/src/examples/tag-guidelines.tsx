import {
  Alert02Icon,
  Bookmark02Icon,
  CancelCircleIcon,
  CloudAngledRainIcon,
  FavouriteIcon,
  File01Icon,
} from "@hugeicons/core-free-icons"

import { Tag } from "@/components/ui/tag"

import { Cursor } from "../layout/cursor"
import { Example, Scenario } from "../layout/doc"
import { PartTip, StaticTooltip } from "../layout/schematic"
import { noop, statuses, tagIcon, type Status } from "./tag-content"

// Regras de uso da Tag. Figma: Documentações DS IB (Rascunho), node 61:45586, e
// Documentações DS APP (Rascunho), node 61:45586.

// Uso de ícone (nodes 427:45026 e 2179:18472) ---------------------------------

export function IconDoExample() {
  return (
    <Example
      kind="do"
      label="Seis Tags, cada uma com um ícone que reforça o status: Rascunho, com um arquivo; Aguardando, com um relógio; Em análise, com um i; Concluído, com um check; Pendente, com uma exclamação; Atrasado, com um triângulo de alerta"
    >
      <div className="flex flex-col items-center gap-6">
        {statuses.map(({ color, label, icon }) => (
          <Tag key={color} color={color} icon={tagIcon(icon)}>
            {label}
          </Tag>
        ))}
      </div>
    </Example>
  )
}

// Nos boards, os documentos e as contas de um negócio específico.
export function IconDontExample() {
  return (
    <Example
      kind="dont"
      label="Quatro Tags do mesmo grupo, Contrato, Relatório, Proposta e Ata de reunião, todas com o mesmo ícone de arquivo"
    >
      <div className="flex flex-col items-center gap-6">
        {["Contrato", "Relatório", "Proposta", "Ata de reunião"].map(
          (label) => (
            <Tag key={label} icon={tagIcon(File01Icon)}>
              {label}
            </Tag>
          )
        )}
      </div>
    </Example>
  )
}

// Apenas ícone (nodes 427:44928 e 2179:18604) ---------------------------------
// O Tooltip e a mão são do IB. No Não fazer, o cenário da informação crítica
// foi acrescentado: os boards só mostram os ícones ambíguos.

/** Os status com um ícone que se entende sozinho. */
const knownIcons = statuses.filter(({ color }) =>
  ["accent", "success", "warning", "danger"].includes(color)
)

export function IconOnlyDoExample() {
  return (
    <Example
      kind="do"
      label="Quatro Tags só com ícone: um relógio, um check, uma exclamação e um triângulo de alerta. O cursor está sobre o check, com o Tooltip Concluído"
    >
      {/* pt-12: o Tooltip e os 16px até a Tag. */}
      <div className="flex gap-6 pt-12">
        {knownIcons.map(({ color, label, icon }) => {
          const tag = (
            <Tag
              key={color}
              size="md"
              color={color}
              iconOnly
              icon={tagIcon(icon)}
            />
          )
          return color === "success" ? (
            <StaticTooltip key={color} label={label}>
              {tag}
              <Cursor className="absolute top-6 left-5" />
            </StaticTooltip>
          ) : (
            tag
          )
        })}
      </div>
    </Example>
  )
}

const ambiguousIcons: Pick<Status, "color" | "icon">[] = [
  { color: "accent", icon: FavouriteIcon },
  { color: "success", icon: CancelCircleIcon },
  { color: "warning", icon: Bookmark02Icon },
  { color: "danger", icon: CloudAngledRainIcon },
]

export function IconOnlyDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois erros. Ícones ambíguos: quatro Tags só com ícone, um coração, um X num círculo verde, um marcador e uma nuvem com chuva, sem dizer o que significam. Informação crítica: a linha Backup diário, com uma Tag vermelha só com um triângulo de alerta, sem explicar o problema"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Ícones ambíguos">
          <div className="flex gap-6">
            {ambiguousIcons.map(({ color, icon }) => (
              <Tag
                key={color}
                size="md"
                color={color}
                iconOnly
                icon={tagIcon(icon)}
              />
            ))}
          </div>
        </Scenario>
        <Scenario title="Informação crítica">
          <div className="flex items-center justify-between rounded-md bg-background-primary p-4 text-body-medium text-text-primary">
            Backup diário
            <Tag
              size="md"
              color="danger"
              iconOnly
              icon={tagIcon(Alert02Icon)}
            />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Comprimento da label (nodes 427:44989 e 2179:18678) -------------------------
// A truncagem é do componente, que mostra o texto inteiro no tooltip do
// navegador (`title`), desenhado aqui com um Tooltip parado. A largura é a do
// contêiner: 280px, como no board do APP. O Não fazer quebra a linha por classe.
// "Pagamento recorrente" e "Transferência internacional para conta de
// terceiros" viraram relatórios.

const LONG_LABEL = "Relatório trimestral de desempenho da equipe"

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Tag com uma label breve, Relatório mensal, inteira numa linha, e o X de remover"
    >
      <Tag onDismiss={noop}>Relatório mensal</Tag>
    </Example>
  )
}

export function LabelCautionExample() {
  return (
    <Example
      kind="caution"
      label={`Tag com a label longa ${LONG_LABEL}, cortada com reticências antes do X, com o cursor sobre ela e o texto inteiro num Tooltip`}
    >
      {/* pt-16: o Tooltip de duas linhas e os 16px até a label. */}
      <PartTip
        selector="[data-slot=tag-label]"
        tip={LONG_LABEL}
        className="w-70 pt-16"
      >
        <div className="relative flex">
          <Tag onDismiss={noop}>{LONG_LABEL}</Tag>
          <Cursor className="absolute top-3 left-1/2" />
        </div>
      </PartTip>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label={`Tag com a label longa ${LONG_LABEL} quebrada em duas linhas`}
    >
      <div className="flex w-70">
        <Tag
          onDismiss={noop}
          className="py-1 [&_[data-slot=tag-label]]:whitespace-normal"
        >
          {LONG_LABEL}
        </Tag>
      </div>
    </Example>
  )
}
