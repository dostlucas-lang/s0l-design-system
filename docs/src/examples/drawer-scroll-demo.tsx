import { useRef } from "react"

import { Scaled } from "../layout/overlays"
import { useScrollLoop } from "../layout/scroll-loop"

import { DRAWER, DRAWER_SCALE, HistoryDrawer } from "./drawer-content"

// Altura e rolagem, animado (pedido da pessoa, no lugar das marcações
// "Fixo" do board): o Body real do Drawer rola até o fim e volta ao topo,
// com a barra de rolagem do próprio Body acompanhando, enquanto o Header e
// o Footer ficam parados. A rolagem muda o `scrollTop` do `DrawerBody`, sem
// ponteiro (como a rolagem da página no Accordion): um impulso que arranca
// rápido e desacelera (~1s) para descer, uma pausa e outro para subir. A
// distância é medida (`scrollHeight - clientHeight`). Com movimento
// reduzido: o Drawer parado no topo.
//
// No Não fazer (`fixed={false}`), a mesma rolagem, mas da superfície
// inteira: o Body perde a rolagem própria e o Header e o Footer rolam junto
// com a lista, saindo da área visível. A barra de rolagem fina, nas cores
// do Body, passa para a superfície.

export function DrawerScrollDemo({ fixed = true }: { fixed?: boolean }) {
  const body = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLDivElement>(null)

  useScrollLoop(fixed ? body : surface)

  return (
    <Scaled width={DRAWER.width} height={DRAWER.height} scale={DRAWER_SCALE}>
      {fixed ? (
        <HistoryDrawer bodyRef={body} />
      ) : (
        <HistoryDrawer
          surfaceRef={surface}
          className="[scrollbar-width:thin] [scrollbar-color:var(--s0l-background-inverse-primary)_var(--s0l-background-secondary)] overflow-y-auto"
          bodyClassName="flex-none overflow-visible"
        />
      )}
    </Scaled>
  )
}
