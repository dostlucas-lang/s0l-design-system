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
- **Fotos de pessoas:** use a foto das stories, pelo caminho de
  `docs/src/examples/avatar-photo.ts` (com o `BASE_URL`, para funcionar no
  GitHub Pages). Não baixe fotos novas.
- **Foto distorcida ou mal cortada** (Não fazer do Avatar): o componente
  real com `overflow-hidden` e a imagem esticada (`w-[150%] shrink-0
  object-fill`, centralizada com `-left-1/4`) ou ampliada (`scale-[2.2]
  origin-bottom`). O `shrink-0` é necessário: sem ele o flex do Avatar
  encolhe a imagem de volta.
- **Nomes e iniciais:** pessoas inventadas, com nome do meio quando a regra
  é sobre as iniciais ("Rafael Almeida Costa" → RC).
- **Conteúdo livre (Custom) fora da Anatomia:** um conteúdo de verdade com
  componentes do DS que caiba no componente. No Card, o progresso de um
  projeto com a Progress Bar (`ProgressContent` em `card-content.tsx`).
  Componentes com largura fixa por padrão (a Progress Bar tem 240px)
  levam `w-full` para ocupar o espaço.
- **Componente montado por partes** (o Empty State: Icon, Header com
  Title e Description, Actions): uma peça que recebe o conteúdo e monta
  as partes só quando há valor (`Empty` em `empty-state-content.tsx`), e
  os conteúdos que se repetem como peças prontas (`ProjectsEmpty`,
  `MembersEmpty`), com a direção e a segunda ação como props.
- **Sem fundo branco em volta** de um componente que já tem a própria
  superfície (as linhas da Table): ele vai direto no fundo do box. Pedido da
  pessoa.
- **Listas longas nos exemplos:** só as três primeiras linhas da página, com
  a contagem da lista inteira ("1 a 10 de 24 itens"), como no board.
- **Table com a largura de uma coluna** (o Cuidado do Input Number, com
  a coluna "Quantidade" de 156px): o contêiner da Table
  (`[data-slot=table-container]`) ocupa a largura do pai, então uma
  largura na Table a deixa à esquerda do box. Ponha a largura num bloco
  em volta (`<div className="w-39"><Table>…</Table></div>`), e o box o
  centraliza. Campos dentro da Table usam a célula de campo
  (`TableCell type="input-text"`, que tem o espaço do campo de 40px).
- **Slider com nome visível** (a comparação do Input Number): o Slider
  do DS não tem label. Ponha a `Label` do DS acima dele, com o espaço da
  label de um campo (8px, `gap-2`), e ligue as duas por
  `aria-labelledby` (`useId`). A escala só com o mínimo e o máximo
  (`scale={[0, max]}`). O balão com o valor, que o board desenha sobre o
  handle, não existe no Slider: fica de fora, e a resposta diz isso.
- **Valores formatados no Input Number** (moeda, porcentagem): use a
  prop `format` do componente (`{ style: "currency", currency: "BRL" }`,
  `{ style: "percent" }`, com o valor em fração, 0.03 para 3%), nunca o
  texto montado à mão.
- **Cards lado a lado com a mesma altura** (Transbordo): o Card não
  iguala sozinho; o exemplo usa `flex items-stretch` na linha e
  `[&>[data-slot=card-body]]:flex-1` no Card, para o Footer ficar no pé.
  É uma regra que o componente não aplica: comente e diga na resposta.

## Não fazer que o componente impede

Quando o componente não deixa errar (a ordem das barras segue os valores,
a Legend sempre acompanha as linhas, o Tooltip segue a ordem das séries),
o Não fazer é montado com as **peças reais**, nunca com formas desenhadas:

- **Esconda a parte certa e ponha outra ao lado.** A Legend interna sai
  por classe (`[&_[data-slot=chart-legend]]:hidden`) e uma `ChartLegend`
  real entra à parte, com o mesmo espaço do componente (16px no Chart
  Line). Veja `DonutByHand` em `chart-donut-guidelines.tsx` e
  `LineWithLegend` em `chart-line-content.tsx`.
- **Variante que tira a prop do erro** (o Input Search não tem `label`
  nem `error`): monte o erro com o componente base de que a variante é
  feita, com as mesmas peças dela (no Input Text, `type="search"`, o
  ícone `Search01Icon` e o `::-webkit-search-cancel-button` escondido,
  mais a `label` ou o `error`). Leia a variante em `components/ui/`
  para copiar o que ela passa ao base.
- **Use as props do componente para o erro.** Uma linha com várias cores
  são trechos de uma linha só, cada um uma série com `null` fora do
  trecho; o Tooltip fora de ordem são as séries passadas ao contrário,
  com as cores fixas (`color`); um segmento com a cor errada é o `color`
  do item.
- **O que nem as props fazem** (vários Nodes destacados ao mesmo tempo)
  é desenhado por cima, nas posições **medidas no próprio componente**
  (`measureNodes` liga cada Node e lê o indicador), com as mesmas classes
  da peça real (`size-4 border-2 border-border-inverse-strong`).
- Uma prop que colide com o nome que você quer (`legend` do Chart Donut
  é a posição) pede outro nome no helper (`legendItems`) e `Omit` da
  prop original no tipo.
- **O grupo do componente não deixa errar** (o RadioGroup marca um só; o
  CheckboxGroup atualiza o pai): monte o grupo à mão, com a label no
  estilo da label do grupo (`GroupByHand` em `checkbox-content.tsx`), e
  ponha cada peça no seu próprio grupo (um RadioGroup por Radio Button
  marcado) ou fora dele (o "Todos" indeterminado com tudo desmarcado).
- **Erro de layout forçado por classes** no componente real: a label
  truncada (`[&_[data-slot=checkbox-label]]:truncate` com `min-w-0`), a
  caixa centralizada (`items-center` no campo), a linha horizontal que
  não quebra (`[&>div]:flex-nowrap` no grupo).
- **Valores em reais não quebram linha**: `Intl` põe um espaço sem
  quebra depois de "R$". Para um Não fazer que mostra a quebra, troque
  por um espaço comum (`breakable` em `chart-bar-content.tsx`).
- **Regra que o componente aplica sozinho** (a truncagem em 2 linhas do
  Dropdown): o Cuidado ou Não fazer que mostra o texto sem a regra a
  desliga por classe no exemplo (`[&_[data-slot=dropdown-item-description]]:line-clamp-none`).
  Um item marcado é mais estreito (a marca ocupa espaço): para contar
  linhas iguais nos dois itens, deixe o grupo sem valor (`value={null}`).
- **Área de clique menor do que o componente** (o board do Input File
  marca só o ícone da Upload Area; no componente, a área inteira é o
  `<label>` do input): o Não fazer é o componente real com o `TapAreas`
  marcando só a parte (`[data-slot=input-file-area] [data-slot=icon-colors]`)
  e a mão sobre ela. O Fazer é a animação do clique no meio da área,
  longe do ícone.

**Erro de sequência que o componente calcula sozinho** (o Stepper marca
como Success tudo antes da etapa atual, então não há etapa 2 ativa sem a 1
concluída): emende dois componentes reais em estados diferentes, cada um só
com as partes que interessam (`[&>li:first-child]:hidden`). Veja
`SkippedStepper` em `stepper-content.tsx`.

**Ajuste que um componente faz e outro não** (a cor do Spinner no Button e
na Tag): no Fazer, o que não ajusta recebe a classe (`text-current`); no
Não fazer, o que ajusta volta ao errado por classe
(`[&_svg]:text-icon-primary`).

**Estado ou parte que o componente não tem** (o Tile "ativo", o Tile sem
ícone): por classe no componente real, pelos `data-slot`
(`[&_[data-slot=tile-surface]]:inset-ring-2`,
`[&_[data-slot=tile-icon]]:hidden`), com um comentário. Não crie uma prop
para mostrar um erro.

## Propriedades numeradas (Estados, Tamanhos, Estilo, Nível)

Estados que andam juntos ficam **agrupados sob o mesmo número**: no
Accordion, cada número mostra o item recolhido e, logo abaixo, o mesmo item
expandido ("1. Collapsed / Expanded"). Um estado que não muda o resto (como
Disabled) aparece só na forma principal (recolhido). Veja `StateGroup` em
`accordion-variants.tsx`.

**Itens pequenos, com o número à esquerda** (`button-variants.tsx`). Cada
item tem um `AnnotationNumber` à esquerda, alinhado à `TermList` do texto.
Padrões prontos lá: `NumberedRow` (linha) e `NumberedStack` (grupo
empilhado). Grade típica:
`inline-grid grid-cols-[14px_auto] gap-6`.

**Itens largos, com o número em cima** (Tamanhos e Tipos do Pagination,
Posição da label e Cor da Progress Bar):

```tsx
<div className="flex w-max flex-col gap-10">
  <div className="flex flex-col items-start gap-6">
    <AnnotationNumber number={1} />
    <Pages page={1} pageCount={7} />
  </div>
  …
</div>
```

- Se só um item não cabe (o Medium do Pagination), troque `w-max` por
  `w-full`, tire o `items-start` e ponha cada item num `FitWidth`: só ele
  encolhe, e os números ficam no tamanho real.
- **Muitos valores da mesma prop** (as nove cores Chart da Progress Bar)
  ficam sob um número só, em itens compactos com 16px entre eles
  (`gap-4`) e o nome do valor na label ("Chart 1"). Veja
  `progress-bar-variants.tsx`.

**Propriedades numa fileira** (Tamanhos e Cores do Avatar): os itens lado a
lado, com o número roxo **em cima** de cada um, e os itens alinhados pelo
topo para ficarem à mesma distância do número. Veja `NumberedRow` em
`avatar-variants.tsx` (`inline-grid grid-flow-col grid-rows-[auto_auto]
items-start justify-items-center gap-x-8 gap-y-4`).

**Variantes em faixas de fundo** (`ButtonStyleExample`, `BadgeStyleExample`):
o `Example` com `className="p-0"` e um bloco `flex w-full flex-col` com uma
faixa por fundo (`flex justify-center p-10` + a cor). Cada faixa tem a sua
grade, com **colunas de largura fixa** (`grid-cols-[14px_16px_16px]` no
Badge) para alinhar entre as faixas, e a numeração continua de uma faixa
para a outra. Fundos usados:
- clara: sem cor (o fundo do box, Background/Secondary);
- branca: `bg-background-primary`, para o que tem a cor do box (o ponto do
  Neutral do Badge);
- escura: `bg-background-inverse-primary`, para Inverse e On Color juntos.

O `label` do exemplo diz em que faixa está cada variante.

## Estados de interação fixos

```tsx
export function XStatesExample() {
  useForcedStates()
  return <X data-force-hover="" /> /* data-force-active, data-force-focus */
}
```

O hook copia as regras `:hover`/`:active`/`:focus-visible` do CSS real
para esses atributos (`data-force-focus` mostra o contorno de foco por
teclado, como no Estado Focus do Breadcrumb),
então o exemplo acompanha mudanças no DS. Disabled e Loading usam as props
reais do componente.

