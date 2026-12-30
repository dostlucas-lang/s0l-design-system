import { SwipeLoop } from "../layout/swipe-loop"
import { filterChips, Group } from "./chip-content"

// Transbordo, Rolagem horizontal: a animação do gesto (pedido da pessoa; no
// board, a mão parada sobre os Chips). O gesto é de arrastar, então o
// cursor não é a mão apontando, e sim o ponto de toque (`TouchPoint`), como
// num celular.
//
// A tela de 360px com o grupo Filtros real, na rolagem padrão do Chip
// Group. O ciclo:
// 1. o dedo toca à direita da linha e arrasta para a esquerda; os Chips
//    acompanham o dedo (o `scrollLeft` da linha do componente);
// 2. o dedo solta e a linha continua por inércia até o fim, mostrando Data
//    e o Limpar;
// 3. pausa, e o gesto contrário volta a linha ao começo.
// O ciclo termina onde começou, sem salto. Com movimento reduzido: a linha
// parada no começo, sem o toque.

export function OverflowScrollDemo() {
  return (
    <SwipeLoop row="[data-slot=chip-group-chips]">
      <Group label="Filtros" overflow="scroll" chips={filterChips(4)} clear />
    </SwipeLoop>
  )
}
