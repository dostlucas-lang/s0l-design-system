import {
  Calendar03Icon,
  ChartHistogramIcon,
  File01Icon,
  Message01Icon,
  Settings01Icon,
  UserMultipleIcon,
  Image01Icon,
  Folder01Icon,
} from "@hugeicons/core-free-icons"

import type { IconSvgElement } from "@/components/ui/icon"
import { Tile, type TileProps } from "@/components/ui/tile"

// Conteúdo comum dos exemplos do Tile: os atalhos de um produto qualquer (quase os do
// "Card ou Tile?", no Card), no lugar dos do board, de um banco (Pix,
// Transferir, Pagar, Cobrar, Extrato, Cartões…).
// Labels de até 72px, o espaço de uma palavra no Medium: "Arquivos", não
// "Documentos", que seria cortada.

export type Shortcut = { label: string; icon: IconSvgElement }

export const shortcuts: Shortcut[] = [
  { label: "Arquivos", icon: File01Icon },
  { label: "Agenda", icon: Calendar03Icon },
  { label: "Mensagens", icon: Message01Icon },
  { label: "Relatórios", icon: ChartHistogramIcon },
  { label: "Equipe", icon: UserMultipleIcon },
  { label: "Imagens", icon: Image01Icon },
  { label: "Projetos", icon: Folder01Icon },
  { label: "Ajustes", icon: Settings01Icon },
]

/** Os Tiles reais de uma lista de atalhos; o espaço entre eles é de quem usa. */
export function Tiles({
  items,
  ...props
}: { items: Shortcut[] } & Omit<TileProps, "icon" | "label">) {
  return items.map((item, i) => (
    <Tile key={i} icon={item.icon} label={item.label} {...props} />
  ))
}
