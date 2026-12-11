import {
  BottomSheetBody,
  BottomSheetSearch,
} from "@/components/ui/bottom-sheet"
import { InputSearch } from "@/components/ui/input-search"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector, byText } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import {
  SheetFooter,
  SheetHeader,
  SlotPlaceholder,
  StaticSheet,
} from "./bottom-sheet-static"

// Anatomia do Bottom Sheet, como na imagem de referência: as áreas (Header,
// Search, Body e Footer) contornadas, com os números à esquerda; Title,
// Handler e Button Close com os números em cima; a Scroll Bar com o número
// à direita. Diferenças da imagem: entra o Search, que o componente tem, e
// os números seguem a lista do texto (na imagem, o Handler é o 4 e o Title,
// o 5, ao contrário do texto original).

const callouts: Callout[] = [
  {
    number: 1,
    kind: "area-start",
    target: bySelector("[data-slot=bottom-sheet-header]"),
  },
  {
    number: 2,
    kind: "area-start",
    target: bySelector("[data-slot=bottom-sheet-search]"),
  },
  {
    number: 3,
    kind: "area-start",
    target: bySelector("[data-part=body]"),
  },
  {
    number: 4,
    kind: "area-start",
    target: bySelector("[data-slot=bottom-sheet-footer]"),
  },
  { number: 5, kind: "top", target: byText("[data-slot=bottom-sheet-title]") },
  {
    number: 6,
    kind: "top",
    target: bySelector("[data-slot=bottom-sheet-handler] span"),
  },
  {
    number: 7,
    kind: "top",
    target: bySelector("[data-slot=bottom-sheet-close]"),
  },
  // A barra de rolagem é a do navegador (não dá para medir): um span
  // invisível da altura do Body, com a borda direita a 8px da dele (mais
  // meio ponto, 5px: o meio da barra de 10px), põe o ponto no centro da
  // barra inteira, com as setas.
  { number: 8, kind: "end", target: bySelector("[data-part=scrollbar]") },
]

export function BottomSheetAnatomyExample() {
  return (
    <Example label="Anatomia do Bottom Sheet, de cima para baixo: 1. Header, com 5. Title e 7. Button Close; 2. Search; 3. Body, com o Slot e 8. Scroll Bar; 4. Footer, com Limpar, Voltar e Aplicar. 6. Handler, a barra no topo">
      <AnatomyCallouts
        callouts={callouts}
        className="h-[376px] w-[440px] shrink-0"
      >
        {/* isolate: o z-50 da superfície fica preso aqui dentro, e os
            marcadores, que vêm depois, ficam na frente. */}
        <div className="absolute top-11 left-11 isolate">
          <StaticSheet>
            <SheetHeader />
            <BottomSheetSearch>
              <InputSearch placeholder="Buscar" />
            </BottomSheetSearch>
            {/* O Body com mais conteúdo que altura, para a barra aparecer. */}
            <div data-part="body" className="relative flex h-28 flex-col">
              <BottomSheetBody className="gap-4">
                <SlotPlaceholder />
                <span className="h-32 shrink-0" />
              </BottomSheetBody>
              <span
                data-part="scrollbar"
                className="absolute inset-y-0 right-2 w-0"
              />
            </div>
            <SheetFooter />
          </StaticSheet>
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
