import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

import cursorGrab from "../assets/cursor-grab.svg"
import cursorGrabbing from "../assets/cursor-grabbing.svg"
import cursorPointer from "../assets/cursor-pointer.svg"

// O ponteiro dos exemplos: a mão do Figma (Cursors / Link & Status, asset
// baixado do Figma), 24 × 24px. É o cursor de todas as animações de clique e
// áreas de interação da documentação; os gestos de arrastar usam o
// `TouchPoint` (no fim do arquivo).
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

// O toque dos gestos de arrastar (swipe, rolagem): a mão apontando é o
// cursor de clique; num gesto de arrastar numa tela de celular, o ponto de
// toque é um círculo de 40px, como nas gravações de tela de celular, com
// Background/Inverse/Default a 25% e borda de Background/Primary, para
// aparecer sobre qualquer conteúdo.
// É também o toque simples numa tela sem mouse (o Tooltip): sem cursor, o
// círculo aparece ao encostar e some ao soltar. O centro do círculo fica no
// ponto de `left`/`top` (pela propriedade `translate`); o `transform` de quem usa
// fica livre para a escala do toque.
export function TouchPoint({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none block size-10 -translate-1/2 rounded-full border-2 border-background-primary/80 bg-background-inverse-default/25 shadow-sm",
        className
      )}
      style={style}
    />
  )
}

// O cursor do arrastar e soltar no desktop (Cursors / Drag n Drop do DS,
// assets baixados do Figma), 24 × 24px: a mão aberta (Grab) antes de pegar
// e depois de soltar, e a mão fechada (Grabbing) enquanto segura o que é
// arrastado. O centro da mão fica no ponto de `left`/`top` (ou do
// `translate`), que é onde o objeto arrastado também fica preso.
export function GrabCursor({
  grabbing = false,
  className,
  style,
}: {
  grabbing?: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <img
      src={grabbing ? cursorGrabbing : cursorGrab}
      alt=""
      width={24}
      height={24}
      aria-hidden
      className={cn("pointer-events-none size-6 max-w-none", className)}
      style={{ marginLeft: -12, marginTop: -12, ...style }}
    />
  )
}
