import { Tile } from "@/components/ui/tile"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { shortcuts } from "./tile-content"

// Estados e Tamanhos do Tile. Figma: Documentações DS IB (Rascunho), nodes
// 518:520 e 518:801, e Documentações DS APP (Rascunho), nodes 2227:4101 e
// 2227:4131. Um por linha, como no board do APP.

const [files] = shortcuts

const states = [
  { status: "Default" },
  { status: "Hover", props: { "data-force-hover": "" } },
  { status: "Focus", props: { "data-force-focus": "" } },
  { status: "Disabled", props: { disabled: true } },
]

export function TileStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Tile Arquivos: 1. Default, fundo branco; 2. Hover, fundo levemente escurecido; 3. Focus, com um contorno em volta; 4. Disabled, fundo, ícone e label apagados, sem sombra">
      <div className="inline-grid grid-cols-[14px_auto] items-center gap-6">
        {states.map(({ status, props }, i) => (
          <div key={status} className="contents">
            <AnnotationNumber number={i + 1} />
            <Tile {...files} {...props} />
          </div>
        ))}
      </div>
    </Example>
  )
}

export function TileSizesExample() {
  return (
    <Example label="Tamanhos do Tile Arquivos: 1. Small, um quadrado pequeno só com o ícone e a label embaixo dele; 2. Medium, um quadrado com o ícone no alto e a label embaixo, à esquerda; 3. Large, um retângulo com o ícone e a label no centro">
      <div className="inline-grid grid-cols-[14px_144px] items-center gap-6">
        {(["sm", "md", "lg"] as const).map((size, i) => (
          <div key={size} className="contents">
            <AnnotationNumber number={i + 1} />
            <span className="flex justify-center">
              {/* O Large com a largura máxima dele, 144px. */}
              <Tile
                {...files}
                size={size}
                className={size === "lg" ? "w-full" : undefined}
              />
            </span>
          </div>
        ))}
      </div>
    </Example>
  )
}
