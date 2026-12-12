import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

import cursorPointer from "../assets/cursor-pointer.svg"

// O ponteiro dos exemplos: a mão do Figma (Cursors / Link & Status, asset
// baixado do Figma), 24 × 24px. É o cursor de todas as animações e áreas de
// interação da documentação.
//
// A ponta do dedo fica em (9,3; 4,4) no desenho. A imagem é deslocada por
// margem para que a ponta fique em (1, 1) da posição do elemento, o mesmo
// ponto da seta usada antes: as posições dos keyframes (`translate`) e de
// `top`/`left` apontam para onde o dedo toca. O clique (`scale`) encolhe a
// mão em volta da ponta do dedo, que não sai do alvo.

/** A ponta do dedo no desenho de 24 × 24px. */
const TIP = { x: 9.3, y: 4.4 }

export function Cursor({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  return (
    <img
      src={cursorPointer}
      alt=""
      width={24}
      height={24}
      aria-hidden
      className={cn("pointer-events-none size-6 max-w-none", className)}
      style={{
        marginLeft: 1 - TIP.x,
        marginTop: 1 - TIP.y,
        transformOrigin: `${TIP.x}px ${TIP.y}px`,
        ...style,
      }}
    />
  )
}
