import {
  ArrowRight02Icon,
  CancelCircleIcon,
  Download01Icon,
  LinkSquare02Icon,
} from "@hugeicons/core-free-icons"

import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { Link, type LinkProps } from "@/components/ui/link"

// Conteúdo comum dos exemplos do Link. Figma: Documentações DS IB
// (Rascunho), seção Doc. Link (node 74:35932), e Documentações DS APP
// (Rascunho) (mesmo node), boards da BMP adaptados ao DS. Conteúdo genérico
// no lugar dos termos bancários do board (aprovado): "Abrir comprovante" →
// "Abrir documento", "Cancelar transferência" → "Cancelar pedido". Os links
// são `href="#"`: o conteúdo dos exemplos é `inert`.

/** Um ícone do Hugeicons para o `iconLeft` ou o `iconRight` do Link. */
export function icon(svg: IconSvgElement) {
  return <HugeiconsIcon icon={svg} />
}

/** "Ver detalhes", Neutral, com a seta à direita (navegação). */
export function DetailsLink(props: LinkProps) {
  return (
    <Link href="#" iconRight={icon(ArrowRight02Icon)} {...props}>
      Ver detalhes
    </Link>
  )
}

/** "Abrir documento", Accent, com o ícone de link externo à direita. */
export function DocumentLink(props: LinkProps) {
  return (
    <Link href="#" color="accent" iconRight={icon(LinkSquare02Icon)} {...props}>
      Abrir documento
    </Link>
  )
}

/** "Cancelar pedido", Danger, com o ícone de cancelar à esquerda. */
export function CancelLink(props: LinkProps) {
  return (
    <Link href="#" color="danger" iconLeft={icon(CancelCircleIcon)} {...props}>
      Cancelar pedido
    </Link>
  )
}

/** "Baixar relatório", Neutral, com o ícone de download à esquerda. */
export function ReportLink(props: LinkProps) {
  return (
    <Link href="#" iconLeft={icon(Download01Icon)} {...props}>
      Baixar relatório
    </Link>
  )
}
