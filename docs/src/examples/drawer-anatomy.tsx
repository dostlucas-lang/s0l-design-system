import { Button } from "@/components/ui/button"
import {
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { Scaled } from "../layout/overlays"
import { SlotPlaceholder } from "./bottom-sheet-static"
import { DRAWER, StaticDrawer } from "./drawer-content"

// No board, o Drawer tem 360px e o diagrama, 442px; aqui, 328px, para o
// diagrama (com os números dos dois lados) caber nos 408px do box sem
// redução.
const ANATOMY_SCALE = 328 / DRAWER.width

// Anatomia do Drawer (Figma: nó 1398:4287, "Anatomy"): o Drawer de 460px
// reduzido, o Container contornado com o
// número à direita, Header, Body e Footer contornados com os números à
// esquerda, Title e Button Close com os números em cima e a Scroll Bar com
// o número à direita. No lugar do histórico do board, o Slot (o Body é a
// área livre do componente), com conteúdo invisível para a barra aparecer.

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-end",
    target: bySelector("[data-slot=drawer-content]"),
  },
  {
    number: 2,
    kind: "area-start",
    target: bySelector("[data-slot=drawer-header]"),
  },
  { number: 3, kind: "top", target: byText("[data-slot=drawer-title]") },
  { number: 4, kind: "top", target: bySelector("[data-slot=drawer-close]") },
  { number: 5, kind: "area-start", target: bySelector("[data-part=body]") },
  // A barra de rolagem é a do navegador (não dá para medir): um span
  // invisível com a borda direita a 8px da do Body põe o ponto no meio da
  // barra. Ele cobre a metade de baixo do Body, para o 6 ficar abaixo do 1
  // (o meio do Container), como no board.
  { number: 6, kind: "end", target: bySelector("[data-part=scrollbar]") },
  {
    number: 7,
    kind: "area-start",
    target: bySelector("[data-slot=drawer-footer]"),
  },
]

export function DrawerAnatomyExample() {
  return (
    <Example label="Anatomia do Drawer: 1. Container, o painel inteiro; 2. Header, com 3. Title e 4. Button Close; 5. Body, com o Slot e 6. Scroll Bar; 7. Footer, com o botão Fechar">
      <AnatomyCallouts callouts={callouts} className="h-[596px] w-[408px]">
        <Scaled
          width={DRAWER.width}
          height={DRAWER.height}
          scale={ANATOMY_SCALE}
          className="absolute top-12 left-10"
        >
          <StaticDrawer>
            <DrawerHeader>
              <DrawerTitle>Title</DrawerTitle>
            </DrawerHeader>
            <div
              data-part="body"
              className="relative flex min-h-0 flex-1 flex-col"
            >
              <DrawerBody>
                <SlotPlaceholder />
                <span className="h-[2400px] shrink-0" />
              </DrawerBody>
              <span
                data-part="scrollbar"
                className="absolute right-2 bottom-0 h-1/2 w-0"
              />
            </div>
            <DrawerFooter>
              <Button>Fechar</Button>
            </DrawerFooter>
          </StaticDrawer>
        </Scaled>
      </AnatomyCallouts>
    </Example>
  )
}