- **Telas de toque:** o Tailwind põe todo hover dentro de
  `@media (hover: hover)`, falso no celular. O hook troca essa condição na
  cópia, no site de desenvolvimento e no build (onde o `@media` fica por
  fora do seletor). Ao mexer nele, teste os dois, em mobile.
- **Foco num `<input>` de dentro** (o Handle do Slider): o
  `data-force-focus` vai no `<input>`, num `useLayoutEffect`
  (`ForcedFocus` em `slider-variants.tsx`).
- **O Focus do DS** é um traço de 3px a 2px do elemento, em
  Border/Accent/Strong (`outline-3 outline-offset-2
  outline-border-accent-strong outline-solid`). Prefira o do componente,
  por `data-force-focus`; numa parte desenhada à mão (o ícone do Tooltip),
  use essas classes. Se o componente tiver outro traço (os ícones de
  informação tinham 2px, sem espaço), não copie: diga na resposta como algo
  a corrigir nele. Com a tela em 125%, o navegador mede 2,4px e 1,6px: é o
  arredondamento, não um erro.
- **Hover que não é cor de fundo:** ao medir, compare todas as propriedades
  do elemento e do `::after` (o Breadcrumb muda `opacity`; o Link, a
  espessura do sublinhado).
- Quando o componente tem um atributo próprio para forçar um estado (o
  `data-pressed` do Card, da List Item e do Tile), use-o em vez de
  `data-force-active`.
- Componente clicável que só mostra Hover e Pressed com `data-clickable`
  (Card, List Item): o exemplo precisa da ação (`onClick={noop}`), senão o
  estado forçado não aparece.
- O Focus do Card fica na própria raiz: `data-force-focus` nela mostra o
  contorno, mesmo que o foco real esteja no `<button>` interno.
- **Campos de formulário** (o Input Area): as props vão para o
  `<textarea>`, não para a borda que tem o hover e o foco. Ponha o
  atributo no campo (`[data-slot=input-area-field]`) num
  `useLayoutEffect`, como o `ForcedState` de `input-area-content.tsx`
  (e o `ForceField` do Date Picker): `hover` para o Hover e
  `focus-within` para o Active, o contorno de foco.
- **Estado de uma parte de dentro** (a Upload Area do Input File): o
  mesmo `useLayoutEffect`, no elemento da parte, num `div.contents` em
  volta do componente (`ForcedArea` em `input-file-content.tsx`). Use o
  atributo do próprio componente quando ele existir (`data-dragging`
  para o Drag). Quando a parte mostra o foco de um filho
  (`has-focus-visible:` na área, pelo input escondido), o
  `data-force-focus` vai no filho (o `<input>`), e o `:has()` faz o
  resto.
- **Estado guardado pela biblioteca por trás do componente** (o Input
  OTP, do `input-otp`: o foco, o item ativo e o hover só existem no
  contexto, ligados pelo `<input>` escondido; num exemplo `inert` nunca
  ligam). Leia o contexto (`useContext(OTPInputContext)`) dentro dos
  filhos do componente e dê de novo, com o estado do exemplo, em volta das
  peças reais (`ForcedSlots` em `input-otp-content.tsx`: `isFocused`,
  `isHovering` e, em cada item, `isActive` e `char`). O componente lê o
  mesmo contexto e se desenha sozinho, sem atributos nem cópias. Um
  conteúdo que o componente não aceita (dois caracteres num item, para
  um Não fazer) vai pelo mesmo caminho (`chars`).
- **Active que é a lista aberta** (o Input Select: o contorno de foco e
  o Chevron Up vêm de `has-data-popup-open` no campo): ponha
  `data-popup-open` à mão no trigger (`[data-slot=input-select-trigger]`)
  num `useLayoutEffect`, sem abrir a lista, que é um overlay
  (`ForcedState state="active"` em `input-select-content.tsx`). Quando a
  lista aparece no exemplo (a comparação com o Radio Button), o mesmo
  `ForcedState` envolve o `SelectWithMenu`, com a cópia parada do
  Dropdown embaixo.
- Hover com alfa baixo (Background/Hover tem 6%) fica discreto no exemplo:
  é assim no Figma; meça a cor em vez de julgar pela imagem.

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
- **Qualquer transbordo conta.** Um elemento que sai do bloco raiz, mesmo
  com `transform` ou com `overflow: clip` + `overflow-clip-margin`, entra no
  `scrollWidth` e faz o box inteiro encolher. Monte o bloco para que tudo
  caiba dentro dele (posições absolutas dentro de um `relative` com largura
  e altura fixas), em vez de deixar partes vazarem.

**Redução por cenário (`FitWidth`, `layout/fit-width.tsx`).** Quando o box
tem cenários de larguras diferentes com títulos (a Responsividade do
Carousel: 600px, 440px e 320px), reduzir o box inteiro encolhe os títulos
junto. Em vez disso, cada cenário encolhe sozinho até caber, e o resto fica
no tamanho real:

```tsx
{/* w-full + max-w-max: centralizado quando cabe; quando não cabe, a
    coluna fica na largura do box, e cada Carousel encolhe nela. */}
<div className="flex w-full max-w-max flex-col gap-10">
  <Scenario title="Tela grande">
    <FitWidth>
      <ProjectCarousel itemClassName="basis-1/3" className="w-150" />
    </FitWidth>
  </Scenario>
  …
</div>
```

- A coluna não tem `items-start`: os cenários precisam esticar até a
  largura dela, senão o `FitWidth` (`w-full`) não tem largura para medir.
- O `FitWidth` tem `overflow-hidden`, para a largura natural do filho não
  entrar no `scrollWidth` do box (o `Example` reduziria tudo de novo).
- Efeito colateral a avisar na resposta: cenários reduzidos para a mesma
  largura perdem o tamanho relativo (a tela grande aparece menor que a
  média).

**Redução item a item numa lista numerada** (os Tipos do Date Picker, o
padrão para itens de larguras diferentes; numa página nova com itens
largos, o número vai em cima, veja "Propriedades numeradas"): a grade com o número e o item,
`w-full max-w-max`, e a coluna do item `minmax(0,1fr)` para encolher:

```tsx
<div className="grid w-full max-w-max grid-cols-[auto_minmax(0,1fr)] items-start gap-x-8 gap-y-10">
  {items.map((item, index) => (
    <Fragment key={index}>
      <AnnotationNumber number={index + 1} />
      <FitWidth className="-my-4 -ml-4 w-[calc(100%+1rem)] p-4">
        <StaticPanel>{item}</StaticPanel>
      </FitWidth>
    </Fragment>
  ))}
</div>
```

- **Versão desktop de um componente** (o Data Table a 900px): `w-225` no
  componente e `FitWidth` em volta. Com títulos ou números no mesmo box, a
  coluna é `flex w-full max-w-max flex-col gap-10`. Sem o `w-full`, a largura
  natural conta para o `Example`, e os títulos encolhem junto.
  - Confira a medida em que cada parte troca de versão: a borda conta (a Bulk
    Action Bar vira desktop com 898px, não 896px).
  - Meça a escala do cabeçalho e da tabela (`getBoundingClientRect().width /
    offsetWidth`): é a mesma em todas as partes e no Fazer e no Não fazer.
- **Folga para a sombra.** O `overflow-hidden` do `FitWidth` corta a
  sombra (a Shadow/Medium vai até 15px). Um padding no `FitWidth`
  (`p-4`) dá a folga e não entra na redução (o `FitWidth` desconta o
  padding). Em cima, embaixo e à esquerda, desfaça-o por fora (`-my-4
  -ml-4`); à direita a folga fica dentro da coluna
  (`w-[calc(100%+1rem)]`): uma margem negativa ali faz o item passar da
  grade, e o `Example` reduz o box inteiro de novo.
- Meça o alinhamento depois: o `left` de cada item, os 40px entre eles e
  até a borda do box, e a escala de cada `FitWidth` em 1440, 1280, 1024,
  768px e mobile. Diga na resposta em quais telas só o item mais largo
  encolhe.

**Escala fixa do board (`Scaled`, `layout/overlays.tsx`).** Quando o board
desenha o componente menor que o real (o Drawer de 460px com 360px), o
exemplo renderiza no tamanho real e reduz numa escala fixa, ocupando no
layout só o tamanho reduzido:

```tsx
export const DRAWER_SCALE = 360 / DRAWER.width // 360px no board

<Scaled width={DRAWER.width} height={DRAWER.height} scale={DRAWER_SCALE}>
  <HistoryDrawer />
</Scaled>
```

- Os marcadores da Anatomia, os títulos dos cenários e a mão ficam
  **fora** do `Scaled`, no tamanho real; as posições medidas dentro dele
  são multiplicadas pela escala.
- O `Example` ainda reduz o box inteiro quando ele não cabe. Se isso
  acontecer em 1440px, use uma escala menor só naquele exemplo e comente
  a diferença do board (a Anatomia do Drawer tem 328px, não 360px, para
  o box de 408px não encolher).
- Componentes comparados no mesmo box usam **a mesma escala**, para manter
  o tamanho relativo do DS (o Modal de 496px e o Drawer de 460px, os dois a
  360/460; no board, os dois apareciam com 360px).

## Estados em grade

Quando o estado combina com outro valor (Inactive / Active / Indeterminate
do Checkbox), use uma grade com os valores nas colunas, com títulos roxos
(`AnnotationLabel`), e os estados nas linhas, numeradas
(`AnnotationNumber`): `inline-grid grid-cols-[14px_repeat(3,auto)]` com
`items-start` (a mensagem de erro deixa a linha mais alta). O Focus é o do
componente, com `data-force-focus` e `useForcedStates`. Se a grade não
couber sem redução, encurte o conteúdo (a mensagem de erro virou
"Obrigatório.") e o espaço entre colunas (`gap-x-5`) antes de aceitar a
redução. Veja `checkbox-variants.tsx`.

Vale também para uma prop de nível (as colunas Primary e Secondary das Tabs,
em `tabs-variants.tsx`): `grid-cols-[14px_auto_auto] items-center gap-6`, com
um `<span />` vazio na primeira célula. O `label` cita as colunas.

## Componentes em linha (sem quebra)

Componentes que são uma linha (Breadcrumb) não podem quebrar quando o box
estreita: a linha quebrada é justamente o erro de alguns Não fazer.

- A lista sem quebra (`flex-nowrap`, por `className`) e o bloco raiz
  com `w-max` (ou uma largura fixa, como `w-90`): o conteúdo tem a
  largura dele, e o `Example` reduz tudo na proporção quando falta espaço.
- `w-fit` não serve: ele encolhe até o espaço disponível e a linha quebra.
- Para truncar um item (Transbordo): largura máxima no item
  (`max-w-50`), o texto num `span` com `truncate` e `min-w-0` em quem
  estiver entre os dois (o `li`, o `StaticTooltip`). Para mostrar a
  quebra de propósito (Não fazer), `h-auto` no item e `min-w-0` no `li`.
- Confira no celular (`resize_window` mobile) que o `top` dos itens é o
  mesmo e que o box tem `transform: scale(…)`.
