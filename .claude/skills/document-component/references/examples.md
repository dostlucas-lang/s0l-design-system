# Receitas de exemplos

Cada receita aponta para onde ela já está implementada no Button. Leia o
código de lá antes de repetir o padrão.

## A moldura: `Example`

```tsx
<Example
  kind="do"                       // "do" | "dont" | "caution" | omitido
  label="Descrição completa da imagem para leitor de tela"
  className="…"                   // opcional, ajusta a moldura
>
  …
</Example>
```

- Sem `kind`: moldura neutra (Anatomia, propriedades). Com `kind`: faixa
  colorida à esquerda, selo no canto e 72px no topo.
- O `label` é o único texto que o leitor de tela recebe; o leitor anuncia
  "Fazer: …" / "Não fazer: …" antes dele. Descreva o que se vê e o que importa
  para a regra (textos dos botões, ordem, posição), em uma ou duas frases.
- Um box mostra **um cenário**. Prefira separar cenários com regras
  diferentes em blocos próprios (Fazer, Cuidado) a empilhar vários cenários
  com legenda roxa no mesmo box.

## Componentes e conteúdo

- Importe de `@/components/ui/<nome>`; ícones são Hugeicons
  (`@hugeicons/core-free-icons`) via `HugeiconsIcon`. Confira se o ícone
  existe em `node_modules/@hugeicons/core-free-icons/dist/types/index.d.ts`.
- Ícone ao lado de texto: `data-icon="inline-start"` ou `"inline-end"`
  (helper `Icon` em `button-guidelines.tsx`).
- Cada variante leva uma ação que combina com ela (Primary = ação principal,
  Danger = Excluir/Remover...). Veja o mapa `actions` em `button-variants.tsx`.
- Botões e componentes em hug contents: não force larguras iguais. Em grades,
  use `inline-grid` com `justify-items-start`.
- Componente iconOnly no exemplo precisa de `aria-label` mesmo dentro do
  `inert`, para o código ficar correto se for copiado.

## Propriedades numeradas (Estados, Tamanhos, Estilo, Nível)

Estados que andam juntos ficam **agrupados sob o mesmo número**: no
Accordion, cada número mostra o item recolhido e, logo abaixo, o mesmo item
expandido ("1. Collapsed / Expanded"). Um estado que não muda o resto (como
Disabled) aparece só na forma principal (recolhido). Veja `StateGroup` em
`accordion-variants.tsx`.


`button-variants.tsx`. Cada item tem um `AnnotationNumber` à esquerda,
alinhado à `TermList` do texto. Padrões prontos lá: `NumberedRow` (linha) e
`NumberedStack` (grupo empilhado). Grade típica:
`inline-grid grid-cols-[14px_auto] gap-6`.

Uma variante para fundo escuro (Inverse) vai numa faixa
`bg-background-inverse-default` dentro da mesma moldura (`ButtonStyleExample`).

## Estados de interação fixos

```tsx
export function XStatesExample() {
  useForcedStates()
  return <X data-force-hover="" /> /* e data-force-active="" */
}
```

O hook copia as regras `:hover`/`:active` do CSS real para esses atributos,
então o exemplo acompanha mudanças no DS. Disabled e Loading usam as props
reais do componente.

## Redução proporcional (todos os boxes)

**Regra: nenhum exemplo rola nem é cortado por falta de largura.** O
`Example` faz isso sozinho: quando o conteúdo não cabe dentro do padding do
box, ele encolhe por inteiro, na proporção; com espaço, fica no tamanho real.
Para funcionar:

- O conteúdo do `Example` é **um bloco só** (um elemento raiz), que o box
  centraliza. Vários blocos? Envolva num `div` (ex.: `flex w-full flex-col`
  para faixas de ponta a ponta, como em `ButtonStyleExample`).
- Use **larguras fixas** no conteúdo (`w-80`, `w-90`, `w-[402px]`), **sem
  `max-w-full`**: com `max-w-full` o conteúdo se espreme e quebra linhas em
  vez de encolher.
- Não use `overflow-x-auto`, `justify-center-safe` nem largura mínima no
  exemplo para lidar com falta de espaço.
