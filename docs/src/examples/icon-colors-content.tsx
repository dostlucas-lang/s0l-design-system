import {
  AlertCircleIcon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"

import type { IconSvgElement } from "@/components/ui/icon"
import { IconColors } from "@/components/ui/icon-colors"

// Conteúdo comum dos exemplos do Icon Colors. Figma: Documentações DS APP
// (Rascunho), seção Doc (node 2283:10695). O board tem a cor Neutral, que o
// componente não tem: ela saiu, e a Info, que o componente tem e o board
// não, entrou depois da Accent (a ordem do componente). Cada cor leva um
// ícone que combina com ela; o Upload da Neutral saiu com ela.

type Color = "accent" | "info" | "success" | "warning" | "danger"

export const COLORS: { color: Color; icon: IconSvgElement; name: string }[] = [
  { color: "accent", icon: Search01Icon, name: "Accent, lupa" },
  { color: "info", icon: InformationCircleIcon, name: "Info, informação" },
  { color: "success", icon: CheckmarkCircle02Icon, name: "Success, check" },
  { color: "warning", icon: AlertCircleIcon, name: "Warning, exclamação" },
  { color: "danger", icon: CancelCircleIcon, name: "Danger, X" },
]

// No Não fazer, cada cor recebe o ícone de outra, como no board.
const SHUFFLED = [
  AlertCircleIcon,
  CancelCircleIcon,
  Search01Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
]

/** As cinco cores numa linha, 24px entre elas (23px no board). */
export function ColorRow({
  container = true,
  shuffled = false,
}: {
  container?: boolean
  shuffled?: boolean
}) {
  return (
    <div className="flex w-max items-center gap-6">
      {COLORS.map(({ color, icon }, i) => (
        <IconColors
          key={color}
          color={color}
          container={container}
          icon={shuffled ? SHUFFLED[i] : icon}
        />
      ))}
    </div>
  )
}
