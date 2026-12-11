import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import {
  AnatomyDiagram,
  bySelector,
  byText,
  type AnatomyMarker,
} from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { avatarPhoto } from "./avatar-photo"

// Anatomia do Avatar: os dois tipos lado a lado, no tamanho X-Large, com o
// componente real. O tipo é implícito: com foto, o AvatarImage; sem foto, as
// iniciais do AvatarFallback. O 1 (Container) e o 2 (Foto) apontam o mesmo
// círculo, em cima e embaixo, porque a foto ocupa o container inteiro. Sem
// board de documentação do Avatar no Figma ainda: as medidas são as do
// componente.

const markers: AnatomyMarker[] = [
  { number: 1, direction: "down", target: bySelector("[data-slot=avatar]") },
  { number: 2, direction: "up", target: bySelector("[data-slot=avatar]") },
  {
    number: 3,
    direction: "down",
    target: byText("[data-slot=avatar-fallback]"),
  },
]

export function AvatarAnatomyExample() {
  return (
    <Example label="Anatomia do Avatar, com dois avatares lado a lado: à esquerda, com foto, 1. Container, o círculo, e 2. Foto; à direita, sem foto, 3. Iniciais, AA">
      <AnatomyDiagram markers={markers} className="flex items-center gap-16">
        <Avatar size="xl">
          <AvatarImage src={avatarPhoto} alt="" />
        </Avatar>
        <Avatar size="xl">
          <AvatarFallback>AA</AvatarFallback>
        </Avatar>
      </AnatomyDiagram>
    </Example>
  )
}
