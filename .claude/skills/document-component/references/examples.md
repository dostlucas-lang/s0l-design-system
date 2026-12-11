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
- **Qualquer transbordo conta.** Um elemento que sai do bloco raiz, mesmo
  com `transform` ou com `overflow: clip` + `overflow-clip-margin`, entra no
  `scrollWidth` e faz o box inteiro encolher. Monte o bloco para que tudo
  caiba dentro dele (posições absolutas dentro de um `relative` com largura
  e altura fixas), em vez de deixar partes vazarem.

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
- **Barra de rolagem do navegador** (a Scroll Bar do Body) não pode ser
  medida: um `span` invisível com `data-part="scrollbar"`, **da altura
  inteira da área que rola** (`absolute inset-y-0`, com setas e trilho, não
  só a parte escura), e com a borda direita a 8px da área (`right-2 w-0`):
  com o meio ponto do marcador "end", o ponto cai no centro da barra de
  10px. Confira num screenshot sem redução (o painel do navegador no
  tamanho próprio dá mais resolução que a emulação de 1440px).
- Áreas contornadas à esquerda com números numa coluna comum usam o tipo
  `"area-start"` de `AnatomyCallouts`.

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
títulos.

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

## Largura (cotas e moldura do contêiner)

Regras de largura (máximo, mínimo, largura excessiva, muito estreito) usam
anotações gráficas, **não esqueleto de página**. Veja `WidthDoExample` e
`WidthDontExample` em `alert-guidelines.tsx` (Figma: nós 74:3482 e 74:3497
do arquivo de documentação).

- **Cota** (`WidthMeasurement`, o ".Measurements Width Top" do Figma): a
  legenda em Body/Medium roxo e, 8px abaixo, uma linha de 8px de altura com
  marcas nas pontas; 40px no total. A legenda é o texto do Figma
  ("Máximo: 100% do contêiner pai", "Mínimo: 320px"). A cota fica 16px
  acima do que mede.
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
- `StaticModal` (`button-guidelines.tsx`): título, X, texto e ações; `stacked`
  empilha as ações em largura total.
- `DemoMenu` (`button-guidelines.tsx`): a lista do Dropdown, a 12px do botão.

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
- **O ponteiro é o `Cursor`** do Button (`button-guidelines.tsx`), com a
  ponta a 1px do canto: o `translate` do keyframe é a posição do alvo menos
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

## Checklist de um exemplo

- [ ] Medidas e cores conferem com o Figma (medidas no navegador).
- [ ] Só tokens do DS (exceto anotação roxa e o que o Figma marca como não-token, com comentário).
- [ ] `label` descreve a imagem completa.
- [ ] Do e Don't mostram o mesmo cenário, mudando só a regra.
- [ ] Um bloco raiz com largura fixa (320px por padrão), sem `max-w-full`; em 1024px e mobile aparece reduzido, sem rolar nem cortar.
- [ ] Em 1440px o box não está reduzido (nada transborda do bloco raiz); medido depois de recarregar a página.
- [ ] Componentes em linha não quebram linha sem querer; se quebram, encurte o texto.
- [ ] Espaços do padrão (40px) e estilos internos do componente intactos.
- [ ] Animação: altura do box constante no ciclo e versão para movimento reduzido.
- [ ] Animação com ponteiro: começa por um Trigger; cada clique cai no alvo; hover e pressed em tudo que o ponteiro toca, com tempos medidos.
- [ ] Mais de um cenário no box: título roxo em cada um (24px até o cenário, 40px entre cenários), sem "ou".
- [ ] Slot só na Anatomia; nos outros exemplos, conteúdo genérico com componentes do DS, sem rolar.
- [ ] Comentário curto no topo do exemplo dizendo o que ele mostra e de onde veio (nó do Figma).
