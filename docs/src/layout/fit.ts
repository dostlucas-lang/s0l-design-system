/**
 * Quanto o elemento está reduzido na tela (1 = tamanho real): os exemplos
 * encolhem na proporção quando não cabem no box (ver `Example`). Divide as
 * medidas de `getBoundingClientRect` para voltar ao tamanho de layout.
 */
export function screenScale(el: HTMLElement) {
  return el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1
}