- Veja `Trail` em `breadcrumb-trail.tsx`, que recebe as classes da lista,
  dos links e da página.

## Telas pequenas sem aparelho

Regras de responsividade (trocar o componente em tela pequena) mostram uma
tela de 360px com o fundo da página (`bg-background-primary`), padding de
24px e 12px entre o componente e o título da página (Heading/Medium), sem
moldura de celular. Veja `SmallScreen` e `PageTitle` em
`breadcrumb-trail.tsx`. Um Não fazer de "não caber" mostra o componente
inteiro com o que ele faz de errado (truncagens excessivas), em vez de
cortado na borda.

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
A exceção são variantes com a mesma estrutura (o Default e o Custom do
Card): um bloco e um box só, com os dois diagramas (ver abaixo).
Uma parte que o componente não exporta (o Content Right do List Item) é
mostrada com o próprio componente só com ela, na largura do conteúdo
(`<ListItem className="w-max" arrow />`), uma parte por linha, com 40px
entre elas. Veja `list-item-anatomy.tsx`.
Slots livres do componente aparecem como a área tracejada roxa "Slot" do
Figma (`SlotPlaceholder`, exportado de `bottom-sheet-static.tsx`). Para ponteiros com
linhas de tamanhos diferentes, áreas contornadas e números alinhados numa
linha ou coluna, use `AnatomyCallouts` e confira cada número com o Figma.

`AnatomyDiagram` e `AnatomyCallouts` (marcadores com linhas de tamanhos
diferentes, áreas e colunas de números, ver `accordion-anatomy.tsx`) medem
as partes na tela e desfazem a redução do box (ver acima). Um marcador novo
que meça com `getBoundingClientRect` precisa dividir por
`screenScale(root)` (`docs/src/layout/fit.ts`).

- Um número pode se repetir (o 1, Container, aponta para os dois tipos do
  Badge): os marcadores são identificados pela posição na lista.
- Uma parte desenhada por pseudo-elemento (o ponto do Badge é um
  `::before`) não pode ser medida: ponha um `span` invisível do mesmo
  tamanho sobre ela, com `data-part`, e aponte o marcador para ele. Veja
  `badge-anatomy.tsx`.
- Para que os números fiquem numa coluna, ajuste o `length` de cada
  marcador "start" pela distância no Figma (27px e 23px no Badge).
- Duas partes que ocupam o mesmo lugar (o Container e a Foto do Avatar)
  levam dois marcadores no mesmo elemento, um "down" e um "up".
- **Componente com `z-50`** (a superfície de um overlay): os marcadores
  ficam atrás dele. Ponha `isolate` no `div` que envolve o componente,
  para o `z-index` dele não sair desse grupo. Veja `bottom-sheet-anatomy.tsx`.
  Vale também para as cópias paradas (o `StaticDropdown` tem o `z-50` da
  superfície): ponha `isolate` no próprio componente do exemplo
  (`SelectWithMenu className="isolate"` em `dropdown-anatomy.tsx`).
- **Barra de rolagem do navegador** (a Scroll Bar do Body) não pode ser
  medida: um `span` invisível com `data-part="scrollbar"`, **da altura
  inteira da área que rola** (`absolute inset-y-0`, com setas e trilho, não
  só a parte escura), e com a borda direita a 8px da área (`right-2 w-0`):
  com o meio ponto do marcador "end", o ponto cai no centro da barra de
  10px. Confira num screenshot sem redução (o painel do navegador no
  tamanho próprio dá mais resolução que a emulação de 1440px).
- **Todos os números numa coluna à esquerda** (o ".Pointer Right" do
  Empty State, um componente centralizado com as partes em larguras
  diferentes): todos os marcadores "start" com `startColumn`, sem
  `length`. A parte mais à esquerda (as Actions, em toda a largura) fica
  com os 24px padrão, e as linhas das outras se esticam até ela. O
  padding é só o da coluna (`pl-10`). Veja `empty-state-anatomy.tsx`.
- Áreas contornadas à esquerda com números numa coluna comum usam o tipo
  `"area-start"` de `AnatomyCallouts`.
- Número **abaixo** do componente, com a linha subindo até a parte (o
  ".Pointer Top" do Figma): tipo `"bottom"`, o espelho de `"top"`. Os
  números de `"bottom"` ficam numa linha comum. Para o bloco ter a altura
  dos números e das linhas, dê padding em cima e embaixo ao
  `AnatomyCallouts` (`pt-14 pb-15` no Breadcrumb, com `length` de 28px e
  32px). Veja `breadcrumb-anatomy.tsx`.
- Componente em linha na anatomia: `w-max` no `AnatomyCallouts` e a
  lista sem quebra, para reduzir na proporção (ver "Componentes em linha").
- **Dois diagramas no mesmo box** (variantes com a mesma estrutura, como o
  Default e o Custom do Card): um `Example` só, com
  `flex flex-col items-start gap-10` e um `AnatomyCallouts` por variante.
  Os componentes se alinham à esquerda: dê o mesmo padding esquerdo aos
  dois diagramas e encurte o `length` do marcador "start" que não couber
  (o 1 do Custom tem 14px). O `label` descreve os dois diagramas. Veja
  `card-anatomy.tsx`.
- **Sem padding sobrando**: o padding do `AnatomyCallouts` é só o espaço
  dos números e linhas (`pl-9 pr-12 pt-14` no Card de 320px). Se o box
  aparecer reduzido em 1440px (`transform` diferente de `none`), corte o
  padding antes de mexer no componente.
- Duas partes na mesma altura (o ícone de tendência e o Details do Card):
  uma aponta pela esquerda ("start") e a outra pela direita ("end", com
  `byText` no texto, para a linha começar onde o texto acaba).
- **Parte que aparece depois de montar** (o Node e o Tooltip do Chart
  Line, ligados por um evento de ponteiro): o `AnatomyCallouts` mede de
  novo quando um elemento entra (`MutationObserver`); basta ligar o
  estado num `useEffect`.
- **Ponto que não é um elemento** (o fim de uma linha num SVG): leia a
  posição no próprio desenho (`path.getPointAtLength(path.getTotalLength())`)
  e ponha ali um `span` sem tamanho com `data-anatomy`, renderizado só
  depois de medido, para o marcador apontar. Veja `chart-line-anatomy.tsx`.
- **Os números não ficam sobre o componente.** Quando a parte apontada por
  um "top" está no meio dele (o Node e o Tooltip do Chart Line), passe
  `above` com o componente inteiro (`by("[data-slot=chart-line]")`): a
  linha dos números sobe para cima dele e a linha desce até a parte.
- **Aponte a parte que se lê melhor.** O Node do Chart Line é apontado
  pela linha tracejada da coluna ativa (o topo dela), não pelo ponto no
  meio das linhas (pedido da pessoa).
- **Área de uma faixa inteira** (o X Axis do Chart Line de ponta a ponta
  do componente): um `span` invisível com a largura do componente
  (`absolute inset-x-0`) e a altura e a posição da parte, medidas nela, e
  o marcador "area-start" apontando para ele.
- Num gráfico, o primeiro item costuma ser desenhado **por último** (fica
  por cima): confira a ordem no DOM antes de escolher o seletor
  (`[...querySelectorAll()].at(-1)`).
- **Campo de uma linha** (o Input Number: o Icon e o Value na mesma
  altura, e a label acima do começo do campo): o Icon por cima cairia
  no mesmo ponto da Label, e Icon e Value pela esquerda se cruzariam.
  - Label, Obrigatório, Icon Help e os botões do fim do campo por cima
    ("top"); o Icon e o Text Help pela esquerda, numa coluna
    (`startColumn`), como no Input Area; o Value por baixo ("bottom").
  - O `<input>` ocupa o campo inteiro, e o marcador apontaria o meio
    dele. Na Anatomia, ajuste o input ao valor por classe
    (`[&_[data-slot=input-number-input]]:w-auto` e
    `…:field-sizing-content`) e comente a exceção.
  - Confira que a linha do Value não cruza o Text Help, logo abaixo:
    meça a distância entre o meio do input e o fim do texto de ajuda. Se
    cruzar, use um valor mais largo ("1.250" em vez de "3"); comente.
- **Marcador no canto de cima de uma área** (a Upload Area do Input
  File, com o Icon no meio da altura): apontar a área inteira poria a
  linha na altura do Icon, e os números se encostariam. Mire um elemento
  sem tamanho no começo do conteúdo dela (o `<input>` escondido,
  `[data-slot=input-file-input]`) e comente por quê.
- **Anatomia da versão desktop** (o Data Table): o componente a 900px num
  `FitWidth` dentro de um bloco de largura fixa (`w-78`), e os
  `AnatomyCallouts` por fora, com os números no tamanho real. Use dados que
  façam todas as partes aparecerem (duas páginas, para a Pagination ter
  setas). Confira a distância entre números de partes próximas.
- **Componente largo demais para o box com os números** (a Anatomia do
  Input File, de 360px no board, com a coluna de números e Title e
  Description apontados pela direita): use 320px (`w-80`) e paddings um
  pouco menores, em vez de o box inteiro encolher; comente a diferença do
  board.
- **Marcador no fim do texto de um item** (a Label e a Description do
  Dropdown): `byText` precisa de um nó de texto; pegue o
  `firstChild` do slot e converta (`as Text | null`).
- **Partes apontadas por baixo com o Text Help logo abaixo** (o Prefix e
  o Value do Input Select, depois do Icon): aponte o texto (`byText`),
  não o slot, e meça a distância entre o fim do Text Help e a linha do
  primeiro marcador de baixo (o meio do Prefix). No Input Select, com
  "Text Help" curto, a linha passa a 7px do texto, sem cruzar.
- **Componente de itens repetidos** (o Input OTP, de 4 a 6 itens): na
  Anatomia, use o mínimo que a regra permite (quatro, em dois grupos com
  o Separator), para o diagrama caber no box sem ser reduzido; comente.
  Os outros exemplos usam a quantidade do board (seis).
- **Marcador do board na parte errada** (o Focus Indicator do Input OTP
  caía num item sem foco): aponte a parte certa (`[data-active=true]`) e
  comente a diferença do board.
- **Um número não afasta partes do componente.** Se o lugar do board pede um
  espaço que o componente não tem (o 5 embaixo do Indicador ativo das Tabs
  separava as abas do Slot em 64px), aponte por outro lado (a esquerda) e
  mantenha o espaço real (16px). Pedido da pessoa. Veja `tabs-anatomy.tsx`.
- **Parte que é um pseudo-elemento na borda** (o Indicador ativo): um
  `span` invisível com `data-indicator`, filho da aba, no lugar da linha
  (`absolute inset-x-0 bottom-0 h-1`), como alvo do marcador.
- **Tipos com estruturas diferentes** (o Stepper): um box e um
  `AnatomyCallouts` por tipo, com numeração contínua. Números de dois
  dígitos pedem mais espaço à direita: encurte as linhas (`length: 18`)
  para o diagrama caber sem redução. Veja `stepper-anatomy.tsx`.
