import { Fragment, type ReactNode } from "react"
import { ArrowLeft02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"

import { Link } from "@/components/ui/link"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { CancelLink, DetailsLink, DocumentLink, icon } from "./link-content"

// Estados, Estilo e Tamanhos do Link (board IB nodes 427:38253, 427:38283,
// 427:38274; APP nodes 2142:2247, 2142:2169, 2142:2195), numa coluna
// numerada, 24px entre os itens, como no board.

const grid = "grid grid-cols-[14px_auto] items-center gap-x-5 gap-y-6"
// No Estilo, a coluna dos Links tem largura fixa, para o Inverse, na faixa
// escura, alinhar com os de cima.
const styleGrid = "grid grid-cols-[14px_176px] items-center gap-x-5 gap-y-6"

function Numbered({
  items,
  className = grid,
}: {
  items: ReactNode[]
  className?: string
}) {
  return (
    <div className={className}>
      {items.map((item, i) => (
        <Fragment key={i}>
          <AnnotationNumber number={i + 1} />
          <div className="flex">{item}</div>
        </Fragment>
      ))}
    </div>
  )
}

/** "Voltar", Neutral, com a seta à esquerda, como nos Estados do board. */
function BackLink(props: React.ComponentProps<typeof Link>) {
  return (
    <Link href="#" iconLeft={icon(ArrowLeft02Icon)} {...props}>
      Voltar
    </Link>
  )
}

// Estados: o Hover é do board IB (o APP não tem) e do componente (a linha
// do sublinhado engrossa). Hover e Focus ficam fixos no Link real
// (`data-force-hover`, `data-force-focus`).
export function LinkStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Link Voltar, de cima para baixo: 1. Default; 2. Hover, com o sublinhado mais grosso; 3. Focus, com o contorno de foco; 4. Disabled, apagado">
      <Numbered
        items={[
          <BackLink />,
          <BackLink data-force-hover="" />,
          <BackLink data-force-focus="" />,
          <BackLink disabled />,
        ]}
      />
    </Example>
  )
}

// Estilo (no board, "Estilos"): as cores do componente (a prop `color`).
// "Brand" é a cor Accent. O Inverse, que só o board APP tem, fica numa
// faixa escura (Background/Inverse/Default) de ponta a ponta, como no
// Estilo do Button; a numeração continua.
export function LinkStyleExample() {
  return (
    <Example
      label="Estilos do Link: 1. Neutral, Ver detalhes; 2. Accent, Abrir documento; 3. Danger, Cancelar pedido; 4. Inverse, Fechar, sobre a faixa escura"
      className="p-0"
    >
      <div className="flex w-full flex-col">
        <div className="flex justify-center p-10">
          <Numbered
            className={styleGrid}
            items={[<DetailsLink />, <DocumentLink />, <CancelLink />]}
          />
        </div>
        <div className="flex justify-center bg-background-inverse-default p-10">
          {/* A mesma grade de cima: o número e o Link alinhados com os
              da faixa clara. */}
          <div className={styleGrid}>
            <AnnotationNumber number={4} />
            <div className="flex">
              <Link href="#" color="inverse" iconLeft={icon(Cancel01Icon)}>
                Fechar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Example>
  )
}

export function LinkSizesExample() {
  return (
    <Example label="Tamanhos do Link Voltar: 1. Small; 2. Medium">
      <Numbered items={[<BackLink size="sm" />, <BackLink />]} />
    </Example>
  )
}