- Medidas feitas com `getBoundingClientRect` dentro do exemplo (cursores,
  marcadores) precisam dividir por `screenScale(el)`; `offsetWidth`,
  `offsetHeight` e `offsetTop` já vêm no tamanho real.

## Anatomia

`button-anatomy.tsx`. O componente real dentro de `AnatomyDiagram`, com
marcadores que **medem** as partes:

```tsx
const markers: AnatomyMarker[] = [
  { number: 1, direction: "down", target: byText("[data-slot=x]") },
  { number: 2, direction: "up", target: bySelector("[data-slot=x] svg") },
]
```

Ache as partes por `data-slot` e `data-icon` do componente (abra
`components/ui/<nome>.tsx`). Conteúdo genérico aqui ("Label", ícone command).

Um diagrama por `Example`: quando o componente tem um detalhe com anatomia
própria (o Content Left do Accordion), ele vai num segundo bloco, com o
título no texto à esquerda (`RowLabel`) e a lista continuando a numeração.
Slots livres do componente aparecem como a área tracejada roxa "Slot" do
Figma (`SlotPlaceholder` em `accordion-anatomy.tsx`). Para ponteiros com
linhas de tamanhos diferentes, áreas contornadas e números alinhados numa
linha ou coluna, use `AnatomyCallouts` e confira cada número com o Figma.

`AnatomyDiagram` e `AnatomyCallouts` (marcadores com linhas de tamanhos
diferentes, áreas e colunas de números, ver `accordion-anatomy.tsx`) medem
as partes na tela e desfazem a redução do box (ver acima). Um marcador novo
que meça com `getBoundingClientRect` precisa dividir por
`screenScale(root)` (`docs/src/layout/fit.ts`).

## Cenários com legenda

Quando um exemplo precisa mostrar mais de um cenário (ex.: "Horizontal" e
"Empilhado"), use uma coluna `flex w-90 flex-col gap-10`; cada
cenário é `flex flex-col gap-6` com `AnnotationLabel` em cima. Veja
`DestructiveScenarios` e `FooterScenarios`. Para alternativas dentro de um
mesmo Não fazer, separe com `<AnnotationLabel>ou</AnnotationLabel>`.

## Anotações de layout

Roxo `#9747FF` (não é token).

**Área de interação** (frames "Click Area" do Figma): a área clicável pintada
em roxo a 30% (`bg-[#9747ff]/30`, sem tracejado e sem legenda) e o cursor do
Figma (`docs/src/assets/cursor-default.svg`) sobre ela. Veja
`InteractionAreaDoExample` em `accordion-guidelines.tsx`.

Em `schematic.tsx`:
- `MarginFrame`: uma área com as margens de 24px marcadas em roxo translúcido.
- `AnnotationArrow`: seta horizontal indicando direção (ordem dos itens).
Veja `ActionListRow` em "Lista de ações".

## Esqueletos (página e modal em miniatura)

Para regras de layout em que o conteúdo distrai. Só formas, tokens primitivos
de cinza (`gray-100` campos, `gray-200` borda, `gray-300` labels, `gray-500`
barra do navegador) e as cores reais do Button.

```tsx
<MiniPage
  actions={<><MiniButton variant="ghost" /><span className="flex-1" />
            <MiniButton variant="secondary" /><MiniButton variant="primary" /></>}
  overlay={<MiniModal actions={…MiniButton size="sm"…} />}   // opcional
/>
```

Medidas (do Figma): página 360 × 228px, formulário de 248px, botões
58 × 20px (`sm`: 48 × 20px), modal 198 × 114px. `MiniButton` aceita `danger`.
Se o componente novo precisar de outra forma em miniatura (uma lista, um
card), crie-a em `schematic.tsx` no mesmo padrão e escala.

## Overlays estáticos

Tooltip, Dropdown, Modal, Popover do DS são posicionados fora da moldura
(portal) e mudam de lado perto das bordas. Nos exemplos, use cópias
estáticas que reproduzem as medidas e tokens do componente real (leia o
`components/ui/<nome>.tsx` para pegar classes e espaçamentos):
- `StaticTooltip` (`schematic.tsx`): preso acima e centralizado no filho.
- `StaticModal` (`button-guidelines.tsx`): título, X, texto e ações; `stacked`
  empilha as ações em largura total.
