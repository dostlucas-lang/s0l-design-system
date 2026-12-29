import {
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { Scaled, StaticModal } from "../layout/overlays"
import { SlotPlaceholder } from "./bottom-sheet-static"
import { ConfirmActions, MODAL_WIDTH } from "./modal-content"

// Anatomia do Modal (Figma: IB 1382:4840 e APP 2320:11252). Como na do
// Drawer: 328px em vez dos 360px dos boards, para o diagrama com os números
// caber nos 408px do box sem redução; o Slot no Body, com conteúdo invisível
// para a barra de rolagem aparecer. No IB, a lista tem a Scroll Bar (6) e o
// Footer (7), mas o diagrama não marca a barra e põe o 6 no Footer; aqui,
// os números seguem a lista.
const ANATOMY_SCALE = 328 / MODAL_WIDTH
const HEIGHT = 480

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-end",
    target: bySelector("[data-slot=modal-content]"),
  },
  {
    number: 2,
    kind: "area-start",
    target: bySelector("[data-slot=modal-header]"),
  },
  { number: 3, kind: "top", target: byText("[data-slot=modal-title]") },
  { number: 4, kind: "top", target: bySelector("[data-slot=modal-close]") },
  { number: 5, kind: "area-start", target: bySelector("[data-part=body]") },
  // A barra de rolagem é a do navegador (não dá para medir): um span
  // invisível na metade de baixo do Body põe o ponto no meio dela, abaixo
  // do 1 (o meio do Container).
  { number: 6, kind: "end", target: bySelector("[data-part=scrollbar]") },
  {
    number: 7,
    kind: "area-start",
    target: bySelector("[data-slot=modal-footer]"),
  },
]

export function ModalAnatomyExample() {
  return (
    <Example label="Anatomia do Modal: 1. Container, o painel inteiro; 2. Header, com 3. Title e 4. Button Close; 5. Body, com o Slot e 6. Scroll Bar; 7. Footer, com os botões Cancelar e Confirmar">
      <AnatomyCallouts callouts={callouts} className="h-[366px] w-[408px]">
        <Scaled
          width={MODAL_WIDTH}
          height={HEIGHT}
          scale={ANATOMY_SCALE}
          className="absolute top-12 left-10"
        >
          <StaticModal className="h-full">
            <ModalHeader>
              <ModalTitle>Title</ModalTitle>
            </ModalHeader>
            <div
              data-part="body"
              className="relative flex min-h-0 flex-1 flex-col"
            >
              <ModalBody>
                <SlotPlaceholder />
                <span className="h-[1200px] shrink-0" />
              </ModalBody>
              <span
                data-part="scrollbar"
                className="absolute right-2 bottom-0 h-1/2 w-0"
              />
            </div>
            <ModalFooter>
              <ConfirmActions label="Confirmar" />
            </ModalFooter>
          </StaticModal>
        </Scaled>
      </AnatomyCallouts>
    </Example>
  )
}