- **Partes de um item em lista vertical** (Label, Description e Área de
  conteúdo do Stepper): aponte pela direita, para as linhas não passarem
  por cima do Indicator.
- **Componente que ocupa a largura com pouco conteúdo** (a Timeline): na
  Anatomia, `w-max min-w-0`, para o diagrama ficar centralizado e os
  números perto das partes.

## Cenários com título

Quando um exemplo precisa mostrar mais de um cenário (ex.: "Horizontal" e
"Empilhado", "Com rodapé" e "Sem rodapé"), use uma coluna
`flex flex-col gap-10`; cada cenário é `flex flex-col gap-6` com o título
em `AnnotationLabel` em cima, alinhado à esquerda com o cenário. Isso dá
24px do título ao cenário e 40px do fim de um cenário ao título do próximo.
Use o `Scenario` de `layout/doc.tsx` (título e 24px até o cenário); várias
páginas antigas ainda têm uma cópia local, que pode ser trocada por ele.
Veja `DestructiveScenarios` e `FooterScenarios` no Button e
`FooterDoExample` / `FooterDontExample` em `bottom-sheet-guidelines.tsx`.
Vale também para alternativas dentro de um mesmo Fazer ou Não fazer: cada
uma com o seu título, **sem "ou"** entre elas. Os cenários do Fazer e do
Não fazer do mesmo tópico têm a mesma largura. O `label` do exemplo cita os
títulos. Os títulos dizem o caso, não valores que variam ("Tela grande",
não "Tela grande: 3 itens por vez"), e um cenário sozinho no box não leva
título.

## Anotações de layout

Roxo `#9747FF` (não é token).

**Área de interação** (frames "Click Area" do Figma): a área clicável pintada
em roxo a 30% (`bg-[#9747ff]/30`, sem tracejado e sem legenda) e o `Cursor`
(a mão, `layout/cursor.tsx`) sobre ela, com a ponta do dedo no alvo. Veja
`InteractionAreaDoExample` em `accordion-guidelines.tsx`.

Com várias áreas ou partes que não dá para pintar por classe (um Button já
usa o `::after` para o hover), use `TapAreas` (`layout/tap-areas.tsx`):

```tsx
const areas: TapArea[] = [
  { selector: "[data-slot=card]", cursor: { x: 0.85, y: 0.8 } },
  { selector: "[data-slot=card-more-actions]" }, // área sem a mão
]

<TapAreas areas={areas} className="w-full">
  <Card … />
</TapAreas>
```

- `areas` declarado fora do componente (precisa ser estável).
- Cada área copia o `border-radius` da parte; as medidas desfazem a redução
  do `Example`.
- `cursor` é a fração da largura e da altura da parte onde a ponta do dedo
  toca. Ponha a mão num canto vazio, nunca em cima do texto.
- Uma área sem `cursor` marca uma parte clicável sem a mão (o Recusar ao
  lado do Aprovar).
- `grab: true` põe a mão de arrastar (`GrabCursor`, aberta) no ponto do
  `cursor`, para uma área que se arrasta (o item com Drag Handle).
- **Item clicável com controles:** uma área para o item inteiro, com a mão,
  e uma para cada controle, sem a mão (o Checkbox, o Mais ações). A
  sobreposição escurece os controles e mostra que são alvos à parte. No Não
  fazer que mistura as ações, só a área do item.
- **Um cenário por resultado**, com o resultado no título ("Navega para o
  item", "Seleciona o item"), e o componente já no estado final (o Checkbox
  marcado). Veja `InteractionAreaDoExample` em
  `list-item-guidelines.tsx`.
- Veja `card-guidelines.tsx` (Ações e área de interação) e
  `CardInteractionModeExample` em `card-variants.tsx`.

Em `schematic.tsx`:
- `MarginFrame`: uma área com as margens de 24px marcadas em roxo translúcido.
  Com `className`, muda a altura e empilha vários casos (as seis posições
  do Tooltip, com as das bordas lado a lado e a cota de 16px em cada um).
- `AnnotationArrow`: seta horizontal indicando direção (ordem dos itens).
Veja `ActionListRow` em "Lista de ações".

## Largura (cotas e moldura do contêiner)

**Mínima e máxima em pixels** (a Timeline; veja `WidthDoExample` e
`WidthDontExample` em `timeline-guidelines.tsx`): é o padrão. A cota e,
24px abaixo, o componente, direto no fundo do box, sem moldura:

```tsx
<div className="flex w-100 flex-col gap-10">
  <div className="mx-auto flex w-70 flex-col gap-6">
    <WidthMeasurement label="Mín: 280px" />
    <EventsTimeline events={longEvent} />
  </div>
  <div className="flex flex-col gap-6">
    <WidthMeasurement label="Máx: 560px" />
    <FitWidth>
      <EventsTimeline events={longEvent} className="w-140" />
    </FitWidth>
  </div>
</div>
```

- O que passa dos 400px vai no `FitWidth`, com a cota **fora** dele, na
  largura toda: a legenda fica no tamanho real e a linha continua certa em
  qualquer tela.
- O mesmo conteúdo nas duas larguras, com um texto que mostre a diferença
  (o título quebra em 280px e cabe em uma linha em 560px).
- **Não fazer:** "< 280px" com `w-55 min-w-0` e "> 560px" com `w-160
  max-w-none`. Passe pouco do máximo: quanto mais largo, mais o texto
  encolhe (com 720px, ficou difícil de ler).

As receitas abaixo, com a moldura, são para regras sobre o contêiner.

Regras de largura usam anotações gráficas, **não esqueleto de página**. Veja `WidthDoExample` e
`WidthDontExample` em `alert-guidelines.tsx` (Figma: nós 74:3482 e 74:3497
do arquivo de documentação).

- **Cota** (`WidthMeasurement`, o ".Measurements Width Top" do Figma): a
  legenda em Body/Medium roxo e, 8px abaixo, uma linha de 8px de altura com
  marcas nas pontas; 40px no total. A legenda é o texto do Figma
  ("Máximo: 100% do contêiner pai", "Mínimo: 280px"). A cota fica 16px
  acima do que mede. Com `labelBelow`, é o ".Measurements Width Bottom":
  a linha em cima e a legenda embaixo, para medir um item logo abaixo dele
  (os 200px do item truncado do Breadcrumb, 4px abaixo do item).
- **Máximo:** o componente real dentro da moldura do contêiner pai
  (`docs/src/assets/frame-width.svg`, o ".Frame Width": borda tracejada e as
  áreas de margem roxas a 20%). Como 100% de um contêiner é mais largo que o
  box, o componente é renderizado numa largura grande e **reduzido na
  proporção** (`transform: scale(…)`, `origin-top-left`), na mesma escala do
  Figma. Ache a escala dividindo uma medida do Figma pela real (ex.: padding
  de 16px que aparece com 6,675px). A largura real é a da tela dividida pela
  escala. Escreva a escala numa constante com um comentário.
- **Mínimo:** o componente em tamanho real, com a largura mínima (280px),
  na direção que ele usa em espaço estreito (Stacked no Alert).
- **Não fazer:** o mesmo cenário. "Largura excessiva": o componente avança
  sobre a área de margem da moldura. "Muito estreito": o componente com
  menos que o mínimo (280px), com o texto quebrando mais.
- A largura da cota segue o Figma: pode medir o espaço do contêiner ou o
  componente. Confira nos dados do nó a cada vez.
- Os blocos ficam numa coluna centralizada de 320px, com 40px entre eles.

**Máximo de um item com truncagem** (a aba das Tabs, a label do Stepper;
veja `tabs-guidelines.tsx`): o item real cortado, com a mão parada sobre a
label, o `StaticTooltip` com o texto inteiro e a cota ("Máx: 200px") embaixo,
na largura do item. No Não fazer, um cenário para cada regra: "Quebra de
linha", "Largura acima da máxima" (a cota "> 200px" na largura medida do
item) e "Sem alternativa" (a mão sobre a label, sem Tooltip).

**Máximo dentro de um contêiner mais largo** (o Empty State, que fica
centralizado e não ocupa o contêiner; veja `WidthDoExample` e
`WidthDontExample` em `empty-state-guidelines.tsx`): o componente em
tamanho real dentro do `ContainerFrame` (`layout/schematic.tsx`), um
retângulo de 400px com o fundo da página, bordas laterais tracejadas em
roxo e, com `margins`, as sobras dos lados em roxo a 20%. A cota
("Máximo: 360px") fica 16px acima, na largura do componente.
- **O box com `kind` tem 404px úteis em 1440px** (488px menos 40px de
  padding de cada lado e a faixa de 4px). Um bloco de 408px ou mais já
  reduz o box inteiro: confira o `transform` depois de recarregar.
- O componente leva `relative`, para ficar por cima das sobras (`absolute`).
- Não fazer montados por classes no componente real: a largura total é
  `max-w-none` (o componente limita a 360px), com a cota "> 360px" na
  largura do contêiner; o alinhamento à esquerda é `items-start
  text-left` na raiz e nas partes que centralizam (o header e as ações,
  `justify-start`). Comente que o componente não deixa errar.
- **Botões lado a lado sem espaço** (o Não fazer abaixo do mínimo): os
  Buttons encolhem e truncam, em vez de passarem da largura e reduzirem o
  box: `[&_[data-slot=button]]:min-w-0 [&_[data-slot=button]]:shrink
  [&_[data-slot=button]]:px-3` no componente e o texto num `span` com
  `truncate` ("Criar…", "Im…").
- O mínimo que o componente não aplica vai por classe (`w-45`), na
  direção que ele usa em espaço estreito (Stacked).

**Máximo de 100% do contêiner** (o Input Area; veja `WidthDoExample` e
`WidthDontExample` em `input-area-guidelines.tsx`): o `ContainerFrame`
com 360px e 20px de margem (`w-90 px-5`), o componente em `w-full` no
Fazer, e a cota "Máx: 100%" na largura de dentro (`w-80`).
- **As margens ficam por cima do componente** (`marginsAbove`): as
  faixas roxas e as bordas tracejadas são desenhadas de novo depois do
  componente, com `z-10`, e o campo que passa da borda aparece atrás
  delas, como no board.
- **Não fazer maior que 100%:** o componente mais largo que o espaço
  (`w-89 shrink-0`, 16px além da borda, para o box não reduzir), e a
  cota "> 100%" acompanha a largura errada: começa na margem esquerda
  (`pl-5` num bloco da largura do contêiner) e tem a largura do
  componente.
- **Não fazer menor que o mínimo** que o componente aplica
  (`min-w-35`): `min-w-0` e a largura errada por classe (`w-28`).

**Texto que passa da largura do componente** (o cenário "Label maior que
o campo" do Transbordo do Input Select: a label numa linha só,
`[&_[data-slot=label]_label]:whitespace-nowrap`): o texto que sobra entra
na largura que o `Example` mede, e o box inteiro encolhe. Escolha um
texto que passe pouco do campo (cerca de 50px, dentro do padding do box)
e use o mesmo nos cenários vizinhos (a label em duas linhas); comente.