- `DemoMenu` (`button-guidelines.tsx`): a lista do Dropdown, a 12px do botão.

Dentro dessas cópias, os botões e ícones continuam sendo os reais.

## Animações

Quando o comportamento é o assunto da regra (abrir um menu, expandir itens,
rolar). Duas formas:

**Com o componente real, controlado por uma sequência** (preferida quando o
componente muda de tamanho, como o Accordion). Veja `AccordionDemo` em
`accordion-guidelines.tsx`:
- Um loop assíncrono muda o estado do componente (`value`) e o hover forçado
  (`data-force-hover` + `useForcedStates`); o cursor do Figma é um `img`
  com `transform` e transição.
- As posições do cursor são **medidas** nos elementos reais (divididas por
  `screenScale`), então acompanham o layout.
- O cursor começa e volta **ao lado** do componente (à direita), não abaixo,
  para não gastar altura; só aparece depois de chegar ao ponto de partida.
- **A altura do box não muda** durante o loop: cópias invisíveis
  (`invisible`, `aria-hidden`) dos estados mais altos, na mesma célula de um
  grid, reservam o espaço; a camada animada fica fora do fluxo
  (`absolute`).
- Com `prefers-reduced-motion`: o estado final parado, sem cursor.

**Rolagem** (`useScrollLoop` e `ScrollBar` em `accordion-guidelines.tsx`):
uma área de altura fixa (`overflow-hidden`) e o conteúdo movido com a Web
Animations API. Ritmo de rolagem real: **um único impulso** que arranca
rápido e desacelera (`cubic-bezier(0.15, 0.75, 0.3, 1)`, ~1s) para descer
até o fim, pausa, e outro para voltar; não precisa dar tempo de leitura. A
barra segue o ".Scroll Bar Vertical" do Figma: coluna de 12px com 4px de
respiro em cima e embaixo, pílula de 6px em
`bg-background-inverse-default` a 30%, com altura proporcional à parte
visível. A distância vem do conteúdo medido (`offsetHeight`), então vale
para qualquer largura.

**Com keyframes CSS** (camadas sobrepostas, quando o tamanho não muda):
receitas em `MenuDoExample` / `MoreActionsDoExample` e nos keyframes
`menu-demo-*` / `more-demo-*` de `docs/src/index.css`.

- Um ciclo de 6s em loop, com classes `<nome>-demo-<parte>` e keyframes de
  mesmo nome; todas as partes no mesmo ciclo, sincronizadas por porcentagem.
- O cursor (`Cursor`, a seta do sistema) se move o mínimo possível e começa e
  termina no mesmo ponto, para o loop não ter movimento de volta.
- Hover e pressed são camadas (spans) sobrepostas ao componente com opacidade
  animada; o tooltip fica visível enquanto o cursor está sobre o elemento.
- Em `@media (prefers-reduced-motion: reduce)`: sem animação, sem cursor, e o
  estado mais informativo parado (menu aberto, chevron virado).
- O Não fazer correspondente mostra o mesmo momento-chave; pode ser animado
  quando o erro só aparece em movimento (rolagem interna).

## Checklist de um exemplo

- [ ] Medidas e cores conferem com o Figma (medidas no navegador).
- [ ] Só tokens do DS (exceto anotação roxa e o que o Figma marca como não-token, com comentário).
- [ ] `label` descreve a imagem completa.
- [ ] Do e Don't mostram o mesmo cenário, mudando só a regra.
- [ ] Um bloco raiz com largura fixa (320px por padrão), sem `max-w-full`; em 1024px e mobile aparece reduzido, sem rolar nem cortar.
- [ ] Espaços do padrão (40px) e estilos internos do componente intactos.
- [ ] Animação: altura do box constante no ciclo e versão para movimento reduzido.
- [ ] Comentário curto no topo do exemplo dizendo o que ele mostra e de onde veio (nó do Figma).
