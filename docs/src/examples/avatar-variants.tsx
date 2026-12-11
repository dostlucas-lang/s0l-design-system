import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import { AnnotationNumber, Example } from "../layout/doc"

// Tamanhos (prop `size`) e Cores (prop `color`) do Avatar, com o componente
// real e as iniciais. Os números ficam acima de cada avatar, na ordem da
// lista do texto.

/**
 * Uma fileira de avatares com o número de cada um em cima. Os avatares se
 * alinham pelo topo, à mesma distância dos números.
 */
function NumberedRow({ children }: { children: React.ReactNode[] }) {
  return (
    <div className="inline-grid grid-flow-col grid-rows-[auto_auto] items-start justify-items-center gap-x-8 gap-y-4">
      {children.map((child, i) => (
        <div key={i} className="contents">
          <AnnotationNumber number={i + 1} className="w-auto" />
          {child}
        </div>
      ))}
    </div>
  )
}

const sizes = ["xs", "sm", "md", "lg", "xl"] as const

export function AvatarSizesExample() {
  return (
    <Example label="Tamanhos do Avatar, com as iniciais RC, do menor para o maior: 1. X-Small, 24px; 2. Small, 32px; 3. Medium, 40px; 4. Large, 56px; 5. X-Large, 64px">
      <NumberedRow>
        {sizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>RC</AvatarFallback>
          </Avatar>
        ))}
      </NumberedRow>
    </Example>
  )
}

const colors = [
  { color: "accent", initials: "RC" },
  { color: "blue", initials: "AS" },
  { color: "green", initials: "MP" },
  { color: "yellow", initials: "JL" },
  { color: "red", initials: "BF" },
] as const

export function AvatarColorsExample() {
  return (
    <Example label="Cores do Avatar, no tamanho Large, cada uma com as iniciais de uma pessoa: 1. Accent, RC; 2. Blue, AS; 3. Green, MP; 4. Yellow, JL; 5. Red, BF">
      <NumberedRow>
        {colors.map(({ color, initials }) => (
          <Avatar key={color} size="lg" color={color}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </NumberedRow>
    </Example>
  )
}