**Cotas de largura e altura juntas** (a área de seleção do Checkbox): uma
grade de duas colunas, `inline-grid grid-cols-[auto_auto] gap-2`, com a
`WidthMeasurement` em cima do componente e a `HeightMeasurement`
(`schematic.tsx`) à esquerda; as duas pegam o tamanho da célula. A área
em roxo e a mão vêm do `TapAreas`. Veja `AreaDoExample` em
`checkbox-guidelines.tsx`.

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
card), crie-a em `schematic.tsx` no mesmo padrão e escala, e confira depois
que as páginas que já usam `MiniPage` (Button) continuam iguais.

**Página inicial com outro conteúdo** (os Tiles no topo e no meio; veja
`TilePage` em `tile-guidelines.tsx`): só o `MiniChrome` (a barra do
navegador e a do topo) e o conteúdo próprio embaixo, sem barra lateral. No
Fazer, cada grupo ganha um contorno roxo e uma legenda com linha ("Tiles no
topo da página"); no Não fazer, só o erro, sem anotação.

Slots do `MiniPage` para pôr um componente em miniatura na página (veja
`alert-guidelines.tsx`):
- `section` (booleano): desenha um cabeçalho de seção (título, duas linhas
  de texto e um divisor) acima do formulário, para mostrar "perto do
  contexto".
- `beforeForm`: logo acima do formulário, dentro da seção (o lugar certo de
  um Alert sobre o formulário).
- `top`: no topo da página, **com as mesmas margens do conteúdo** (a coluna
  de 248px), não de ponta a ponta.
- `floating`: no canto inferior direito, sobre a página (Toast).

`MiniAlert` (`color`: info, success, warning, danger) e `MiniToast` são as
formas do Alert e do Toast nessa escala, com as cores soft do componente.

**Esquema de tela (`MiniScreen`)**, para regras de posição em relação à
tela. Veja `PositionDoExample` e `PositionDontExample` em
`modal-guidelines.tsx`:

```tsx
<Scenario title="Web">
  <MiniScreen device="web">{/* o componente e as linhas, absolute */}</MiniScreen>
</Scenario>
<Scenario title="Mobile">
  <MiniScreen device="mobile">…</MiniScreen>
</Scenario>
```

- `web`: 360 × 228px, com a barra do navegador. `mobile`: 180 × 320px, uma
  tela de 360 × 640px na metade do tamanho, sem moldura de aparelho.
- Os filhos ficam por cima da área da página (sem a barra do navegador),
  sobre o overlay mais claro.
- **Medidas do mobile na metade:** o Modal de 328px tem 164px (`w-41`), e
  os 16px de margem têm 8px. A legenda diz o valor real ("16px"). No web,
  o Modal é ilustrativo (198px) e não leva legenda de medida.
- **Linhas:** 1px em `#9747FF`, do componente até cada borda. No eixo em
  que a distância varia, a linha vai sem legenda. A legenda fica **centrada
  na borda da tela**, metade para fora, para não encostar nos botões.
- **Fazer e Não fazer com o mesmo Modal**, no tamanho igual, mudando só a
  posição (centro contra canto ou base).
- O `MiniModal` aceita `className` (largura e sombra). Preso a um canto,
  passe `max-w-none`: a largura máxima padrão dele, dentro de um `absolute`
  que se ajusta ao conteúdo, o estreita e o afasta da borda.
- Na verificação, meça as quatro distâncias do Modal até o
  `[data-part=screen]`: iguais duas a duas no Fazer.
- **Componente que não bloqueia a tela** (o Toast; veja `PositionDoExample`
  em `toast-guidelines.tsx`): `overlay={false}`. O `beforeForm` põe um
  componente no fluxo da página, entre o título e os campos (o Não fazer
  "Toast em meio ao conteúdo").
- **Distâncias proporcionais ao esquema**, com o valor real só na legenda
  (pedido da pessoa no Toast): no web, 12px para as margens de 24px e 32px;
  no mobile, metade (8px para 16px). A medida real no esquema deixa o
  componente longe demais da borda.
- **Legenda de margem:** branca sobre `#9747FF`, fora do componente, na
  ponta da linha (`MarginBadge`).

## Overlays estáticos

Tooltip, Dropdown, Modal, Popover do DS são posicionados fora da moldura
(portal) e mudam de lado perto das bordas. Nos exemplos, use cópias
estáticas que reproduzem as medidas e tokens do componente real (leia o
`components/ui/<nome>.tsx` para pegar classes e espaçamentos):
- `StaticTooltip` (`schematic.tsx`): preso acima e centralizado no filho.
  `className` vai para quem recebe o Tooltip: `min-w-0` deixa o filho
  encolher e truncar dentro de um item com largura máxima. Reserve em cima
  a altura do Tooltip mais os 16px até o filho (`pt-[66px]` para duas
  linhas), medida no navegador.
  `side` (`top`, `bottom`) e `align` (`start`, `center`, `end`) mudam o
  lugar da caixa. Sem trigger (largura e texto do próprio Tooltip), use a
  `TooltipBox`.
- **Overlay que cobre conteúdo num Não fazer:** o que fica embaixo é mais
  largo que ele e aparece em parte (o endereço de entrega sob o Tooltip).
  Coberto por inteiro, não dá para ver o que foi coberto.
- **Tooltip sobre uma parte de dentro do componente** (o Icon Help na
  label do Input Area, que não recebe filhos): use o `PartTip`
  (`layout/schematic.tsx`), com o `selector` da parte, o texto em `tip` e o
  espaço de cima em `className`. Ele mede a parte na tela e centra o
  Tooltip sobre ela; não refaça a medida no exemplo. Confira a distância
  de 16px da caixa até a parte, sem a seta. Num campo da família Input, use
  o `LabelTip`, que é o `PartTip` sobre o Icon Help da label;
  um Tooltip de três linhas pede mais espaço em cima (`className="pt-21"`
  contra os `pt-16` de duas), senão a caixa encosta no título do
  cenário: confira 24px do título à caixa. Veja `FieldWithTip` em
  `input-area-content.tsx`.
  O mesmo vale para o texto truncado que mostra o `title` (o nome no File
  Item, a label da Progress Bar): o Tooltip, com o texto inteiro, fica
  centrado sobre ele, a 16px (`NameWithTip` em
  `input-file-guidelines.tsx`, `OverflowDoExample` em
  `progress-bar-guidelines.tsx`).
- `StaticModal` (`button-guidelines.tsx`): título, X, texto e ações; `stacked`
  empilha as ações em largura total.
- `DemoMenu` (`button-guidelines.tsx`): a lista do Dropdown, a 12px do botão.
- `StaticDropdown` (`checkbox-guidelines.tsx`): o Dropdown de seleção
  múltipla aberto, com o Checkbox real em cada item, numa seção só, e o
  rodapé Limpar (Ghost, à esquerda) / Voltar / Aplicar. 320px de largura,
  para o rodapé caber inteiro.
- `StaticDropdown` (`docs/src/layout/static-dropdown.tsx`): a cópia
  parada do Dropdown, compartilhada. Feita com as peças do próprio
  componente: a superfície `dropdownPopupClassName`, a seção
  `dropdownBodyClassName` e os itens reais (`DropdownItem`,
  `DropdownRadioItem`, `DropdownCheckboxItem`, `DropdownGroup`,
  `DropdownSeparator`) dentro de um `<Dropdown mobile open={false}>` (o
  contexto dos itens, sem abrir nada). Props: `header` e `footer` (com as
  classes do `DropdownContent`), `label` (o nome do menu), `className`,
  `bodyClassName` e `bodyRef`. Fora do portal não há `--anchor-width`:
  a largura padrão é 268px (`w-67`); passe outra em `className`. Abre 12px
  abaixo do trigger (`gap-3`, o `sideOffset` do componente), alinhado à
  esquerda. Use esta, não uma cópia nova.
- `MenuDropdown` (`chip-menu-demo.tsx`): o `StaticDropdown` do Chip com
  Menu, 320px, com o rodapé Limpar / Voltar / Aplicar e `forced` para o
  hover e o Pressed de cada parte numa animação.
- `SelectWithMenu` e `MoreWithMenu` (`dropdown-content.tsx`): o trigger
  real parado (o Input Select fechado, com `clearable={false}`, ou o
  Button de reticências) com o `StaticDropdown` embaixo, a 12px. O valor
  do Input Select é o texto que o campo mostra. Para uma lista longa que
  rola (o Não fazer do Input Number, com valores em sequência), passe a
  altura máxima às seções: `bodyClassName="max-h-60 overflow-y-auto"`.
- `StaticPanel` / `DayPanel` (`date-picker-content.tsx`): o painel do
  Date Picker com a superfície do `PopoverContent`, o Calendar real e o
  footer com os Buttons reais. Fica 12px abaixo do campo ou do trigger
  (`gap-3`), alinhado à esquerda, como o real (o `sideOffset` do Date
  Picker). Um Calendar parado que muda de seleção precisa de
  `onSelect` (mesmo vazio): sem ele, o DayPicker só lê o `selected`
  inicial.

- `StaticDrawer` (`drawer-content.tsx`) e `StaticModal`
  (`layout/overlays.tsx`): a superfície do `DrawerContent` (lado direito) e do `ModalContent`, com as classes
  copiadas do componente (ele não as exporta), dentro de um
  `<Drawer open={false}>` ou `<Modal open={false}>`. O contexto do Base UI
  Dialog existe e nada abre: o `DrawerHeader` com o fechar, o
  `DrawerBody` que rola e o `DrawerFooter` renderizam como os reais. O
  `StaticDrawer` aceita `ref` (a superfície) e o `HistoryDrawer`,
  `bodyRef` e `surfaceRef`, para as animações de rolagem. O `StaticModal`
  também aceita `ref`.
- `StaticToast` (`layout/static-toast.tsx`): o Toast parado, com as classes
  copiadas do componente, para a página do Toast, a comparação "Modal ou
  Toast?" e o resultado de uma ação (`tile-action-demo.tsx`,
  `toggle-switch-demos.tsx`). Tem 380px: numa animação, a tela precisa de
  400px (`w-100`). O texto diz o que mudou, não uma mensagem qualquer.

Dentro dessas cópias, os botões e ícones continuam sendo os reais.

**Overlay com peças que pedem contexto** (Bottom Sheet: o Header, o Close
e os itens do Dropdown só funcionam dentro do `Dropdown`): envolva a cópia
num `<Dropdown mobile open={false}>`. O contexto existe, nada abre, e as
peças reais (`BottomSheetHeader`, `DropdownItem`, `DropdownRadioItem`,
`DropdownCheckboxItem`) renderizam paradas. A superfície usa a classe
exportada do componente (`bottomSheetPopupClassName`). Veja `StaticSheet`
e os Bodies prontos (`ActionsBody`, `SingleBody`, `MultipleBody`,
`DatePickerBody`, `GenericBody`) em `bottom-sheet-static.tsx`.

## Telas de celular (componentes mobile)

