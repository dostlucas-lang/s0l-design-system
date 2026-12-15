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
- escura: `bg-background-inverse-default`, para Inverse e On Color juntos.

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

- Quando o componente tem um atributo próprio para forçar um estado (o
  `data-pressed` do Card, da List Item e do Tile), use-o em vez de
  `data-force-active`.
- Componente clicável que só mostra Hover e Pressed com `data-clickable`
  (Card, List Item): o exemplo precisa da ação (`onClick={noop}`), senão o
  estado forçado não aparece.
- O Focus do Card fica na própria raiz: `data-force-focus` nela mostra o
  contorno, mesmo que o foco real esteja no `<button>` interno.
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
padrão para itens de larguras diferentes): a grade com o número e o item,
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
- **Marcador no fim do texto de um item** (a Label e a Description do
  Dropdown): `byText` precisa de um nó de texto; pegue o
  `firstChild` do slot e converta (`as Text | null`).

## Cenários com título

Quando um exemplo precisa mostrar mais de um cenário (ex.: "Horizontal" e
"Empilhado", "Com rodapé" e "Sem rodapé"), use uma coluna
`flex flex-col gap-10`; cada cenário é `flex flex-col gap-6` com o título
em `AnnotationLabel` em cima, alinhado à esquerda com o cenário. Isso dá
24px do título ao cenário e 40px do fim de um cenário ao título do próximo.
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
- Veja `card-guidelines.tsx` (Ações e área de interação) e
  `CardInteractionModeExample` em `card-variants.tsx`.

Em `schematic.tsx`:
- `MarginFrame`: uma área com as margens de 24px marcadas em roxo translúcido.
- `AnnotationArrow`: seta horizontal indicando direção (ordem dos itens).
Veja `ActionListRow` em "Lista de ações".

## Largura (cotas e moldura do contêiner)

Regras de largura (máximo, mínimo, largura excessiva, muito estreito) usam
anotações gráficas, **não esqueleto de página**. Veja `WidthDoExample` e
`WidthDontExample` em `alert-guidelines.tsx` (Figma: nós 74:3482 e 74:3497
do arquivo de documentação).

- **Cota** (`WidthMeasurement`, o ".Measurements Width Top" do Figma): a
  legenda em Body/Medium roxo e, 8px abaixo, uma linha de 8px de altura com
  marcas nas pontas; 40px no total. A legenda é o texto do Figma
  ("Máximo: 100% do contêiner pai", "Mínimo: 320px"). A cota fica 16px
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
- **Mínimo:** o componente em tamanho real, com a largura mínima (320px),
  na direção que ele usa em espaço estreito (Stacked no Alert).
- **Não fazer:** o mesmo cenário. "Largura excessiva": o componente avança
  sobre a área de margem da moldura. "Muito estreito": o componente com
  menos que o mínimo (280px), com o texto quebrando mais.
- A largura da cota segue o Figma: pode medir o espaço do contêiner ou o
  componente. Confira nos dados do nó a cada vez.
- Os blocos ficam numa coluna centralizada de 320px, com 40px entre eles.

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
  do Input Select é o texto que o campo mostra.
- `StaticPanel` / `DayPanel` (`date-picker-content.tsx`): o painel do
  Date Picker com a superfície do `PopoverContent`, o Calendar real e o
  footer com os Buttons reais. Fica 12px abaixo do campo ou do trigger
  (`gap-3`), alinhado à esquerda, como o real (o `sideOffset` do Date
  Picker). Um Calendar parado que muda de seleção precisa de
  `onSelect` (mesmo vazio): sem ele, o DayPicker só lê o `selected`
  inicial.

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
`bg-background-inverse-default` a 30%, com altura proporcional à parte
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

**Gesto de rolagem** (o Transbordo do Chip; veja `OverflowScrollDemo` em
`chip-overflow-demo.tsx`). O gesto é de arrastar, então o cursor é o
ponto de toque (`TouchPoint`), não a mão:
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
- [ ] Em 1440px o box não está reduzido (nada transborda do bloco raiz); medido depois de recarregar a página.
- [ ] Componentes em linha não quebram linha sem querer; se quebram, encurte o texto.
- [ ] Espaços do padrão (40px) e estilos internos do componente intactos.
- [ ] Animação: altura do box constante no ciclo e versão para movimento reduzido.
- [ ] Animação com ponteiro: começa por um Trigger (overlays); cada clique cai no alvo; hover e pressed em tudo que o ponteiro toca, com tempos medidos.
- [ ] Cursor pelo gesto: a mão (`Cursor`) nos cliques, o ponto de toque (`TouchPoint`) na rolagem e no arrastar, com o conteúdo acompanhando o dedo.
- [ ] Loop sem salto: a sequência desfaz o que fez e termina no estado inicial.
- [ ] Clique sobre componente com Pressed: o Pressed aparece durante o clique, junto com a mão encolhida.
- [ ] A mão se move o mínimo: parada sobre o alvo entre cliques, sem subir e descer a cada clique; hover só no que é controle.
- [ ] Cenários de larguras diferentes: `FitWidth` em cada um, títulos no tamanho real; títulos sem valores que variam; cenário único sem título.
- [ ] Mais de um cenário no box: título roxo em cada um (24px até o cenário, 40px entre cenários), sem "ou".
- [ ] Slot só na Anatomia; nos outros exemplos, conteúdo genérico com componentes do DS, sem rolar.
- [ ] Área de interação: medida com `TapAreas`, mão num canto vazio da área, nunca sobre o texto.
- [ ] Variantes com a mesma estrutura: um box só, 40px entre os diagramas, componentes alinhados.
- [ ] Comentário curto no topo do exemplo dizendo o que ele mostra e de onde veio (nó do Figma).