Para componentes que cobrem a tela (Bottom Sheet), o cenário é uma "tela de
celular" sem moldura de aparelho: `PhoneScreen` em
`bottom-sheet-static.tsx`, um retângulo `relative w-90 overflow-hidden`
(360px) com o fundo da página (`page`) ou o overlay do componente, e altura
fixa (`h-[400px]`). O componente fica preso à base
(`absolute inset-x-0 bottom-0`). Tudo na página do componente usa os mesmos
360px: o componente avulso, as telas e o Fazer e o Não fazer de cada
tópico. O que não couber no box (Anatomia, Altura com a cota ao lado) é
reduzido na proporção pelo `Example`.

**Telas de desktop** (Drawer, Modal; `DesktopScreen` em
`drawer-content.tsx`, `Overlay` em `layout/overlays.tsx`): um retângulo de 728 × 768px com o fundo da página,
o overlay (`bg-background-overlay`) e o componente no lugar real (o
Drawer à direita, `absolute inset-y-0 right-0`; o Modal centralizado),
reduzido na escala das telas do board (`SCREEN_SCALE = 240 / 460`, o
Drawer com 240px). Um overlay sobre outro (o Modal sobre o Drawer) leva
um segundo `Overlay` entre os dois.

## Animações

Quando o comportamento é o assunto da regra (abrir um menu, expandir itens,
rolar). Duas formas:

**Com o componente real, controlado por uma sequência** (preferida quando o
componente muda de tamanho, como o Accordion). Veja `AccordionDemo` em
`accordion-guidelines.tsx`:
- Um loop assíncrono muda o estado do componente (`value`) e o hover forçado
  (`data-force-hover` + `useForcedStates`); o `Cursor` recebe
  `transform` e transição por `style` (`translate` do ponto menos 1px).
- As posições do cursor são **medidas** nos elementos reais (divididas por
  `screenScale`), então acompanham o layout.
- O cursor começa e volta **ao lado** do componente (à direita), não abaixo,
  para não gastar altura; só aparece depois de chegar ao ponto de partida.
- **A altura do box não muda** durante o loop: cópias invisíveis
  (`invisible`, `aria-hidden`) dos estados mais altos, na mesma célula de um
  grid, reservam o espaço; a camada animada fica fora do fluxo
  (`absolute`).
- Com `prefers-reduced-motion`: o estado final parado, sem cursor.

**Troca de estados com tempos fixos** (`useSequence`, em
`layout/motion.ts`): quando cada passo só muda estados e as posições são
fixas, declare o loop como uma lista de passos, cada um com a espera e o que
muda:

```tsx
useSequence(
  [
    [1000, () => setMouse(over)],
    [400, () => setOpen(true)],
    [2500, () => setMouse(away)],
    [150, () => setOpen(false)],
    [800, () => {}], // pausa antes de recomeçar
  ],
  !reduced
)
```

- **Várias formas de interação da mesma regra** (hover, foco e toque no
  Tooltip; veja `InteractionDoDemo`): um cenário com título roxo para cada
  uma, no mesmo loop. O selo do gesto no board ("Hover", "Click", "Tocar")
  vira o título do cenário.
- **Tempo que o componente define** (os 5s do Toast e a pausa no hover): a
  animação usa os tempos e a transição reais do componente. Veja
  `toast-time-demo.tsx`.
- **Efeito imediato** (o Toggle Switch): o estado muda no clique, e um
  `StaticToast` confirma. O texto do Toast fica num estado à parte, para não
  mudar enquanto ele some.
- **O box não muda de altura:** com o overlay fechado, o espaço dele continua
  reservado (só a opacidade muda).

**Toque simples, sem cursor** (o Tooltip em telas sem mouse; veja `Finger`
em `tooltip-demos.tsx`): o `TouchPoint` aparece ao encostar (opacidade e
`scale` de 1,25 a 1, em 200ms) e some ao soltar. Não anda pela tela: muda de
lugar enquanto está invisível. O componente responde quando o dedo solta; em
"Tocar e segurar", o círculo fica aceso enquanto o dedo segura. Movimento
reduzido: o círculo parado sobre o alvo.

**Com o componente real, pela API dele** (Carousel; veja `NavigationDemo`
em `carousel-guidelines.tsx`). Quando o componente expõe uma API (o
`setApi` do Embla), o loop clica e chama a API (`scrollNext`,
`scrollPrev`, `scrollTo(i)`; com `jump` = `true` para o salto sem
deslizar de um Não fazer ou Cuidado):
- A sequência de alvos é um array (`["next", "next", "previous",
  "previous"]`, `[2, 4, 0]` para indicadores) que termina onde começou,
  para o loop não ter salto.
- A mão **aparece já sobre o primeiro alvo**, fica parada entre cliques
  (~900ms) e só se move para trocar de alvo (transição de 500ms). O ponto
  do clique é medido no alvo real (`measureTarget`, a 75% da largura e da
  altura, para a mão não cobrir o ícone ou o ponto).
- **O hover segue a ponta do dedo** durante o deslocamento: um
  `requestAnimationFrame` lê a posição animada do `Cursor`
  (`new DOMMatrix(getComputedStyle(cursor).transform)`) e liga o hover da
  seta em que a ponta está (`followTip`); parado, o hover fica no alvo.
  Pare esse acompanhamento também ao desmontar (no cleanup do efeito).
- Clique: `scale(0.85)` por 150ms (transição de 100ms), com o Pressed
  da seta (`data-force-active`, o `:active` do Button) durante o mesmo
  tempo, depois a chamada da API.
- Os itens têm a mesma altura (Cards com o mesmo conteúdo), então a altura
  do box não muda.
- Movimento reduzido: o componente parado, sem a mão.

**Rolagem** (`useScrollLoop` e `ScrollBar` em `accordion-guidelines.tsx`):
uma área de altura fixa (`overflow-hidden`) e o conteúdo movido com a Web
Animations API. Ritmo de rolagem real: **um único impulso** que arranca
rápido e desacelera (`cubic-bezier(0.15, 0.75, 0.3, 1)`, ~1s) para descer
até o fim, pausa, e outro para voltar; não precisa dar tempo de leitura. A
barra segue o ".Scroll Bar Vertical" do Figma: coluna de 12px com 4px de
respiro em cima e embaixo, pílula de 6px em
`bg-background-inverse-primary` a 30%, com altura proporcional à parte
visível. A distância vem do conteúdo medido (`offsetHeight`), então vale
para qualquer largura.

**Com keyframes CSS** (camadas sobrepostas, quando o tamanho não muda):
receitas em `MenuDoExample` / `MoreActionsDoExample` e nos keyframes
`menu-demo-*` / `more-demo-*` de `docs/src/index.css`.

- Um ciclo de 6s em loop, com classes `<nome>-demo-<parte>` e keyframes de
  mesmo nome; todas as partes no mesmo ciclo, sincronizadas por porcentagem.
- O cursor (`Cursor`, a mão) se move o mínimo possível e começa e
  termina no mesmo ponto, para o loop não ter movimento de volta.
- Hover e pressed são camadas (spans) sobrepostas ao componente com opacidade
  animada; o tooltip fica visível enquanto o cursor está sobre o elemento.
- Em `@media (prefers-reduced-motion: reduce)`: sem animação, sem cursor, e o
  estado mais informativo parado (menu aberto, chevron virado).
- O Não fazer correspondente mostra o mesmo momento-chave; pode ser animado
  quando o erro só aparece em movimento (rolagem interna).

**Overlay numa tela de celular** (Bottom Sheet; veja `OpenCloseDemo`,
`OverlapDoDemo`, `OverlapDontDemo`, `FooterMultipleDemo` e
`FooterSingleDemo` em `bottom-sheet-guidelines.tsx`, e os keyframes
`sheet-demo-*`, `overlap-*` e `footer-*` em `index.css`):

- **Sempre há um Trigger** no centro da tela (`DemoTrigger`, um Button real
  com texto que combina com o cenário: "Filtrar", "Ordenar", "Mais ações").
  O ciclo: o ponteiro descansa à direita do Trigger, clica, o overlay
  aparece e o componente sobe; o ponteiro faz a ação do exemplo; o
  componente fecha e o ponteiro volta ao ponto de partida. O componente
  começa fechado, então o loop não tem um "reaparecer" sem motivo.
- **Movimento do componente:** subir com a curva do componente
  (`cubic-bezier(0.22, 1, 0.36, 1)`) e descer acelerando
  (`cubic-bezier(0.32, 0, 0.67, 0)`); escondido em
  `translateY(calc(100% + 2px))`. O overlay acompanha, em opacidade. Um
  Não fazer de animação mostra o movimento errado no mesmo ciclo (surgir no
  lugar, com opacidade e escala, sem subir).
- **O ponteiro é o `Cursor`** (`layout/cursor.tsx`), com a ponta do dedo
  no ponto (1, 1) da posição: o `translate` do keyframe é a posição do alvo menos
  1px. O clique é um `scale(0.85)` de 1% do ciclo. Meça os alvos no
  navegador (posição relativa à tela, sem a redução) antes de escrever os
  keyframes.
- **Hover e pressed em tudo que o ponteiro toca:**
  - Button (Trigger, Aplicar): camadas `span` com
    `bg-background-hover` e `bg-background-pressed`, `absolute inset-0
    -z-10 rounded-[inherit]`, dentro do botão, com opacidade animada
    (`DemoTrigger`, `ButtonStateLayers`). São as cores do `after` do Button.
  - Item do Dropdown: o `background-color` animado direto no item (ou na
    célula que o envolve), com `var(--s0l-background-hover)` e
    `var(--s0l-background-pressed)`.
  - O hover liga quando a **ponta** do ponteiro entra no elemento (antes de
    chegar ao ponto do clique) e desliga quando ela sai ou quando o overlay
    passa a cobrir o elemento. O pressed dura o clique.
  - Um item que chega **sob o ponteiro parado** (o conteúdo trocou, o
    componente subiu por baixo) fica em hover, como no navegador. Quando o
    componente desce e os itens passam sob o ponteiro, sem hover (não
    pisca).
  - Os tempos vêm de um varrimento do ciclo (veja "Verificação" na skill),
    escritos num comentário acima de cada keyframe.
- **Marcar uma opção no meio do ciclo:** duas camadas na mesma célula de
  um grid, o item desmarcado e, por cima, o mesmo item marcado, com a
  opacidade animada (`AnimatedOption`). O hover fica na célula, para os
  fundos das duas camadas não somarem. As marcas somem com o componente
  fechado.
- **Trocar o conteúdo dentro do mesmo componente** (um item com subitens):
  os dois conteúdos na mesma célula de um grid; um sai para a esquerda e o
  outro entra pela direita (`translateX` de 24px + opacidade). Com a mesma
  altura, o componente não se mexe.
- **Ordem de empilhamento:** a superfície do overlay tem `z-50`; um segundo
  overlay ou o ponteiro depois dela também precisam de `z-50` (a ordem no
  DOM decide).
- Ciclos de 7s a 12s, conforme o número de passos; cada animação com o seu
  nome de classe, todas as partes no mesmo ciclo.
- Movimento reduzido: o componente aberto no momento-chave (as opções
  marcadas, os dois empilhados no Não fazer), overlay visível, sem ponteiro
  e sem hover.
- **Ao mudar a largura da tela**, recalcule os `translate` do ponteiro e
  confira o hover de novo: alvos centralizados (Trigger, ponto de
  descanso) e à direita (Close, Aplicar) mudam; os itens alinhados à
  esquerda não.

**Vários cliques com o componente real** (o Chip com Menu no Dropdown, em
`chip-menu-demo.tsx`; a seleção misturada, em `chip-selection-demo.tsx`):
- Cada parte que a mão toca tem `data-demo="<chave>"`; `press(chave)`
  mede a parte, leva a mão até ela (se não estiver lá) com o hover
  seguindo a ponta (`followTip`), espera e clica. Parada sobre o mesmo
  alvo, só espera e clica.
- O estado do exemplo é do demo (`useState`), não do componente: o Menu
  aberto, o que está marcado no Menu (`draft`) e o que o Chip mostra
  (`applied`, que só muda no Aplicar). Variáveis locais no loop guardam
  o valor atual, para um clique ler o que o anterior marcou.
- **O componente real responde aos próprios cliques.** Dentro do
  conteúdo `inert`, o `.click()` de um botão real funciona: a animação
  da troca de mês e ano do Date Picker clica no Header Button e nos
  meses e anos do Calendar real, e a tela muda pelo próprio componente.
  Prefira isso a reproduzir o estado à mão. Re-marque as partes com
  `data-demo` a cada medida, porque o componente troca os botões sem
  render da animação.
- **Seletores das partes:** confira no DOM que o seletor pega o elemento
  que tem o hover e o Pressed. No Calendar, a célula da tabela e o botão
  do dia têm o mesmo `data-day`: use `button[data-day='2026-01-16']`,
  senão o hover forçado cai na célula e não aparece.
- **Desfazer com o gesto do próprio componente:** no Date Picker de uma
  data, clicar de novo no dia escolhido o desmarca; a animação do Gatilho
  usa isso para o Chip voltar a "Data" e o loop terminar onde começou.
- Um overlay que abre e fecha fica **no fluxo**, invisível quando fechado
  (`opacity-0 scale-95`, `origin-top-left`, 100ms, como o Dropdown
  real), para a altura do box não mudar. As partes dentro de
  `[data-demo-closed]` não ganham hover; ao fechar, desligue o hover do
  botão que sumiu.
- **Não fazer que o componente impede** (seleção única e múltipla no
  mesmo grupo): o grupo sem `selection`, com o `active` de cada Chip
  controlado pela sequência, como quem misturasse os dois faria. A
  sequência mostra o erro e volta ao estado inicial pelos próprios
  cliques.
- Largura do box: a que o resultado cabe sem truncar (o Chip com as
  opções no Chip Group de 384px, que limita o Chip a ¾); o Não fazer usa a
  mesma.

**Lista paginada com seleção** (o List Item; veja `SelectionDemo` em
`list-item-selection-demo.tsx`):
- O loop é o `usePagedSelection` (`paged-selection.tsx`), comum ao List
  Item e ao Pagination (`PagedTableDemo`, com uma Table): passe os
  `data-demo` das setas e o seletor dos Checkboxes, espalhe
  `forced(chave, disabled)` nas setas e ponha `cursor` na raiz.
- O Fazer e o Não fazer são o mesmo demo, com uma prop (`preserve`). No
  Fazer, a mão avança e volta de página; no Não fazer, a seleção some ao
  avançar, e a mão marca os itens de novo no fim do ciclo.
- A Pagination é montada pelas partes exportadas (`PaginationRoot`,
  `PaginationContent`, `PaginationPrevious`, `PaginationSummary`,
  `PaginationNext`), porque a `Pagination` pronta não deixa pôr
  `data-demo` e o hover forçado nas setas. Num exemplo parado, use a
  pronta (`type="simple"`).
- As páginas têm o mesmo número de itens, da mesma altura, e o resumo diz
  a conta real ("1 a 3 de 6 itens"). A `key` dos itens é a posição, para o
  Checkbox não ser remontado na troca de página.
- Meça a seta a cada clique: a largura do resumo muda com a página.
- A Bulk Action Bar fica dentro do painel, acima do primeiro item. Sem
  seleção ela some, a lista sobe, e uma cópia invisível com a barra mantém a
  altura do box (`grid *:[grid-area:1/1]` na raiz; a cópia vem depois da
  lista e sem `data-demo`, para o loop medir só a lista animada).
- Quando a barra some ou volta, a lista anda: o hover sai da parte clicada,
  e o próximo alvo só é medido depois de o React atualizar a tela.
- A seta sem destino fica `disabled`, como no Pagination.

**Cliques dentro de um componente inteiro** (`useClickLoop`, em
`data-table-click-loop.tsx`; veja `BulkSelectionDemo` e `SearchDemo`): para
alvos que não recebem props, como a caixa de uma linha ou um link da barra.
- Cada passo tem `target` (acha o elemento a partir da raiz), `run` (o que o
  clique muda) e `hold` (a espera). O hook mede o alvo na hora, move a mão e
  põe o Hover e o Pressed direto no elemento.
- O estado fica fora do componente (`selectedRows`), e os passos são estáveis
  (`useMemo` ou uma constante) e terminam no estado inicial.
- O `ref` vai numa raiz `relative`, com a mão **fora** do `FitWidth`, no
  tamanho real.
- Quando o clique empurra o próprio alvo (a barra entra e a Table desce), o
  hover sai dele: a mão já não está em cima.
- **Altura do box:** o componente e a cópia invisível do estado mais alto na
  mesma célula (`grid *:[grid-area:1/1]`), o real primeiro no DOM, para o
  `querySelector` achar os alvos nele.
- **Digitação:** `run` é assíncrono e recebe `step`, a espera entre as
  letras. O valor entra pelo setter nativo do `<input>` e um evento `input`,
  e o foco é o `data-force-focus-within`. O campo é limpo pelo próprio X.
- **Dois estados do mesmo controle** (a busca vazia e com resultados) são uma
  animação, não dois exemplos. Pedido da pessoa.
- Ao conferir os cliques com o painel em segundo plano, compare o destino em
  `style.transform` com a caixa do alvo: a transição da mão atrasa.

**Carregamento na rolagem** (o scroll infinito do Pagination; veja
`InfiniteScrollDemo` em `pagination-infinite-scroll-demo.tsx`): uma área de
altura fixa rola até o fim (`scrollElement`), o Spinner de 24px aparece, os
próximos itens entram no lugar dele, e a rolagem segue. Depois volta ao
topo, onde os itens carregados saem abaixo da área visível, sem salto. Sem
ponteiro. Movimento reduzido: parado no fim, com o Spinner à vista.

**Overlay de desktop com a transição do componente** (o Movimento do
Drawer; veja `DrawerMotionDemo` em `drawer-motion-demo.tsx`):
- A cópia parada fica sempre montada, numa tela de desktop, e o demo
  liga e desliga as classes da transição copiadas do componente (o
  `DrawerContent`: `transition duration-200 ease-in-out` e, fechado,
  `translate-x-10 opacity-0`). O overlay acompanha em opacidade (150ms,
  como o Backdrop). A altura do box não muda: nada entra ou sai do fluxo.
- O Não fazer do movimento usa o mesmo ciclo, sem transição: fechado é
  `invisible`, e o Drawer surge e some no lugar.
- O ciclo: a mão aparece sobre o Trigger, clica, o Drawer abre, a mão vai
  ao fechar do Header, clica, o Drawer fecha, e a mão volta ao Trigger.
  Partes cobertas ou escondidas (o Trigger com o Drawer aberto, o fechar
  com ele fechado) levam `data-demo-closed`, para o `followTip` não
  ligar o hover nelas.
- **O alvo é medido no lugar final.** Se a medida cair durante a
  transição (com o painel do navegador escondido, ela pode parar no
  meio), o fechar ainda está deslocado. Desconte o deslocamento que falta,
  lido na propriedade `translate` (o Tailwind v4 anima `translate`, não
  `transform`): `parseFloat(getComputedStyle(wrap).translate) * escala`.
- Movimento reduzido: o Drawer aberto, sem a mão.

**Rolagem do componente real** (Altura e rolagem do Drawer; veja
`DrawerScrollDemo` em `drawer-scroll-demo.tsx`). Quando a área que rola
é do componente (o `DrawerBody`, com `overflow-y-auto`), o loop muda o
`scrollTop` dela a cada quadro (`useScrollLoop(ref)`, em
`layout/scroll-loop.ts`: use este, não copie o loop), e a barra de rolagem é a do próprio
componente, não uma desenhada:
- O mesmo ritmo da rolagem do Accordion: um impulso de ~1s que desacelera
  (`1 - (1 - t) ** 4`) até o fim, pausa e outro de volta a 0. A distância
  é medida (`scrollHeight - clientHeight`).
- **Fixo e não fixo no mesmo demo** (`fixed`): no Fazer, rola o Body, e o
  Header e o Footer ficam parados. No Não fazer, rola a superfície inteira
  (`overflow-y-auto` nela, o Body com `flex-none overflow-visible`, e a
  barra fina com as cores do Body), e o Header e o Footer saem da área
  visível com a lista.
- No cleanup, devolva o `scrollTop` a 0. Movimento reduzido: parado no
  topo.
- **Modal** (`modal-scroll-demo.tsx`): o Cuidado rola o Body, com o título
  e as ações parados (`ModalScrollDemo`), e o Não fazer rola a página com
  o Modal mais alto que a tela (`PageScrollDemo`).
- Na verificação, amostre a altura do box, o topo do Header e do Footer
  (constantes no Fazer ou Cuidado) e o `scrollTop`, que vai de 0 ao fim.

**Gesto de rolagem** (o Transbordo do Chip e das Tabs). Use o
`SwipeLoop` de `layout/swipe-loop.tsx`, não copie o loop:

```tsx
<SwipeLoop row="[data-slot=tabs-scroll]">
  <DemoTabs tabs={manySections} />
</SwipeLoop>
```

O `row` é o seletor da área que rola no componente. Se ela mostra a barra de
rolagem do navegador, esconda por classe
(`[&_[data-slot=tabs-scroll]]:[scrollbar-width:none]`): no celular ela só
aparece por cima do conteúdo. O gesto é de arrastar, então o cursor é o
ponto de toque (`TouchPoint`), não a mão. Como ele funciona:
- A área que rola é a do componente real (o `scrollLeft` da linha do
  Chip Group); o loop muda o `scrollLeft` a cada quadro e põe o centro
  do `TouchPoint` (`left`/`top`) no dedo.
- Um swipe: o dedo toca do lado de onde o conteúdo vem (pausa de 250ms),
  arrasta 70% do percurso em 700ms (`easeInOut`) com o conteúdo junto
  (`left + scrollLeft` constante), solta, e a inércia faz o resto em
  600ms, desacelerando (`easeOut`). Ao tocar, o círculo aparece; ao
  soltar, cresce (`scale` 1,3) e some, em 200ms.
- O percurso é medido (`scrollWidth - clientWidth`), então vale para
  qualquer conteúdo. A volta é o swipe contrário, até 0: o loop não tem
  salto.
- No cleanup, devolva o `scrollLeft` a 0. Movimento reduzido: a área
  parada no começo, sem o toque.

**Arrastar uma parte do componente** (o Resize Handle do Input Area; veja
`ResizeDemo` em `input-area-resize-demo.tsx`). O fluxo do board (o campo
no limite, o cursor "Drag" no canto, o campo aberto) vira um arraste com
o `GrabCursor` (um gesto de desktop):
- O exemplo é `inert`, então o arraste não passa pelo componente: a
  animação faz o que o navegador faria (`style.height` no
  `<textarea>`) e tira o limite que o componente tira no arraste
  (`style={{ maxHeight: "none" }}`, só fora do movimento reduzido).
- A mão fica centrada no Resize Handle (8px antes do canto do campo):
  aparece aberta, fecha para pegar, desce junto com a altura, abre ao
  soltar e some. O percurso é medido: do limite
  (150px) até o texto inteiro (`scrollHeight`).
- A altura do box é a do campo aberto, calculada uma vez
  (`offsetHeight - limite + scrollHeight`), para não variar no ciclo.
- O ciclo: pausa no limite, arrasta para baixo (900ms, `easeInOut`),
  pausa, arrasta de volta ao limite. No cleanup, a altura volta ao
  limite. Movimento reduzido: o campo parado no limite, com a rolagem.
- Verifique amostrando (`setInterval` de 150ms) a altura do box (uma só),
  a do `<textarea>` (do limite ao texto inteiro), o asset da mão
  (aberta parada, fechada no arraste) e o centro dela em relação ao
  canto do campo (-8px, -8px) enquanto ela está visível.

**Arrastar um valor** (o Slider; veja `slider-drag-demo.tsx`): o
`GrabCursor` centrado no handle aparece aberto, fecha, arrasta e abre; o
gesto contrário volta ao começo. No Fazer, o campo acompanha o arraste. No
Não fazer, a mão para fechada no fim, com o campo ainda no valor antigo,
que só muda ao soltar. Movimento reduzido: parado no fim do arraste.

**Arrastar e soltar no desktop** (um arquivo até a Upload Area do Input
File; veja `UploadDemo` em `input-file-upload-demo.tsx`). O cursor é o
`GrabCursor` de `layout/cursor.tsx` (Cursors / Drag n Drop do DS), com o
centro da mão no ponto de `left`/`top` (ou do `translate`):
- O objeto arrastado (o `IconFileFormat` do PDF) fica **preso logo
  abaixo e à direita da mão** (`GRIP = { x: 8, y: 18 }`), como a imagem
  de arraste do sistema: a mão segura a borda dele, sem cobrir o desenho.
- O ciclo: o objeto aparece fora da área com a mão aberta (Grab) sobre
  ele; a mão fecha (`grabbing`) e pega; os dois sobem juntos (1000ms,
  `easeInOut`) até o **objeto** ficar no meio da área; a mão abre, o
  objeto some (foi entregue) e a mão some em seguida.
- O estado de arraste da área (`data-dragging`) liga quando o meio do
  **objeto** entra nela, não a mão, e desliga ao soltar.
- Quando a mesma animação tem um clique (o clique na área antes do
  arraste), o clique usa o `Cursor`, e o arraste, o `GrabCursor`: um
  estado `grab` escolhe qual dos dois aparece.
- Um espaço fixo abaixo da área (`paddingBottom`) guarda o ponto de
  partida, e a altura do box não varia.
- Verifique amostrando (`setInterval` de 30 a 50ms) a altura do box, o
  asset da mão (`cursor-grab` / `cursor-grabbing`) em cada passo e se
  `data-dragging` bate com o meio do objeto dentro da área.

**Reordenar uma lista** (o Drag Handle do List Item; veja `ReorderDemo`
em `list-item-reorder-demo.tsx`). O componente só desenha o Drag Handle;
a animação faz o que o produto faria:
- Cada item real fica num `div`, e o demo muda o `translate` dele: o
  arrastado acompanha a mão, e o vizinho troca de lugar (200ms) quando o
  arrastado passa da metade da altura do item.
- A mão fica centrada no Drag Handle o tempo todo. O item arrastado leva
  `z-10`, o fundo da lista e, enquanto está preso, uma sombra, para não se
  misturar com o de baixo.
- O ciclo: a mão aparece aberta, fecha (300ms), arrasta um item para baixo
  (900ms, `easeInOut`), abre e, depois de uma pausa, arrasta de volta.
- Movimento reduzido: a lista parada, com a mão aberta sobre o Drag Handle.
- Verifique que a distância da mão ao centro do Drag Handle é 0 em todo o
  ciclo, que o item anda exatamente a altura de um item e que a altura do
  box não muda.
- Diga na resposta que o componente não arrasta sozinho.

**Fluxo em quadros, sem mão** (o Preenchimento do Input OTP: digitar e
colar). Veja `input-otp-fill-demo.tsx`:
- Cada passo é um quadro (`{ value, active, pasted?, hidden?, ms }`), e
  um `useFrames` percorre a lista com `wait`; os quadros fixam o estado
  pelo contexto (`Otp` com `value` e `active`), sem teclado de verdade.
- A digitação não leva mão nem selo: o caractere entra e o foco anda. O
  loop desfaz como quem apaga (de "123" volta a "12", e o foco volta).
- A colagem, que não tem gesto visível, leva o selo roxo "Colou"
  (`PasteBadge`), 24px **embaixo** do componente, aceso só nos quadros
  da colagem (`opacity`, para a altura não mudar). Um Player sem quadro
  `pasted` não reserva o espaço do selo.
- Quando não há gesto que desfaça (o código colado), o componente some
  (`hidden`, 300ms), volta vazio e reaparece.
- O cursor de texto pisca (`blink`), como no uso real; nos exemplos
  parados, aceso.
- Os Não fazer são os mesmos quadros com o erro (o foco que não anda, a
  colagem que não preenche), já que o componente real faz o certo.
- Com movimento reduzido, o quadro que mostra a regra (`still`).
- Na verificação, amostre o `value` e o item `[data-active=true]` em
  cada passo, a animação do cursor (`caret-blink` nos demos, `none` nos
  parados) e a altura do box.

**Com o componente real, por eventos de ponteiro** (o Tooltip do Chart
Line, que não tem API para ligar um Node). Veja `TooltipDemo` em
`chart-line-guidelines.tsx`:
- As posições dos alvos são medidas uma vez, ligando cada Node
  (`measureNodes`), antes de a mão aparecer.
- A ponta do dedo fica **sobre o ponto** tocado; a mão encolhe (clique) e
  só então um `pointerdown` na coluna do Node liga o estado (`pointAt`).
- A sequência volta ao início sem saltos (`[1, 3, 5, 3]`), como no
  Carousel.
- Com movimento reduzido, a versão parada com o estado ligado.
- Na verificação, amostre a cada quadro o rótulo ativo do componente e a
  escala do `Cursor`: o rótulo muda logo depois de cada clique.

## Checklist de um exemplo

- [ ] Medidas e cores conferem com o Figma (medidas no navegador).
- [ ] Só tokens do DS (exceto anotação roxa e o que o Figma marca como não-token, com comentário).
- [ ] `label` descreve a imagem completa.
- [ ] Do e Don't mostram o mesmo cenário, mudando só a regra.
- [ ] Componente em linha: `flex-nowrap` e `w-max`; no celular continua numa linha só, reduzido.
- [ ] Um bloco raiz com largura fixa (320px por padrão), sem `max-w-full`; em 1024px e mobile aparece reduzido, sem rolar nem cortar.
- [ ] Em 1440px o box não está reduzido (nada transborda do bloco raiz); medido depois de recarregar a página. Exceção: a versão desktop de um componente que muda de layout pela largura.
- [ ] Versão desktop: 900px reais, reduzidos de uma vez (a mesma escala em todas as partes), sem classes que forcem o layout; títulos, números e a mão no tamanho real.
- [ ] Parte que some não deixa um vão: o conteúdo sobe, e só o box mantém a altura.
- [ ] O Fazer não mostra nada que o Não fazer proíbe pelo nome.
- [ ] Componentes em linha não quebram linha sem querer; se quebram, encurte o texto.
- [ ] Espaços do padrão (40px) e estilos internos do componente intactos.
- [ ] Animação: altura do box constante no ciclo e versão para movimento reduzido.
- [ ] Animação com ponteiro: começa por um Trigger (overlays); cada clique cai no alvo; hover e pressed em tudo que o ponteiro toca, com tempos medidos.
- [ ] Cursor pelo gesto: a mão (`Cursor`) nos cliques, o ponto de toque (`TouchPoint`) na rolagem e no arrastar no celular, com o conteúdo acompanhando o dedo, e no toque simples quando a regra é o toque, e o Grab / Grabbing (`GrabCursor`) no arrastar no desktop.
- [ ] Loop sem salto: a sequência desfaz o que fez e termina no estado inicial.
- [ ] Cursor de texto piscando nas animações e aceso nos exemplos parados; gesto invisível (colar) com o selo roxo embaixo do componente.
- [ ] Clique sobre componente com Pressed: o Pressed aparece durante o clique, junto com a mão encolhida.
- [ ] A mão se move o mínimo: parada sobre o alvo entre cliques, sem subir e descer a cada clique; hover só no que é controle.
- [ ] Cenários de larguras diferentes: `FitWidth` em cada um, títulos no tamanho real; títulos sem valores que variam; cenário único sem título.
- [ ] Mais de um cenário no box: título roxo em cada um (24px até o cenário, 40px entre cenários), sem "ou".
- [ ] Slot só na Anatomia; nos outros exemplos, conteúdo genérico com componentes do DS, sem rolar.
- [ ] Área de interação: medida com `TapAreas`, mão num canto vazio da área, nunca sobre o texto; parada, com o resultado no título do cenário.
- [ ] Mudança fora da vista (seleção em outra página): um indicador na tela, com o texto que o DS já usa.
- [ ] Posição em relação à tela: esquemas Web e Mobile (`MiniScreen`) no Fazer e no Não fazer, com as distâncias medidas.
- [ ] Toda regra do texto que dá para mostrar aparece em algum exemplo.
- [ ] Estados em colunas por valor de uma prop: um título roxo em cada coluna.
- [ ] Anatomia: os números não mudam os espaços reais do componente.
- [ ] Focus desenhado à mão: 3px de traço, a 2px do elemento.
- [ ] Comparação: os componentes ocupam o box, e só o que não cabe é reduzido.
- [ ] Exemplos relacionados usam a mesma cor (a cor só muda quando é o assunto).
- [ ] Hover fixo aparece também em mobile.
- [ ] Largura em pixels: só cota e componente, sem moldura; mínima e máxima com o seu Não fazer.
- [ ] Labels dos exemplos cabem inteiras no componente; só trunca o exemplo que fala de truncagem.
- [ ] Variantes com a mesma estrutura: um box só, 40px entre os diagramas, componentes alinhados.
- [ ] Comentário curto no topo do exemplo dizendo o que ele mostra e de onde veio (nó do Figma).
