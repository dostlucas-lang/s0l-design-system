---
name: document-component
description: Cria ou atualiza a página de documentação de um componente do S0L Design System no site de docs (docs/, Vite), no mesmo formato da página do Button — abas "Regras de uso" e "Acessibilidade", tópicos com texto à esquerda e exemplo à direita, exemplos de Fazer/Não fazer com componentes reais. Use sempre que pedirem para documentar um componente, criar ou ajustar a página de um componente na documentação, montar exemplos de regras de uso ou a aba de acessibilidade, mesmo que não digam "skill" nem citem o Button.
---

# Documentar um componente no site de docs

A página do Button (`docs/src/pages/button.tsx`) é a referência viva deste
formato. Na dúvida, abra o arquivo equivalente do Button e copie o padrão.
A página do Accordion (`docs/src/pages/accordion.tsx`) é a referência de
anatomia em blocos, animações com o componente real, rolagem e área de
interação. A página do Alert (`docs/src/pages/alert.tsx`) é a referência de
síntese de duas fontes, anotações de largura (cotas e moldura do contêiner),
componente real reduzido na proporção e esqueletos de página com o
componente em miniatura. A página do Avatar (`docs/src/pages/avatar.tsx`) é
a referência de propriedades numa fileira (números em cima) e de exemplos
com foto. A página do Badge (`docs/src/pages/badge.tsx`) é a referência de
cores em faixas de fundo, board de outra marca adaptado ao DS e componente
dentro de outros (Avatar, Button, Tabs). A página do Bottom Sheet
(`docs/src/pages/bottom-sheet.tsx`) é a referência de componente mobile em
tela de celular, cópias estáticas de um overlay com as peças reais,
animações com Trigger, ponteiro e estados de hover e pressed, cenários com
título roxo e conteúdo genérico no lugar do Slot. A página do Breadcrumb
(`docs/src/pages/breadcrumb.tsx`) é a referência de componente em linha
que não pode quebrar, estado Focus fixo, marcadores por baixo na anatomia,
regra que o componente não aplica sozinho (truncar em 200px) e telas
pequenas sem moldura de aparelho. A página do Card
(`docs/src/pages/card.tsx`) é a referência de anatomia de variantes com a
mesma estrutura num bloco só, áreas de interação medidas (`TapAreas`),
tópico de modo de interação (clicável ou não), comparação com outros
componentes do DS (List Item, Tile) e conteúdo comum da página num arquivo
próprio (`card-content.tsx`). A página do Carousel
(`docs/src/pages/carousel.tsx`) é a referência de animações controladas
pela API do componente (Embla), com a mão parada sobre o alvo e o hover
seguindo a ponta do dedo, de outro componente do DS como conteúdo (Cards
de projetos como itens), de redução proporcional por cenário (`FitWidth`)
e de board de outra marca adaptado ao componente real.
As páginas dos gráficos (`chart-bar.tsx`, `chart-donut.tsx`,
`chart-line.tsx`) são a referência de família de componentes (o mesmo
conteúdo, os mesmos títulos e a comparação entre eles), de Não fazer
montados à mão com as peças reais quando o componente impede o erro, de
estado interativo ligado pelo próprio componente nos exemplos parados (o
Node e o Tooltip do Chart Line) e de conteúdo comum compartilhado entre
páginas (`chart-bar-content.tsx`).
A página do Checkbox (`docs/src/pages/checkbox.tsx`) é a referência de
estados em grade (colunas de valor × linhas de estado), de controles de
formulário comparados (Radio Button, Toggle Switch, Dropdown), de Não
fazer que o grupo do componente impede montados fora do grupo, de cópia
estática do Dropdown e de área de seleção com cotas de largura e altura.
A página do Chip (`docs/src/pages/chip.tsx`) é a referência de regras de
uso levadas para o componente (largura máxima, rolagem e seleção no Chip
Group), de animações em JavaScript com vários alvos e o hover seguindo o
dedo (o Menu no Dropdown, a seleção misturada), de gesto de rolagem com o
ponto de toque (`TouchPoint`) e de uma animação por arquivo
(`chip-menu-demo.tsx`, `chip-selection-demo.tsx`,
`chip-overflow-demo.tsx`).
A página do Date Picker (`docs/src/pages/date-picker.tsx`) é a
referência de overlay que abre de um campo (o painel como cópia parada
que abre e fecha embaixo do trigger), de animações que mexem no
componente real pelos próprios cliques (`date-picker-month-year-demo.tsx`),
de fluxos do board animados, de regras levadas ao componente como props
(`singleField`, `trigger`, `fitScreen`), de comportamento responsivo do
componente desligado nos exemplos e de redução item a item numa lista
numerada, com folga para a sombra (Tipos).
A página do Drawer (`docs/src/pages/drawer.tsx`) é a referência de
overlay de desktop (o Drawer e o Modal como cópias paradas, com as peças
reais dentro de um `<Drawer open={false}>`), de redução fixa na escala do
board (`Scaled`, em `layout/overlays.tsx`), de telas de desktop com o
overlay, de animação de abrir e fechar com o Trigger e a transição do
próprio componente (`drawer-motion-demo.tsx`), de rolagem do componente
real com e sem Header e Footer fixos (`drawer-scroll-demo.tsx`) e de
comparação com uma página inteira em miniatura (Drawer ou nova página?).
A página do Empty State (`docs/src/pages/empty-state.tsx`) é a
referência de síntese de dois boards do Figma (APP e IB), de largura
máxima dentro de um contêiner com as sobras marcadas (`ContainerFrame`,
em `layout/schematic.tsx`), de Não fazer de alinhamento e de largura
total montados por classes no componente real, de botões que encolhem e
truncam num Não fazer estreito e de comparação com outros componentes do
DS em cenários reais (Empty State ou Skeleton?, com o Input Search;
Empty State ou Alert?).
A página do Input Area (`docs/src/pages/input-area.tsx`) é a referência
de campo de formulário (estados fixos no campo, `ForcedState`), de
regras de medida levadas ao componente com uma exceção pela interação (a
altura automática até 152px, que o arraste do Resize Handle libera), de
fluxo de arrastar do board animado mudando o componente real
(`input-area-resize-demo.tsx`), de Tooltip parado sobre uma parte do
componente (`FieldWithTip`, em `input-area-content.tsx`) e de largura
com as margens do contêiner por cima do componente (`marginsAbove`).
A página do Input File (`docs/src/pages/input-file.tsx`) é a
referência de componente com uma lista de itens (Estados em dois blocos,
o campo e o File Item, cada um com `RowLabel` e a própria numeração), de
estado de uma parte interna fixo por atributo (`ForcedArea` em
`input-file-content.tsx`: hover, `data-dragging` e o Focus do input
escondido), de arrastar e soltar no desktop com o cursor Grab / Grabbing
(`input-file-upload-demo.tsx`) e de truncagem com o nome completo no
`title`, desenhado com um `StaticTooltip` medido sobre o nome.
A página do Input Number (`docs/src/pages/input-number.tsx`) é a
referência de board com tamanhos que o componente não tem (o tópico sai,
e a medida do tamanho equivalente vai ao componente), de anatomia de um
campo de uma linha (Icon e Value na mesma altura), de campo sem label
dentro de uma Table real (Cuidado) e de comparação com o Slider e com o
Input Select aberto.
A página do Input OTP (`docs/src/pages/input-otp.tsx`) é a referência
de estado fixo pelo contexto da biblioteca por trás do componente
(`ForcedSlots` em `input-otp-content.tsx`, que repõe o
`OTPInputContext` do `input-otp`), de estado do board levado ao
componente (o Hover), de fluxos animados em quadros com o componente real
(`input-otp-fill-demo.tsx`), com o cursor de texto piscando e o selo de
um gesto invisível ("Colou") embaixo do componente, e de comparação com
o Input Text.
A página do Input Select (`docs/src/pages/input-select.tsx`) é a
referência de síntese de dois boards quase iguais (IB e APP), com o
texto da fonte que não tem o erro, de Active de um campo com lista
mostrado sem abrir a lista (`ForcedState` em `input-select-content.tsx`)
e de comparação com o Radio Button e o Dropdown aberto embaixo do campo.
A página do Input Text (`docs/src/pages/input-text.tsx`) é a referência
de componente base de uma família (o Input Search e o Input Password são
feitos sobre ele): as regras das variantes ("Label em buscas", "Erro em
buscas") ficam na página do base, com as variantes reais nos exemplos, e
o Não fazer que a variante impede (a label externa e o erro no Input
Search) é montado com o componente base (`type="search"`, o ícone de
busca e a prop que a variante tira). É também a referência de Action
Inset (`InputAction`s no slot `action`) e de tópico de comparação que
já existe na página irmã ("Input Text ou Input Area?", com os textos e
os exemplos importados de `input-area-guidelines.tsx`).
A página do List Item (`docs/src/pages/list-item.tsx`) é a referência de
componente de lista: Anatomia em três diagramas com numeração contínua (o
item, o Content Left e o Content Right), reordenação animada pelo Drag
Handle (`list-item-reorder-demo.tsx`), seleção numa lista paginada com o
Bulk Action Bar (`list-item-selection-demo.tsx`), áreas de
interação com o resultado no título do cenário, inclusive a de arrastar, e
regra sem exemplo no board mostrada no Fazer (o botão desabilitado numa
linha).
A página do Modal (`docs/src/pages/modal.tsx`) é a referência de
posicionamento em relação à tela com esquemas web e mobile (`MiniScreen`),
de Cuidado e Não fazer de rolagem animados lado a lado
(`modal-scroll-demo.tsx`), de página de uma família de overlays que
reaproveita os exemplos da irmã ("Modal ou Drawer?", do Drawer) e de
comparação com o Toast.
A página do Pagination (`docs/src/pages/pagination.tsx`) é a referência de
número em cima de cada item largo (Tamanhos e Tipos), de seleção numa
Table paginada com o Bulk Action Bar e o checkbox do cabeçalho
Indeterminate (`pagination-selection-demo.tsx`), de loop comum a duas
páginas num hook (`usePagedSelection`, em `paged-selection.tsx`), de
carregamento animado na rolagem (`pagination-infinite-scroll-demo.tsx`) e
de regra de espaço corrigida no componente (o limite de cada tamanho para
virar Simple).
A página da Progress Bar (`docs/src/pages/progress-bar.tsx`) é a
referência de propriedades que o board não tem com tópico próprio (Posição
da label e Cor), de cores dos gráficos em barras compactas, de texto longo
que trunca ao lado de um valor que nunca encolhe, de Tooltip parado sobre
uma parte do componente (`PartTip`) e de comparação com o Spinner e o
Skeleton com um cenário para cada regra.
A página do Skeleton (`docs/src/pages/skeleton.tsx`) é a referência de
comparação com o conteúdo final (o Skeleton e a lista carregada, para ver
as dimensões) e de página quase toda feita de comparações.
A página do Slider (`docs/src/pages/slider.tsx`) é a referência de
arraste de um valor com um campo que acompanha ou não
(`slider-drag-demo.tsx`), de mínimo que muda com o tipo e de label e
valor que o componente não tem, montados em volta dele
(`SliderWithValue`).
A página do Spinner (`docs/src/pages/spinner.tsx`) é a referência de
componente que já é animado (sem demo próprio no Fazer) e de componente
dentro de outros que ajustam ou não a cor dele.
A página do Stepper (`docs/src/pages/stepper.tsx`) é a referência de
Anatomia com uma subseção para cada tipo, de dois boards que documentam
tipos diferentes, de regra do board trocada pela orientação do componente
(Transbordo de steps) e de erro montado com dois componentes reais
emendados (`SkippedStepper`).
A página das Tabs (`docs/src/pages/tabs.tsx`) é a referência de estados em
grade por nível, de gesto de rolagem pronto (`SwipeLoop`), de largura
máxima com truncagem e de componente cujo nome é também o dos itens
("Tabs" e "abas").
A página da Tag (`docs/src/pages/tag.tsx`) é a referência de cor × ênfase
numa grade com um status para cada cor, de Anatomia da versão completa e
da Icon Only com os mesmos números e de label que trunca na largura do
contêiner.
A página do Tile (`docs/src/pages/tile.tsx`) é a referência de parte
opcional que o board tem e o componente não tinha (o Badge), de label em
até 2 linhas com Tooltip, de animação com os dois resultados de um clique,
navegar e executar uma ação (`tile-action-demo.tsx`), de estado proibido
montado por classe (o Tile "ativo" do Não fazer) e de posição na página em
miniatura ao lado de listas reais (Organização em tela).
A página da Timeline (`docs/src/pages/timeline.tsx`) é a referência de
página pequena, de um board só, de largura mínima e máxima só com cotas e
de comparação que reaproveita o conteúdo da página irmã (o Stepper).
A página do Toast (`docs/src/pages/toast.tsx`) é a referência de overlay
que não bloqueia a tela (`MiniScreen` com `overlay={false}` e as margens
em legendas), de tempo real numa animação, com a pausa no hover
(`toast-time-demo.tsx`), de um tópico do board dividido em duas
propriedades (Estilo → Cor e Decoração) e de comparação com um componente
mais largo que o box (o Modal).
A página do Toggle Switch (`docs/src/pages/toggle-switch.tsx`) é a
referência de controle cujas comparações vêm todas das páginas irmãs
(Checkbox, Radio Button e Chip), de efeito imediato confirmado por um
`StaticToast` (`toggle-switch-demos.tsx`) e de área de seleção de 40px
levada ao componente sem ocupar espaço.
A página do Tooltip (`docs/src/pages/tooltip.tsx`) é a referência de
interação por hover, foco e toque no mesmo loop, um cenário para cada
(`tooltip-demos.tsx`), de toque sem cursor, de síntese de IB (mouse) e APP
(toque) e de posicionamento nas margens da tela (`MarginFrame`).
A página da Table (`docs/src/pages/table.tsx`) é a referência de board que
documenta dois componentes, dividido em duas páginas, de componente cuja
superfície já vem nele (sem fundo branco em volta) e de ordenação animada
(`table-sort-demo.tsx`).
A página do Data Table (`docs/src/pages/data-table.tsx`) é a referência de
componente que muda de layout pela própria largura (desktop a 900px,
reduzido, e smartphone a 360px), de animação do componente inteiro com alvos
que ele não expõe (`data-table-click-loop.tsx`), de digitação animada
(`data-table-search-demo.tsx`) e de regras que foram do board para o
componente (a navegação some com uma página só).
Os textos e o código ficam em português, como o resto do repositório.

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `docs/src/nav.ts` | Menu. Ligue a página no item: `{ slug, label, page: XPage }` |
| `docs/src/pages/<slug>.tsx` | A página: `DocPage` + `DocTopic`s, só textos e ligações |
| `docs/src/pages/<slug>-accessibility.tsx` | Dados da aba Acessibilidade |
| `docs/src/examples/<slug>-anatomy.tsx` | Exemplo da Anatomia |
| `docs/src/examples/<slug>-variants.tsx` | Exemplos das propriedades (Estados, Tamanhos, Estilo...) |
| `docs/src/examples/<slug>-guidelines.tsx` | Exemplos de Fazer / Cuidado / Não fazer |
| `docs/src/examples/<slug>-content.tsx` | Conteúdo comum dos exemplos da página (dados e o componente já preenchido, como `ProjectCard` em `card-content.tsx`), quando ele se repete entre os arquivos |
| `docs/src/examples/<slug>-<regra>-demo.tsx` | Uma animação em JavaScript (estado, medidas e loop), quando ela passa de algumas linhas: `chip-menu-demo.tsx`, `chip-overflow-demo.tsx` |
| `docs/src/layout/cursor.tsx` | `Cursor`: a mão apontando do Figma (Cursors / Link & Status, `assets/cursor-pointer.svg`), o cursor dos cliques, em animações e áreas de interação. `TouchPoint`: o ponto de toque, o cursor dos gestos de rolagem e de arrastar no celular e do toque simples quando a regra é o toque (Tooltip). `GrabCursor`: a mão aberta e fechada (Cursors / Drag n Drop, `assets/cursor-grab.svg` e `cursor-grabbing.svg`), o cursor de todo arraste no desktop |
| `docs/src/layout/motion.ts` | `wait` (a espera cancelável entre os passos), `useSequence` (um loop de passos `[ms, função]`, para animações que só trocam estados) e `usePrefersReducedMotion`, das animações em JavaScript |
| `docs/src/layout/swipe-loop.tsx` | `SwipeLoop`: a tela de 360px com o gesto de rolagem horizontal em loop sobre a linha real do componente (Chip, Tabs e Tile) |
| `docs/src/layout/static-toast.tsx` | `StaticToast`: o Toast parado (a página do Toast, Modal ou Toast?) ou o resultado de uma ação numa animação (Tile, Toggle Switch) |
| `docs/src/assets/frame-width.svg` | A moldura do contêiner pai (.Frame Width do Figma), para exemplos de largura |
| `docs/src/layout/doc.tsx` | Peças da página: `DocPage`, `DocTopic`, `DocRow`, `Example`, `RowLabel`, `GuidanceLabel`, `BulletList`, `TermList`, `AnnotationNumber`, `AnnotationLabel` |
| `docs/src/layout/schematic.tsx` | `StaticTooltip` (com `side` e `align`), `TooltipBox` (só a caixa com o pointer, sem trigger), `PartTip` e `LabelTip` (o Tooltip parado sobre uma parte medida do componente), anotações (`WidthMeasurement`, `MarginFrame`, `AnnotationArrow`) e esqueletos (`MiniPage`, `MiniChrome`, `MiniScreen`, `MiniButton`, `MiniModal`, `MiniAlert`, `MiniToast`) |
| `docs/src/layout/anatomy-pointer.tsx` | `AnatomyDiagram` com marcadores que medem as partes reais |
| `docs/src/layout/anatomy-callouts.tsx` | `AnatomyCallouts`: marcadores com linhas variáveis, áreas e números alinhados |
| `docs/src/layout/tap-areas.tsx` | `TapAreas`: áreas de interação em roxo medidas sobre as partes reais, com a mão do `Cursor` tocando cada uma (ou a de arrastar, com `grab`) |
| `docs/src/layout/fit-width.tsx` | `FitWidth`: reduz na proporção só uma parte do box (cada Carousel da Responsividade), deixando títulos e anotações no tamanho real |
| `docs/src/layout/overlays.tsx` | `Scaled` (redução fixa na escala do board), `StaticModal` (cópia parada do Modal) e `Overlay`, dos exemplos com overlays |
| `docs/src/layout/scroll-loop.ts` | `useScrollLoop`: rola um elemento real até o fim e de volta ao topo, em loop (Drawer e Modal). `scrollElement`: uma rolagem só, para um loop com outros passos (o carregamento do Pagination) |
| `docs/src/examples/paged-selection.tsx` | `usePagedSelection`: o loop da seleção entre páginas (List Item e Pagination) |
| `docs/src/layout/fit.ts` | `screenScale`: desfaz a redução proporcional do `Example` em medidas da tela |
| `docs/src/layout/forced-states.ts` | `useForcedStates` para mostrar Hover/Pressed/Focus fixos, também em telas de toque |
| `docs/src/layout/accessibility.tsx` | `AccessibilityDoc`, `Code` e os tipos `Principle`/`Criterion` |
| `docs/src/index.css` | Animações dos exemplos (keyframes) |
| `components/ui/*.tsx` | Os componentes reais do DS, importados como `@/components/ui/<nome>` |
| `styles/tokens.css` | Tokens: consulte aqui antes de usar qualquer cor, raio ou espaço |

Se uma peça só existe dentro de `button-guidelines.tsx` (como `StaticModal`,
`DemoMenu`) e o novo componente também precisa dela, mova-a para
`docs/src/layout/` e importe dos dois lugares, em vez de copiar. Vale
também entre páginas da mesma família: não importe de um
`<slug>-content.tsx` de outra página uma peça que não é daquele
componente. No Input Text, o `LabelTip` (o Tooltip parado sobre o Icon
Help, que era do Input Area) foi para `layout/schematic.tsx`, e o
`Scenario` (o título roxo do cenário), para `layout/doc.tsx`; o Input
Area e o Input Select passaram a importar de lá. Conteúdo do componente
(o `Field` preenchido, os dados) continua no `<slug>-content.tsx`, e um
exemplo inteiro de comparação pode ser importado da página irmã.

## Fluxo

1. **Fonte dos textos.** Os textos vêm do Figma (arquivo
   "[S0L] Design System Documentação", board de rascunho das docs), do Notion
   ou do que a pessoa colar. Copie literalmente, na ordem do board. Quando o
   texto e o exemplo divergirem, siga o exemplo e deixe um comentário
   explicando (veja os comentários "Não está no board de texto do Figma" no
   Button). Texto que não está em nenhuma fonte (uma parte nova da anatomia,
   um estado) você escreve a partir do componente, **mostra para a pessoa e
   espera aprovação**, e deixa um comentário dizendo que foi escrito e
   aprovado.
   - **Duas fontes (ex.: Notion WEB e APP): sintetize primeiro, construa
     depois.** Quando pedirem para começar pela síntese, entregue só o texto
     (um por tópico, na ordem da fonte) e espere aprovação antes de criar
     arquivos. Marque o que você escreveu com "(proposto)" e liste no fim as
     decisões que são da pessoa.
   - **Confira o texto contra o componente** (`components/ui/<nome>.tsx`),
     também com uma fonte só. **Em conflito, o componente sempre vence**,
     sem perguntar:
     - variantes que a fonte cita e o componente não tem saem (o Neutral do
       Alert, o XX-Large do Avatar, o Disabled do Badge). Quando o
       componente não tem a prop inteira (o Input Number tem um tamanho
       só; o board tem Small e Medium), o tópico dela sai, e as regras
       de outros tópicos que dependem dela ficam só com o valor do
       tamanho que o componente tem: o mínimo do Small (132px), cujo
       campo de 40px com a label fora é o do DS; os 180px do Medium e a
       fórmula "1,5x a altura do campo" saíram;
     - partes, variantes e props que o componente tem e a fonte não cita
       entram (o Info do Alert e do Badge, o Search do Bottom Sheet);
     - valores seguem o componente (a altura máxima do Bottom Sheet é 85%,
       não os 80% do texto);
     - os nomes seguem as props ("cor Brand", "direção Stacked", "Selection
       Single" e não "Selection Simple"), também dentro das regras.
     Um comentário no código registra cada diferença da fonte, e a resposta
     lista todas, para a pessoa saber o que mudou.
   - **Vale também para texto já aprovado.** Se, ao montar os exemplos, o
     componente desmentir um texto aprovado (o ícone de tendência do Card
     só tem alta e queda, não "estabilidade"), corrija o texto pelo
     componente, comente e diga na resposta.
   - **Texto que falta** (uma parte ou variante que entrou pelo componente,
     um item só com o nome, como o Neutral do Badge) você propõe e mostra
     para aprovação antes de usar, de preferência com a prévia do texto na
     própria pergunta. A posição do item novo na lista segue a ordem do
     componente (o Search entre o Header e o Body). Só o texto é pergunta;
     se o item entra, não.
   - **Regra que o componente não aplica sozinho** (o Breadcrumb não
     limita os itens a 200px nem trunca; a lista quebra linha): o texto da
     regra fica como está, e o exemplo aplica a regra por classes, como
     quem usa o componente faria (`max-w-50` e `truncate`). Comente isso
     no código e diga na resposta, como algo a revisar no componente.
     Quando a pessoa pede para levar a regra ao componente, veja "Regras
     de uso no componente" em "Correção no componente e na
     documentação".
   - **Erros de gramática** na fonte ("Não omite") são corrigidos sem
     perguntar; registre num comentário e diga na resposta.
   - **Erros de digitação** no nome de uma variante ("Sucess") são
     corrigidos para o nome da prop, sem perguntar; diga na resposta.
   - **Nome de componente no meio do texto começa com maiúscula**, como
     nome próprio: Breadcrumb, Button, Bottom Sheet, Tooltip, Date Picker,
     inclusive no plural ("Breadcrumbs", "Modais"). Vale para os textos da
     página e para os `label` dos exemplos, mesmo quando a fonte escreve em
     minúscula; corrija sem perguntar. Não vale para:
     - palavras em português que não são o nome ("botão", "menu
       flutuante");
     - partes de um componente que não são componentes do DS (header,
       footer, item, ícone);
     - texto que é conteúdo do exemplo ("Copiar link") e valores de props
       (`variant="divider"`);
     - um link de um Breadcrumb, que é um item dele e não o Link do DS.
   - **Componente com o nome no plural** (as Tabs): "Tabs" é só o
     componente. Os itens são "aba" e "abas", mesmo quando a fonte escreve
     "tab" ou "tabs". Um nível dele leva o nome da prop ("Tabs Secondary",
     não "tabs secundárias").
   - **Nas listas de termos (`TermList`), o texto depois dos dois-pontos
     sempre começa com maiúscula**: na Anatomia ("Item: Conteúdo
     exibido", não "Item: conteúdo exibido") e nas propriedades
     ("Accent: Cor padrão." nas Cores do Avatar), mesmo quando a fonte
     escreve em minúscula (o board do Carousel). Corrija sem perguntar e
     registre no comentário de diferenças da página.
   - **Erros de cópia nas fontes** (um Não fazer que repete o de outro
     tópico) não são copiados: proponha um texto e diga de onde veio o
     engano. Vale também para frases copiadas de outro componente (no
     Input Area, o Clear Button "removendo a(s) opção(ões)
     selecionada(s)" e "orientações essenciais à seleção correta", do
     Select): proponha na síntese, com a frase pelo componente ("removendo
     o texto inserido", "ao preenchimento correto"). Não troque sem
     perguntar.
   - **Os exemplos de um bloco mostram a mesma regra duas vezes** e a
     outra fica sem exemplo (os dois Não fazer de "Icon Help ou Text
     Help?" repetiam a mensagem no Tooltip e no Text Help): um dos
     cenários passa a mostrar a regra que faltava (a contagem de
     caracteres só no Tooltip). Comente e diga na resposta.
   - **Uma regra do texto não aparece em nenhum exemplo do board** (no
     List Item, o botão desabilitado quando a ação não vale para uma
     linha, a seleção preservada entre páginas e a navegação simples com
     a seta): mostre-a no Fazer, no mesmo cenário quando couber (o
     Compartilhar desabilitado na terceira linha) ou num cenário próprio.
     Comente e diga na resposta.
     Vale também para o Não fazer: na Progress Bar, a lista vertical com
     larguras diferentes e a barra sem valor ganharam cenários próprios,
     com título roxo. Faça isso sem perguntar (confirmado pela pessoa) e
     diga na resposta qual exemplo foi criado, para ela poder tirá-lo.
     - **A pessoa tira a regra** (o "Não esconda abas sem alternativa de
       acesso" das Tabs, o "Não alterne a ordem entre telas similares" da
       Timeline): saem o texto, o cenário, as peças que só ele usava e a
       parte dele no `label`, e um comentário registra a retirada. Se
       sobrar um cenário só no box, o título roxo dele sai também. Diga
       na resposta se a regra continua no board.
   - **O board chama de padrão o que não é o padrão da prop** (a label
     da Progress Bar "lateral (mais comum)", com `labelPosition="top"` no
     componente): proponha o texto reescrito pelo componente ("acima
     (padrão), abaixo ou na lateral (quando há mais espaço
     horizontal)").
     No Tile, a pessoa preferiu mudar o padrão do componente (de Small
     para Medium) e manter o texto: ofereça as duas saídas. Se o padrão
     mudar, procure no projeto quem usa o componente sem a prop e diga na
     resposta que esses usos mudam.
   - **Uma prop sem tópico na fonte** (a `direction` do Alert) entra como
     tópico próprio de propriedade, pela mesma regra; o texto dele é
     proposto para aprovação.
     - **Exceção: a prop só serve a um caso que já tem tópico** (o
       `alert` do Modal, que impede fechar com um clique fora, no "Modal
       destrutivo"): entra como mais uma regra no Fazer desse tópico, com
       o texto também aprovado. Decisão da pessoa.
     - **Vale mesmo quando um tópico de regras já mostra os valores.** O
       Tooltip é a exceção: a pessoa tirou Posição e Alinhamento
       (`side` e `align`), já vistos no Posicionamento, mas manteve a
       regra para os próximos componentes. Não tire o tópico por conta
       própria.
     - **Um tópico da fonte que junta duas props** (o "Estilo" do Toast)
       vira um tópico por prop, com os nomes do componente (Cor e
       Decoração).
   - Texto que a pessoa revisar depois da síntese fica como ela escreveu,
     com um comentário dizendo que difere da fonte. Isso vale também para
     o que você tinha corrigido: no Drawer, a pessoa reescreveu o Não fazer
     com "ao invés do Drawer", depois de a correção para "em vez do" ter
     entrado; ficou o texto dela, e a correção saiu do comentário de
     diferenças.
   - **Regras no imperativo**, na 3ª pessoa ("Não use", "Permita",
     "Mantenha"), como nas outras páginas, mesmo quando a fonte escreve no
     infinitivo ("Não permitir", "Não esconder"). No Drawer, a pessoa
     reescreveu os Não fazer de Altura e rolagem assim. Corrija sem
     perguntar e registre no comentário de diferenças.
   - **Uma regra da fonte que o componente contradiz** (o board do Card
     proibia botões num Card clicável, e o componente foi feito para
     aceitá-los) é decisão da pessoa: mostre o conflito na síntese, com as
     saídas possíveis. No Card, a proibição virou um Cuidado e a diferença
     entre os modos ganhou um tópico próprio ("Modo de interação").
     Vale também para o **padrão de uma prop** que quebra a regra (o
     placeholder padrão do Input Search é "Buscar", e o board proíbe
     placeholders genéricos "como Buscar"): pergunte se a regra fica, se
     o padrão muda ou se a regra vira Cuidado. No Input Text, o componente
     ficou como estava, a proibição virou Cuidado ("Evite placeholders
     genéricos ou vagos, como "Buscar".") e o exemplo do Cuidado é o
     próprio padrão (`<InputSearch />` sem `placeholder`). Diga na
     resposta como algo a revisar no componente.
     No Stepper, o board mandava rolar na horizontal, e o componente
     orienta trocar de tipo: a pessoa escolheu a orientação do componente,
     e o texto do Fazer foi reescrito.
   - **Regra que o componente já garante** (a ordem e as cores do Chart
     Bar, uma cor por linha e um Node ativo por vez no Chart Line): o
     texto da regra fica, e o Não fazer é montado à mão com as peças reais
     (veja "Não fazer que o componente impede" em
     `references/examples.md`). Se não há como montar (o Chart Line tem
     um eixo Y só, então "escalas diferentes" não tem exemplo), a regra
     fica só no texto; diga isso na síntese. Pergunte na síntese se a
     pessoa prefere tirar a regra: nos gráficos, ela escolheu manter.
   - **Regra que o componente contradiz no detalhe** (o centro do Chart
     Donut nunca quebra linha, corta; o total central é abreviado): proponha
     o texto reescrito pelo componente na síntese, com a recomendação, e as
     saídas possíveis quando houver mais de uma (aceitar a abreviação ou
     pedir o valor completo).
   - **Nome de parte que é outro componente do DS** (o "Tooltip" do Chart
     Line é o overlay do componente, não o Tooltip do DS): decisão da
     pessoa. Nos gráficos, ficou o nome do board, como parte do
     componente, com um comentário no código dizendo que não é o
     componente do DS.
   - **O título de um cenário e o nome da camada divergem** no board
     (o texto "Linha com múltiplas cores" numa camada "Mais de 4 linhas",
     num exemplo de seis linhas): siga o que o exemplo mostra, comente e
     diga na resposta.
   - **O rótulo e o box divergem** (um bloco chamado "Não fazer" num box
     de Cuidado): siga o tipo do box e diga na resposta.
   - **Texto de estado que contradiz o exemplo** (o board do Checkbox
     dizia "Default: item não selecionado", mas o Default aparece também
     marcado): proponha um texto que valha para todas as colunas ("Item
     disponível para interação."). No Input Select, o "Campo pronto
     para interação, sem seleção." do Default, com o exemplo preenchido,
     virou "Campo pronto para interação." (aprovado).
   - **Um valor que o componente tem e o board não mostra** (o
     Indeterminate do Checkbox, com o Inactive e o Active do board) entra
     como **coluna** da grade de Estados, e um estado novo (Error) entra
     como **linha**, com o texto proposto.
   - **Medida do board que o componente não tem** (os 40px da área de
     seleção do Checkbox, que no componente tinha 24px): pergunte na síntese
     se o exemplo mostra a medida real ou aplica a do board por classe.
     No Checkbox, a pessoa escolheu aplicar por classe (`py-2`), com as
     cotas do board; diga na resposta como algo a revisar no componente.
     Depois, os 40px foram para o componente, também no Radio Button e no
     Toggle Switch (veja "Área de interação maior que o desenho"): se um
     componente irmão já tem a medida, recomende levá-la ao componente.
     No Date Picker, a pessoa escolheu a medida real (o offset de 4px do
     Popover contra os 12px do board) e depois mandou mudar o componente
     para 12px: aí a medida muda no componente (só nele, não no Popover
     compartilhado) e em todos os exemplos, cotas e textos da página.
     No Empty State, a máxima do IB (480px) perdeu para a do componente
     (360px, `max-w-90`), e a mínima das duas fontes (180px), que o
     componente não tem, foi aplicada por classe (`w-45`) no exemplo.
     No Input Area, a pessoa mandou levar as duas ao componente: a
     mínima de 140px (`min-w-35` na raiz) e a altura automática até
     152px, com rolagem depois (veja "Regras de uso no componente").
     No Input Select, as fontes divergiam (o IB dizia "2x a altura do
     campo", 80px no Small; o APP e as cotas dos dois, 96px), e a pessoa
     escolheu 96px no componente (`min-w-24`). Diga na pergunta o que não
     cabe na largura mínima (o Button Clear com o valor "10"): o exemplo
     do mínimo fica sem a parte (`clearable={false}`), como no board.
     No Input Text, o board dava uma fórmula ("1,5x a altura do campo",
     60px no Small e 84px no Large): com um tamanho só no DS, foi ao
     componente o valor do tamanho que ele tem (`min-w-15`), a cota do
     outro saiu, e o texto ficou "Mínima: 1,5x a altura do campo (60px)."
     A conta vai no JSDoc do `className` ("1.5x the 40px field"). O
     mínimo vale também para as variantes feitas sobre o componente (o
     Input Search e o Input Password): diga isso na resposta.
   - **Partes opcionais seguem os toggles do componente** (o Show Title do
     Empty State): as fontes diziam Title obrigatório e Description
     opcional, e o componente tem o contrário. Marque "(opcional)" pelo
     componente, sem perguntar, e diga na síntese.
   - **O texto e a cota do board divergem** (o texto diz "Largura mínima:
     180px" e a cota do exemplo diz "Mín: 240px", no APP do Empty State):
     siga o texto, comente e diga na resposta que o board precisa ser
     corrigido.
   - **Duas fontes com frases parecidas no mesmo bloco** ("Mantenha o
     conteúdo centralizado", do APP, e "Centralize o conteúdo em áreas
     amplas e vazias", do IB): fica a da fonte principal (a primeira que a
     pessoa mandou); as regras que só a outra tem entram marcadas na
     síntese ("do IB"). Não junte as duas numa frase nova sem aprovação.
     - **Uma permite e a outra proíbe** (a rolagem interna do Modal é
       Cuidado no IB e Não fazer no APP): é decisão da pessoa. Mostre as
       duas e recomende a que combina com o componente. No Modal, ficou o
       Cuidado, porque o Body já rola sozinho, e a proibição saiu.
     - **Quando a fonte principal erra e a outra não** (no Input Select,
       o Não fazer do IB repetia a regra do Text Help e não tinha a do
       Value; "mensagens genéricas como sem contexto"; "Não omita label
       quando o campo estiver preenchido"), fica o texto da outra fonte,
       marcado na síntese ("do APP") e comentado na página.
     - **Uma manda fazer o que a outra proíbe** (no Stepper, o IB dá 2
       linhas à label e o APP proíbe labels que quebrem): a permissão, com
       o limite, vai para o Fazer, e a proibição vira Cuidado. Pergunte.
     - **Cada fonte documenta um tipo diferente** (o Stepper: o
       Horizontal no IB, o Vertical e o Simple no APP): a página junta os
       dois, pelos nomes das props. Um nome igual para tipos diferentes (o
       "Horizontal" do APP é o Simple) leva o texto para o tipo certo, e o
       que ficou sem texto é proposto.
     - **Um tópico ou uma regra só numa das fontes** (Nível e Aninhamento
       das Tabs, só no IB) entra, e a resposta diz de qual fonte veio.
     - **Cada fonte fala de um tipo de tela** (no Tooltip, o IB trata de
       hover e foco, e o APP, de toque): o tópico junta os dois, e cada
       regra diz onde vale quando não vale em todas as telas ("Em telas
       sem mouse, exiba…", "Em telas com mouse, não exija clique…"). O
       que o componente faz em cada tela é decisão da pessoa; pergunte
       antes, porque muda o componente e o texto.
   - **Duas regras da fonte que se contradizem num caso** (o Fazer do
     Input Select prefere o Radio Button "até três opções", e o Cuidado
     evita o Input Select "para menos de três": com três, divergem):
     proponha alinhar uma à outra na síntese, com a recomendação. No
     Input Select, o Cuidado passou a dizer "até três opções".
   - **Nome do board que é outro componente do DS** ("Menu" no board é o
     Dropdown do DS; "Radio" é o Radio Button): use o nome do componente
     no título e no texto, sem perguntar, e diga na resposta. Um par que
     é um componente e a lista dele ("Input Select/Dropdown") fica só com
     o componente ("Input Number ou Input Select?"); no Input Number, a
     pessoa aprovou. Uma variante do Button que o board trata como
     componente ("Icon Buttons") fica "Buttons Icon Only".
   - **Variante dos exemplos pedida pela pessoa** ("use o Medium em vez do
     Large"): vale para todos os exemplos da página, inclusive os que
     vêm de outra página; o exemplo compartilhado ganha uma prop
     (`donutSize` em `BarOrDonutDoExample`), e a página de origem continua
     como estava.
   - **Prop que muda o comportamento** (o `clickable` do Card, da List
     Item) merece um tópico próprio que explique os modos, antes dos
     Estados, quando os estados dependem dele ("Hover, Pressed e Focus só
     aparecem no modo Clicável"). O texto parte do já aprovado na página
     irmã (o do Card, adaptado para o List Item), e a pessoa aprova.
   - **Textos que faltam são perguntados juntos, antes de montar a
     página:** uma pergunta por assunto (o estado Hover, o tópico Modo de
     interação, as Cores do Ribbon), cada uma com a prévia do texto e do
     lugar dele na lista.
   - **A regra nomeia a parte, não o componente inteiro.** "Não use a
     Pagination quando só há uma página" contradizia o exemplo, que mantém a
     contagem; virou "Não exiba a navegação entre páginas…". Confira se o
     Fazer ainda mostra algo que o Não fazer proíbe pelo nome.
   - **Board que documenta dois componentes** (a Table e o Data Table): uma
     página para cada um, e cada tópico fica na do componente dele. A
     comparação entre os dois aparece nas duas, com o texto num arquivo só
     (`pages/table-or-data-table.tsx`) e o mesmo exemplo.
   - **Regra enviada numa imagem de outra marca**: use os textos (no
     imperativo) e os cenários dela, com os dados da página. Um número da
     imagem que contradiz o título ("1 a 10 de 100 itens" em "≤ 10 linhas")
     segue o exemplo real; comente e diga na resposta.
   - **Regras que a pessoa manda no meio do trabalho** ("adicione a regra:
     …") entram literalmente, na lista do bloco indicado, com um comentário
     "Regra enviada pela pessoa". Se o exemplo do bloco deixar de mostrar a
     regra nova, ajuste o exemplo também (no Bottom Sheet, a regra dos
     subitens trocou dois Bottom Sheets por um que recarrega o conteúdo).
2. **Leia o Figma antes de desenhar.** Carregue a skill
   `figma:figma-design-to-code`, depois `get_metadata` (medidas e hierarquia)
   e `get_design_context` (cores e estilos) no nó indicado. Traduza tudo para
   tokens do DS; nunca use as URLs de assets do Figma como fonte em tempo de
   execução: baixe o asset para `docs/src/assets/` (como o cursor). Uma cor
   do Figma que não é token (o roxo de anotação `#9747FF`) fica como valor
   arbitrário com um comentário dizendo que não é token. Se o nó vier vazio,
   chame de novo antes de concluir que não há nada; persistindo, peça o link
   do frame.
   - **Sem link do board do componente**, monte os exemplos a partir do
     componente real e dos padrões desta skill, diga isso na resposta e peça
     o link. Não tente adivinhar nós no arquivo.
   - Um link para uma **seção** devolve só metadados: chame
     `get_design_context` em cada `.Example Do` / `.Example Don't` (ou nos
     nós filhos) para ter o código e a imagem.
   - **"Ajuste conforme o Figma" quer dizer ler de novo**: o board muda entre
     um pedido e outro. Releia os nós a cada pedido, compare com o que está
     no código e liste o que mudou. Siga o Figma mesmo quando ele desfizer um
     ajuste pedido antes na conversa, mas avise a pessoa disso.
   - **Muitas páginas de documentação numa seção** (as 9 do Empty State
     em dois arquivos): o `get_metadata` da seção já traz os textos do IB
     nos nomes das camadas. Para o resto, o `get_design_context` de uma
     página dá o código de referência, e o `get_screenshot` das outras
     basta para ler os textos, gastando bem menos contexto.
   - Quando a imagem do Figma e os dados do nó divergirem (uma legenda que
     aparece menor na captura), siga os dados e avise.
   - O texto que está dentro dos exemplos do Figma (mensagens, legendas das
     cotas) é copiado literalmente, salvo quando for de um negócio
     específico (veja "Conteúdo genérico" abaixo).
   - **Board de outro arquivo ou outra marca** (o "Documentações DS APP
     (Rascunho)", da BMP, no Badge): use os textos e os cenários do board,
     mas com os componentes e as medidas do DS (as Tabs do DS têm 48px, não
     os 40px do board). Diga na resposta o que ficou diferente por isso.
   - Um item do board sem equivalente no componente (o exemplo de abertura
     com todas as cores, a página "Intro") não vira tópico: o `DocPage` já
     tem título e descrição.
3. **Monte a página** (estrutura abaixo) e os exemplos
   (veja `references/examples.md`).
4. **Monte a aba Acessibilidade** (veja `references/accessibility.md`).
   Sem o documento de acessibilidade do componente, não passe
   `accessibility` ao `DocPage` (a aba fica "em construção") e diga isso na
   resposta.
5. **Verifique** (seção final). Não faça commit a menos que peçam.

## Correção no componente e na documentação

Quando a pessoa corrige o componente no Figma (o Hover que faltava no Card
e na List Item: antes o Pressed fazia o papel dos dois) e pede para
replicar no código e na documentação:

1. Leia o nó do componente no arquivo do DS (`get_metadata` para ver as
   variantes, `get_design_context` nas variantes novas) e anote os tokens
   de cada estado (Hover = Background/Hover, Pressed = Background/Pressed).
2. Mude só o que o Figma mudou no `components/ui/<nome>.tsx`, com os
   tokens do DS, e atualize o comentário do topo (a lista de estados) e o
   JSDoc das props que descrevem o comportamento. Variantes que o Figma
   não tem continuam sem (a List Item Discreet segue sem Hover e Pressed).
3. Procure o texto antigo nas stories (`stories/components/<nome>.stories.tsx`,
   as descrições dos controles) e na documentação (`grep` pelo nome do
   estado em `docs/src`) e corrija tudo o que ficou errado.
4. Na página: o estado novo entra no texto e no exemplo, na ordem do
   Figma, com a numeração refeita; as frases que diziam o contrário saem.
   O texto do estado novo é escrito por você: mostre-o na resposta para a
   pessoa revisar, com um comentário no código dizendo de onde veio.
5. Meça no site (`getComputedStyle`, com `data-force-hover` /
   `data-pressed` aplicados no elemento) e compare com o Figma. Uma
   variante sem exemplo em nenhuma página é conferida pela regra no CSS
   carregado.
6. Diga na resposta se outro componente tem o mesmo problema (o Card e a
   List Item têm o mesmo padrão de Pressed) e se o board da documentação
   também precisa ser atualizado.

**Defeito visto ao documentar** (o Carousel cortava a sombra dos Cards):
corrija no componente, não no exemplo, quando a pessoa pedir. Antes de
mudar, leia como a biblioteca por trás mede o layout (o Embla mede a
faixa dos itens, não o viewport, então um padding no viewport não mexe
nas posições). Prefira soluções que não mudam o layout (`-m-2 p-2` no
elemento que recorta dá 8px de folga para sombras e contornos de foco),
explique a causa num comentário no componente e meça no site que o
tamanho, o alinhamento depois de navegar e os outros exemplos da página
ficaram iguais. Se rodar `npm run guidelines` e os arquivos mudarem só
por quebra de linha (CRLF), descarte essas mudanças.

**Regra de medida que a interação libera** (o Input Area cresce até
152px e rola; o Resize Handle deixa abrir mais): o limite fica no
componente (`max-h-[150px]` no `<textarea>`, 152px com a borda) e sai
quando a pessoa pega o canto (`onPointerDown` nos 16px do canto, com um
estado `resized`). Antes de tirar o limite, fixe a altura atual
(`style.height`), senão o texto longo abre de uma vez antes do arraste.
Teste no Storybook com um arraste de verdade (`left_click_drag` no
canto): a altura passa do limite e o `max-height` vira `none`. A story
do texto longo passa a descrever o limite.

**Regras de uso no componente** ("revise o componente com base nas
regras que ainda não estão aplicadas", no Chip): a largura máxima, a
rolagem e a seleção do Chip Group passaram do exemplo para o componente.
- A regra vira prop com o padrão da regra (`overflow="scroll"`), e as
  combinações que a regra proíbe deixam de existir na API (`allLabel` só
  com `selection="single"`, `clearable` só com `"multiple"`).
  Atualize o comentário do topo, o JSDoc e a story (controles que somem
  quando não têm efeito).
- Nos exemplos, tire as classes que aplicavam a regra à mão e monte os
  Não fazer que o componente passou a impedir com as peças fora da API
  (um grupo sem `selection`, `w-full` num Chip fora do grupo).
- **Largura máxima em porcentagem** (`max-w-[75%]`) não vai no item:
  num pai que se ajusta ao conteúdo (`w-max`, `absolute`, um
  `inline-flex` em volta), os 75% são calculados sobre a largura do
  próprio item, que trunca sem motivo (o "Período" da Anatomia do Chip).
  Ponha o limite nos filhos do contêiner de largura conhecida
  (`*:max-w-[75%]` na linha do Chip Group) e `max-w-full` no item.
  Um embrulho com `display: contents` não recebe o limite: nos exemplos,
  use `Fragment`.
- Diga na resposta o que muda para quem já usa o componente (o padrão
  passou de quebra de linha para rolagem) e o que o Figma do DS precisa
  acompanhar.
- **Itens "a revisar no componente"** que a pessoa manda resolver (o campo
  único para o intervalo e o Chip como trigger do Date Picker): pergunte,
  item a item, como resolver, com as saídas possíveis (uma prop, um
  componente novo, deixar como está) e uma prévia da API. No Date Picker,
  viraram `singleField` (no Range) e `trigger` (um elemento qualquer que
  abre o painel; mostrar a data nele fica com quem usa). Os exemplos que
  montavam a regra à mão passam a usar a prop, e as stories ganham uma
  história para cada uma.
- **Regra de layout responsivo** (os dois meses do Range sempre lado a
  lado e um só quando não cabem): o componente aplica a regra sozinho
  (`fitScreen`, ligado por padrão) e ganha uma prop para desligá-la.
  Nos exemplos, desligue (`fitScreen={false}`): o `Example` reduz o
  componente inteiro na proporção, e a página mostra sempre o mesmo
  desenho em qualquer tela. A regra ganha uma frase no tópico, aprovada
  pela pessoa.
- **Medida do board diferente do componente** (o Dropdown: offset de 12px
  contra 4px, largura de 160px a 400px contra mínimo de 268px, altura
  máxima de 320px contra o espaço disponível): pergunte uma a uma, com as
  saídas (mudar o componente, aplicar por classe só no exemplo, tirar da
  documentação). No Dropdown, o offset e o mínimo foram para o componente,
  o máximo saiu da documentação e a altura ficou por classe no exemplo.
  - Um offset novo vale também para o componente que usa a mesma lista
    (o Input Select, cuja lista é o Dropdown). Diga isso na resposta.
  - Uma regra que sai da documentação sai do texto, das cotas e dos dois
    exemplos; o Não fazer que dizia "maior ou menor" passa a falar só do
    que sobrou ("Não use a largura menor do que o mínimo recomendado").
  - As cópias paradas usam a superfície do componente: um mínimo novo
    (`min-w-40`) vale nelas, e o Não fazer abaixo do mínimo precisa de
    `min-w-0`.
- **Comportamento que depende de outra parte** (a seleção única fecha ao
  clicar, salvo com o botão "Aplicar" no footer): um contexto da parte que
  decide (`DropdownFooterContext`, dado pelo `DropdownContent`) e o padrão
  da prop calculado nele (`closeOnClick ?? !hasFooter`), no desktop e no
  mobile. Quem passa a prop continua mandando.
- **Estado que o board desenha e o item não tem** (o "Selecionar todos"
  indeterminado): uma prop no item (`indeterminate`), com o desenho do
  componente irmão (o traço do Checkbox) e `aria-checked="mixed"`. No
  Base UI, as props de quem usa vêm depois das internas: o `aria-checked`
  passado sobrescreve o do item.
- **Estado que o board desenha e o componente não tem** (o Hover do
  Input OTP): pergunte na síntese se ele vai ao componente ou sai da
  página. No Input OTP, foi ao componente, com o token do DS
  (Background/Hover) e o estado lido da biblioteca (`isHovering` do
  `input-otp`, só sem foco). Quando o elemento que recebe o mouse cobre
  as partes (o `<input>` escondido sobre todos os itens), o hover é do
  componente inteiro, não de cada parte; diga isso no comentário do
  topo.
  - **Sem desenho próprio** (o Hover do Slider no IB, igual ao Default e
    ausente no APP): recomende tirar da página. Foi a escolha da pessoa.
  - **O estado muda o comportamento** (o Disabled do Stepper): no
    componente, além das cores, o item não responde (a etapa não abre), e
    o texto para leitor de tela ganha o estado ("indisponível"). Se a
    pessoa mandar o nó do Figma, siga os tokens dele. Teste com um clique
    de verdade no Storybook.
- **Parte opcional que o board desenha e o componente não tem** (o Badge do
  Tile, só no APP): pergunte na síntese se vai ao componente ou sai da
  Anatomia. Indo, vira uma prop opcional (`badge`), feita com o componente
  do DS (`Badge`), com `data-slot` próprio, controle e história no
  Storybook. **Peça o nó do componente no arquivo do DS antes de
  posicionar:** o board da documentação não mostra todos os tamanhos e
  estados. No Tile, o Figma do DS mudou a distância do canto (4px para
  dentro no Medium e no Large, 8px para fora no Small) e tirou o Badge do
  Disabled. Meça a posição em cada tamanho, também com um valor longo
  ("99+").
- **Truncagem com o texto completo** (o nome do arquivo do File Item,
  numa linha; label e description em até 2 linhas): `line-clamp-2` e `wrap-break-word` no texto, e o `title` posto
  no `pointerenter` só quando trunca (`scrollHeight > clientHeight`), como
  a label do Chip faz com a largura (`scrollWidth > clientWidth` numa
  linha só). O exemplo pode desenhar o `StaticTooltip` no lugar do
  tooltip do navegador; diga isso no comentário.
  - **A regra proíbe quebrar palavras** (a label do Tile): `line-clamp-2
    text-ellipsis` sem `wrap-break-word`, e o `title` testa a altura
    **e** a largura, porque uma palavra só pode não caber na linha. Teste
    no Storybook com label curta, de 2 linhas, de mais de 2 e com uma
    palavra maior que o espaço.
  - **Confira se palavras comuns cabem** no limite: com 56px, o Tile Small
    cortava "Documentos", e a largura da label foi a 80px. Uma medida
    assim, diferente do Figma, é dita na resposta como decisão sua.
  - **Sem largura fixa** (a Tag): `max-w-full` na raiz e `min-w-0 truncate`
    na label, que só corta na largura do contêiner.
- **Quebra só num estado** (o texto de erro do File Item quebra linha; o
  progresso e o tipo e tamanho truncam): a classe muda pelo estado no
  componente (`state === "error" ? "wrap-break-word" : "truncate"`), e a
  story ganha um item com o texto longo nesse estado.
- **Largura máxima no componente** (os 200px da aba das Tabs e da label do
  Stepper Horizontal): `max-w-50` no item, `min-w-0 truncate` (ou
  `line-clamp-2`) no texto e `shrink-0` no ícone e no Badge, para só o texto
  ceder. O `title` segue a regra da truncagem, acima. A story ganha um caso
  com a label longa, com ícone e Badge. No Não fazer, cada regra sai por
  classe (a quebra de linha, a largura acima do máximo). Meça no Storybook a
  largura e o `title`, que só aparece quando trunca, e diga na resposta que
  quem usava itens mais largos vai vê-los cortar.
- **Área de interação maior que o desenho** (os 40px do Toggle Switch): um
  `::before` absoluto que passa 8px da label em cima e embaixo
  (`relative isolate before:absolute before:inset-x-0 before:-inset-y-2
  before:-z-10`), sem mudar o layout. No exemplo, o `TapAreas` marca essa
  área. Teste no Storybook com um clique de verdade fora do desenho e
  confira que o limite está certo (7px responde, 9px não).
- **Interação que depende da tela** (o Tooltip abre no toque só em telas sem
  mouse): o componente decide por `(hover: none)` e pelo tipo do ponteiro
  (`pointerType`), com uma prop para mudar o padrão (`openOnTouch`). Um
  controle com ação própria não muda: o toque só executa a ação. Corrija os
  comentários de outros componentes que diziam o contrário (a `info` da
  Label). Teste toque, toque fora, mouse e teclado, e diga na resposta que o
  toque foi simulado.
- **Margem até a borda da tela** (os 24px do Tooltip): meça a caixa e o
  pointer com o trigger encostado nas duas bordas, no meio e em cada
  `align`, com triggers de 16px, 32px e largos. O `collisionPadding` do
  Base UI sozinho não garante a margem, e um pointer em posição fixa deixa
  de apontar para o trigger quando a caixa desliza. Espere cada overlay
  fechar antes da próxima medida.
- **Largura mínima no componente** (os 280px do Input File, os 140px do
  Input Area, os 132px do Input Number, os 60px do Input Text): `min-w-*` na raiz, junto do `className` de quem usa. O
  Não fazer abaixo do mínimo tira o limite por classe (`min-w-0`), e a
  regra que o componente impede no Não fazer (o nome do arquivo quebrando)
  volta por classe (`[&_[data-slot=file-item-name]]:whitespace-normal`).
  Diga na resposta que quem usava o componente mais estreito vai vê-lo
  crescer, e confira as páginas que já o usam (a Timeline dentro do Drawer). O mínimo pode depender do tipo (no Slider, 160px com um valor e
  200px com um intervalo). O Cuidado que mostra o texto longo tira a
  truncagem por classe (`[&_[data-slot=...]]:line-clamp-none`).
- **Texto que trunca ao lado de um valor que não pode truncar** (as labels
  da Progress Bar): `min-w-0 truncate` no texto, `shrink-0` no valor e
  `gap-3` entre eles. Com uma terceira parte na linha (a barra, em Side), a
  que cede primeiro leva um `shrink` bem maior e o próprio mínimo (`w-60
  min-w-30 shrink-[999] grow`): a barra vai de 240px a 120px, e só depois a
  label trunca. Meça a linha em três larguras, com sobra, justa e apertada.
- **Regra que esconde uma parte** (sem navegação entre páginas com uma página
  só, no `DataTablePagination`): some só o que não serve (setas e botões), e
  ficam a informação (a contagem) e o controle que desfaz a situação (o campo
  de linhas por página). A altura não muda (`min-h-10`). Teste no Storybook a
  ida e a volta pelo próprio controle, e depois procure os exemplos que
  perderam a parte por terem poucos dados (a Anatomia e "Table ou Data
  Table?", com três linhas): dê a eles mais itens.
- **Prop que virou regra fixa** (a direção das ações, sempre da direita para
  a esquerda): a prop e o tipo saem do componente, das stories e da página, e a
  regra vira uma linha no tópico que já trata do assunto ("Ações do Header"),
  não uma seção. Diga na resposta que é uma quebra para quem usa a prop e que
  o Figma precisa acompanhar.
- **Limite de espaço que depende do tamanho** (o Pagination vira Simple
  quando os botões não cabem): calcule o limite pelas medidas de cada
  tamanho (`buttonsWidth`, 352px no Small e 424px no Medium), não um número
  só para todos. Teste 1px abaixo e na medida exata.
- **Controle que não tem para onde ir** (a seta na primeira e na última
  página): `disabled` com `focusableWhenDisabled`, para o foco do teclado
  não se perder. Nas animações, a parte desabilitada não ganha Hover nem
  Pressed (`forced(chave, disabled)`).
- **Seleção que passa de uma página** (o Data Table): o checkbox do
  cabeçalho fica Indeterminate enquanto houver item marcado em qualquer
  página, não só nas linhas visíveis.
- **Modo múltiplo num campo** (o Input Select com `multiple`): o genérico
  do Base UI (`Root.Props<Value, Multiple>`) passa para o componente, o
  valor vira lista (vazio é `[]`, inclusive no Limpar) e os itens leem um
  contexto para trocar a marca (o Checkbox na frente em vez do check no
  fim). O Base UI marca o item com `data-selected=""`, e a variante
  `data-selected` do projeto espera `="true"`: use o seletor de atributo
  (`group-data-[selected]/...`). Teste no Storybook: abrir, marcar, a
  lista seguir aberta, o texto do campo e o Limpar.
- Depois de mexer no componente, **teste no Storybook** (abrir com um
  clique de verdade, `computer` `left_click`: o `click()` do script não
  abre o Menu do Base UI) e meça: a distância até o trigger, a largura, o
  `aria-checked` de cada item e se o popup fecha. Se a porta do Storybook
  estiver com o servidor de outra sessão na mesma pasta, use esse.

## Estrutura da página

```tsx
export function XPage() {
  return (
    <DocPage
      title="X"
      description="Serve para … (para que serve o componente)."
      storyTitle="Components/X"           // title da story em stories/components
      accessibility={<XAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<XAnatomyExample />}>
          <TermList items={[{ term: "Parte", description: "…" }]} />
        </DocRow>
      </DocTopic>

      {/* Um tópico por propriedade: Estados, Tamanhos, Estilo, Nível… */}
      <DocTopic title="Estados">
        <DocRow example={<XStatesExample />}>
          <TermList items={[…]} />          {/* numerada = números do exemplo */}
        </DocRow>
      </DocTopic>

      {/* Regras de uso: uma DocRow por bloco, para alinhar texto e exemplo */}
      <DocTopic title="Nome da regra">
        <DocRow example={<RuleDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList items={["…"]} />
        </DocRow>
        <DocRow example={<RuleDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["…"]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
```

- **A descrição do `DocPage` (o subtítulo) sempre começa com "Serve
  para"**, em todas as páginas, mesmo quando a fonte escreve de outro
  jeito ("Permite inserir…" no board do Input Area virou "Serve para
  inserir…"). Troque só o começo, mantenha o resto do texto da fonte e
  registre no comentário de diferenças da página.
- Ordem dos tópicos: Anatomia → propriedades do componente (só as que ele tem)
  → regras de uso, na ordem do Figma.
- `TermList` é numerada e casa com os `AnnotationNumber` do exemplo: o item 2
  da lista é o "2." do exemplo. Um item sem `description` aparece só com o
  termo, sem os dois-pontos (os Tamanhos do Avatar, o Container do Badge).
  Um parágrafo antes ou depois da lista (uma introdução da fonte) é um `<p>`
  dentro da `DocRow`.
- **Ordem das variantes** segue a fonte; quando a pessoa pedir outra (o
  Neutral do Badge entre Danger e Inverse), reordene o texto **e** o
  exemplo, renumere os dois e deixe um comentário com a ordem original.
- Uma regra pode ter **Fazer, Cuidado e Não fazer**, só os que fizerem
  sentido (não é obrigatório ter Não fazer). `kind="caution"` é o "Cuidado":
  uma alternativa permitida com ressalva (ex.: "apenas um item por vez").
  Ordem: Fazer → Cuidado → Não fazer. Uma regra escrita como "evite ao
  máximo…" (desaconselhada, não proibida) costuma ser Cuidado, não Não
  fazer: no Alert, empilhar vários Alerts virou Cuidado. Na dúvida, pergunte.
  Ao trocar o tipo, mude o `kind` do `GuidanceLabel` e do `Example` e o nome
  do exemplo (`…CautionExample`).
- **Título do tópico específico**: nomeie o que a regra decide ("Expansão de
  itens", "Área de interação"), não um rótulo genérico ("Comportamento").
  Quando o título da fonte for genérico ou puder ser confundido com uma
  prop, proponha outro e comente o nome original no código. No Alert,
  "Empilhamento" virou "Quantidade por bloco" (para não confundir com a
  direção Stacked) e "Uso de ação" virou "Ação". No Bottom Sheet,
  "Comportamento" virou "Animação" (o movimento de abrir e fechar), e a
  regra de não empilhar foi para um tópico próprio, "Sobreposição".
  Nos gráficos, "Comportamento" virou "Ordem, proporção e cor" (Chart Bar e
  Donut) e "Cor e destaque" (Chart Line), e "Valores" virou "Unidade dos
  valores". **Componentes da mesma família usam os mesmos títulos** para as
  mesmas regras: confira a página irmã antes de propor. Os overlays
  (Bottom Sheet, Drawer, Modal) são uma família: a regra de não abrir um
  sobre o outro é "Sobreposição" em todos (o "Empilhamento" do board do
  Drawer foi renomeado a pedido da pessoa). Use o título da página irmã
  sem perguntar e comente o título original.
- **Um bloco por exemplo, título à esquerda.** Quando um tópico tem mais de um
  diagrama ou cenário com regra própria (ex.: Anatomia do Accordion e do
  Content Left), use uma `DocRow` para cada um, com o título em `RowLabel`
  no texto à esquerda (o mesmo estilo de "Fazer"), em vez de títulos roxos
  dentro do box. A numeração continua de um bloco para o outro
  (`<TermList start={6} …>`), mesmo quando o board recomeça em cada
  diagrama (o List Item vai de 1 a 17).
  **Tipos com estruturas diferentes** (Horizontal, Vertical e Simple do
  Stepper) também ganham uma subseção cada um, com `RowLabel` e box
  próprios. Pedido da pessoa.
- **Variantes com a mesma estrutura ficam num bloco só.** Quando as
  anatomias se repetem (o Default e o Custom do Card têm o mesmo
  Container), uma `DocRow` com uma lista só, numeração contínua (o Slot do
  Custom é o 11), sem `RowLabel`, e os diagramas **no mesmo box cinza**,
  um embaixo do outro, 40px entre eles. A parte comum mantém o número nos
  dois diagramas (o Container é o 1 nos dois).
- O `id` de cada tópico sai de `slugify(title)`; é o que a verificação usa
  para achar a seção.
- Um exemplo ainda não feito usa `ExamplePlaceholder` com o mesmo `kind`.

## Princípios dos exemplos (resumo)

Os detalhes e receitas estão em `references/examples.md`. O essencial:

- **Componentes reais do DS**, com **conteúdo real** e plausível em
  português ("Excluir contato", "Publicar relatório"), não "Label" ou lorem
  ipsum. A exceção é a Anatomia, que usa conteúdo genérico de propósito.
- **O Slot só aparece na Anatomia.** Nos outros exemplos (Tipos, regras de
  uso), uma área livre do componente recebe um conteúdo de verdade, feito
  com componentes do DS e que cabe no espaço sem rolar: no Bottom Sheet
  Custom, um formulário "Nova lista" com dois Input Text (Nome e
  Categoria). Use o mesmo conteúdo em todos os exemplos da página, numa
  peça só (`GenericBody` em `bottom-sheet-static.tsx`), e ajuste textos ao
  redor que deixarem de combinar (o título longo do Transbordo).
- **Conteúdo genérico, não de um negócio.** Prefira textos que servem a
  qualquer produto ("Concluídas" / "Pendentes", "Filtro", nomes de pessoas
  inventados) a termos de um domínio específico, mesmo que venham do Figma
  ("Protestados" / "Negativações" foram trocados no Badge; as contas
  bancárias do Card viraram projetos de uma equipe, e Pix / Transferir /
  Pagar / Cobrar viraram Documentos / Agenda / Mensagens / Relatórios).
  Troque também os ícones para combinarem com o texto novo e comente o
  texto original. Quando o mesmo conteúdo se repete em vários arquivos de
  exemplo, ponha os dados e o componente preenchido num
  `<slug>-content.tsx` (`ProjectCard` em `card-content.tsx`).
- **Ícones fixos para as mesmas ações**, em todos os exemplos e stories,
  mesmo que o board desenhe outro:
  - download (baixar, exportar arquivo): `Download01Icon`;
  - excluir e similares (apagar, remover, descartar, lixeira):
    `Delete01Icon`.
  Ambos vêm de `@hugeicons/core-free-icons`, não os desenhos próprios do
  Input File (`DownloadIcon`, `TrashIcon`), que ficam só dentro dele.
  Regra enviada pela pessoa.
- **Comparação com outro componente** ("Card ou List Item?", "Card ou
  Tile?"): os dois lados com os componentes reais do DS, com o mesmo tipo
  de conteúdo, na largura do board (360px no Card). As medidas do outro
  componente valem como estão (o Tile Large tem no máximo 144px, não os
  168px do board); diga na resposta o que ficou diferente.
  **Quem não cabe no box é reduzido até a largura do outro**, e quem cabe
  fica no tamanho real: em "Toast ou Modal?", o Toast tem 380px e o Modal
  é reduzido até 380px (`scale={TOAST_WIDTH / MODAL_WIDTH}`). Não reduza
  os dois na mesma escala: o menor deixa de aproveitar o box. Decisão da
  pessoa.
- **Exemplos relacionados usam a mesma cor:** quando a regra não é sobre
  cor (a ordem de Toasts empilhados), todos têm a mesma variante (Success).
  Cores diferentes parecem parte da regra. Pedido da pessoa.
- **Família de componentes** (Chart Bar, Chart Donut, Chart Line): os
  mesmos dados em todas as páginas, num `<slug>-content.tsx` importado
  pelas outras (`expenses`, `budget`, `channels` e `money` de
  `chart-bar-content.tsx`), os mesmos títulos de tópico e o tópico de
  comparação ("Chart Line ou Chart Bar?") com os dois componentes reais.
  Um exemplo de comparação que já existe na página irmã é reaproveitado,
  não copiado, também fora de uma família ("List Item ou Card?" importa os
  exemplos e repete os textos de "Card ou List Item?").
  Nos gráficos, os meios de pagamento do board viraram canais de venda
  (Loja física, Site, Aplicativo…), "Conta Corrente" virou "Vendas", e os
  valores são em reais com centavos.
- **Estado que só aparece com o ponteiro** (o Node ativo e o Tooltip do
  Chart Line): nos exemplos parados, ligue o estado **pelo próprio
  componente**, com um evento de ponteiro no conteúdo `inert`
  (`pointAt` em `chart-line-content.tsx`), e repita ao mudar de tamanho.
  Não redesenhe o overlay à mão.
- **Cópias de overlay sem divisões inventadas:** uma lista de opções numa
  cópia do Dropdown fica **numa seção só**, salvo quando o board ou a
  regra pedem seções. A largura da cópia é a que cabe o conteúdo e o
  rodapé sem apertar: no Checkbox, 320px (`w-80`), não o mínimo de 268px
  do componente, para Limpar, Voltar e Aplicar caberem inteiros.
- **Controles sem grupo no DS** (o Toggle Switch): a label do conjunto
  usa o estilo e o espaço da label do grupo de um componente irmão
  (`GroupByHand` em `checkbox-content.tsx`), e isso fica comentado.
- **Defeito do componente visto ao montar** (o X-Small do Chart Donut
  mostra 100% sem `total`): contorne no exemplo com as props que o
  componente já tem (`total`), não mude o componente sem pedido, e diga na
  resposta como algo a revisar.
  - **Exceção: prop que o componente recebe e não repassa** à parte
    que a usa (o Input OTP recebia `required` e não passava à
    `InputLabel`, e o "(obrigatório)" da Anatomia não aparecia; o
    Input Select tinha o mesmo defeito): corrija
    direto no componente, na linha que falta, sem perguntar, e diga na
    resposta.
- **Componente dentro de outros:** quando a regra é sobre onde o componente
  fica (Badge no Avatar, no Button, nas Tabs), use os componentes reais e
  as peças que eles já têm para isso (`BadgeObject`, a prop `badge` da
  `TabsTrigger`, `data-icon="inline-end"` no Button). Para o Não fazer,
  posicione à mão só o que o componente não deixa errar.
- **Página inteira em miniatura** (a comparação "Drawer ou nova
  página?"): a página tem só o conteúdo, com os componentes reais
  (Breadcrumb, Button de voltar, título, formulário, ações), **sem a
  barra lateral** ou outra navegação do produto, mesmo que o board
  desenhe uma. A página é renderizada no tamanho real e reduzida na
  escala do board (`Scaled`).
- **Esqueleto** (só formas) quando a regra é de lugar na página
  (posicionamento, quantos por bloco, Alert ou Toast) e o conteúdo atrapalha;
  use `MiniPage`/`MiniButton`/`MiniModal`/`MiniAlert`/`MiniToast` e os tokens
  de cinza. Dentro da página em miniatura, o componente segue as **mesmas
  margens do conteúdo** (a coluna de 248px), não a largura da página.
- **Posição em relação à tela** (centralizado, margens, preso a uma borda)
  usa **esquemas de tela**, um web e um mobile (`MiniScreen`), no Fazer e
  no Não fazer, cada um com o título roxo ("Web", "Mobile"), e não o
  componente real numa tela vazia. Pedido da pessoa no Posicionamento do
  Modal. O Fazer leva as linhas e as medidas em roxo; o Não fazer mostra
  só a posição errada, sem anotação. Receita em "Esqueletos" de
  `references/examples.md`.
- **Regras de largura não usam esqueleto**: mostre o componente **só com a
  cota**, direto no fundo do box, sem fundo branco nem laterais roxas
  (pedido da pessoa na Timeline). A moldura do contêiner fica para quando a
  regra fala dele: 100% do contêiner (Alert, Input Area) ou centralizado
  nele (Empty State). As páginas antigas ficam como estão. Veja "Largura"
  em `references/examples.md`.
- **Mínima e máxima têm os dois lados:** se o Fazer diz "Largura mínima" e
  "Largura máxima", o Não fazer tem um texto e um exemplo para cada uma
  ("Não use larguras menores que 280px.", "Não use larguras maiores que
  560px."), mesmo que o board só tenha um. Pedido da pessoa na Timeline. Um
  limite que só o componente tem entra na página com aprovação.
- **Componentes se ajustam ao conteúdo** (hug contents), salvo quando a regra
  é sobre largura total ou o componente ocupa a largura do contêiner.
- **Largura padrão de 320px** (`w-80`) para componentes que ocupam a largura
  (Accordion, botões em largura total, listas), inclusive na Anatomia.
- **Sem molduras de aparelho** (celular, navegador desenhado em volta): mostre
  o componente direto no box, com 320px. Uma área visível (rolagem de página)
  é só um recorte de altura fixa com a barra de rolagem ao lado.
- **Componentes mobile que cobrem a tela** (Bottom Sheet): todos os
  exemplos com **360px** de largura, o componente avulso e a "tela de
  celular" (um retângulo de 360 × 400px com o fundo da página ou o overlay,
  sem moldura de aparelho). O que não couber é reduzido na proporção pelo
  `Example`. Receita em `references/examples.md`.
- **Estilos do componente valem como estão.** Não sobrescreva espaçamentos ou
  estilos internos do componente no exemplo (ex.: os 16px entre parágrafos do
  Body do Accordion). **Exceção: a Anatomia**, quando dois marcadores
  caem um sobre o outro (o Icon e o Value do Input Area, com uma linha
  só): ajuste a altura ou o tamanho por classe
  (`[&_textarea]:min-h-26`, como no board, de três linhas) e comente o
  motivo. Decisão da pessoa. Num campo de uma linha só (o Input Number),
  veja "Campo de uma linha" em `references/examples.md`.
- **Campo vazio sem placeholder que pareça valor:** nos estados e
  exemplos vazios (o Error e o Disabled do Input Number), não passe um
  placeholder numérico ("0"): ele parece um valor digitado. Deixe o
  campo vazio, como no board.
- **Texto curto onde o espaço é estreito:** o exemplo de largura mínima
  (140px no Input Area) usa um texto curto ("Resumo de agosto"), para o
  texto da página não quebrar palavra por palavra nem passar do limite de
  altura. Comente.
- **Espaços do padrão:** 40px entre blocos dentro do box (`gap-10`) e o
  padding do `Example` (40px; 72px no topo com `kind`). Não invente outros.
- **Componentes em linha não quebram linha no exemplo** (Breadcrumb,
  trilhas, grupos de botões em linha): a lista sem quebra
  (`flex-nowrap`) e o bloco raiz com `w-max` (ou uma largura fixa),
  para o `Example` reduzir na proporção em vez de a linha quebrar. Só o
  Não fazer que mostra a quebra de linha quebra de propósito.
- **Exemplos não rolam:** o `Example` reduz na proporção o que não cabe.
  Conteúdo com um elemento raiz e larguras fixas, sem `max-w-full`
  (detalhes em `references/examples.md`).
- **Cada `Example` tem um `label`** que descreve a imagem inteira para leitor
  de tela, incluindo os textos e a ordem dos elementos. O conteúdo é `inert`.
- **Fazer e Não fazer são o mesmo cenário** com só a diferença da regra, e
  com a **mesma largura** (no Rodapé do Bottom Sheet, os dois com 360px).
- **Mais de um cenário no mesmo box** leva um **título roxo em cada um**
  (`AnnotationLabel`, alinhado à esquerda com o cenário), não um "ou"
  entre eles: 24px do título ao cenário (`gap-6`) e 40px de um cenário ao
  título do próximo (`gap-10`). Títulos curtos que dizem a diferença ("Com
  rodapé" / "Sem rodapé", "Ações com rodapé").
  - **Os títulos não fixam valores que variam conforme a necessidade:**
    "Tela grande", "Tela média", "Tela pequena, com swipe", não "Tela
    grande: 3 itens por vez". O exemplo mostra a quantidade; o `label`
    pode citá-la.
  - **Um cenário só não leva título** (o Não fazer da Responsividade do
    Carousel): o componente direto no box.
  - **A cota já é o título** nos exemplos de largura ("Mín: 280px", "Máx:
    560px", "< 280px"): não acrescente um título roxo em cima dela.
  - **Um cenário para cada regra do Não fazer**, quando o board tem um só
    para várias (o Tile ativo servia a Toggle, Tabs e filtro): "Tile como
    Toggle", "Tile como Tabs", "Tile como filtro", cada um com o contexto
    que mostra o erro (o conteúdo da aba, a lista filtrada).
  - **Cenários de larguras diferentes no mesmo box** (Tela grande / média
    / pequena) são reduzidos um a um com `FitWidth`, e os títulos ficam no
    tamanho real; o box inteiro não encolhe. Receita em "Redução
    proporcional" de `references/examples.md`.
- **Componente com versão desktop aparece na largura desktop real.** Quando
  ele muda de layout pela própria largura (o Data Table, a partir de 896px) e
  o exemplo mostra essa versão, use a largura inteira (900px, `w-225`) e
  reduza o conjunto **de uma vez** com o `FitWidth`, inclusive na Anatomia e
  nas propriedades. Pedido da pessoa.
  - Não force os botões de desktop num componente estreito por classes: o
    cabeçalho fica grande demais para o resto, e parece reduzido em outra
    proporção. A exceção é o Não fazer da Responsividade, em que tudo visível
    numa tela pequena é o erro (`desktopHeader` em `data-table-content.tsx`).
  - O Fazer e o Não fazer partem da mesma largura.
  - Números, títulos roxos, marcadores e a mão ficam fora da redução.
  - A versão de smartphone tem 360px (`w-90`), num cenário próprio ("Tela
    pequena") ou num item a mais da lista ("More Actions em telas pequenas").
    Regras que valem nas duas mostram as duas, a grande primeiro.
  - Os textos de dentro ficam pequenos (cerca de 45% em 1440px): diga na
    resposta.
  - Quem não muda de layout pela largura segue a regra de não reduzir em
    1440px.
- **Itens de larguras diferentes numa lista numerada** (os Tipos do Date
  Picker: Day, Month e Year com um mês, Range com dois) também são
  reduzidos um a um, por padrão: só o item que não cabe encolhe (em geral
  o mais largo), e os números ficam no tamanho real. O box inteiro só
  encolhe quando os itens têm a mesma largura. Itens com sombra precisam
  de folga em volta, porque o `FitWidth` corta o que passa dele (receita
  em "Redução proporcional").
- **Onde fica o número de um item numerado empilhado** depende da largura
  do item (decisão da pessoa):
  - **em cima**, a 24px (`gap-6`), quando o item é largo e ocupa boa parte
    do box (Tamanhos e Tipos do Pagination, Posição da label e Cor da
    Progress Bar), com 40px entre os itens;
  - **à esquerda**, quando o item é pequeno (Button, Badge, os Estados do
    botão de página) ou está numa grade de estados.
  As páginas antigas ficam como estão (os Tipos do Date Picker, à
  esquerda). Receita em "Propriedades numeradas" de
  `references/examples.md`.
- **Estados de um item pequeno ficam na vertical**, um por linha, com o
  número à esquerda, mesmo que o board os ponha numa fileira (os Estados do
  Pagination). Pedido da pessoa.
- **Estados em colunas, uma para cada valor de uma prop, levam um título
  roxo em cada coluna** (`AnnotationLabel`: "Primary" e "Secondary" nas
  Tabs), mesmo que o board não tenha. Pedido da pessoa. As faixas de fundo
  (Button, Badge) continuam sem títulos.
- **Anotações em roxo `#9747FF`**, nunca em cores do DS.
- **Animação não leva anotação que descreve o movimento.** As legendas e
  setas roxas do board que contam o que a animação já mostra (Move-In e
  Move-Out com setas, "Instant", os "Fixo" contornando o Header e o
  Footer) saem do exemplo. A regra que essas marcações explicavam vira
  animação: no Drawer, o "Fixo" virou a rolagem do Body com o Header e o
  Footer parados, e o Não fazer, a mesma rolagem com tudo rolando junto.
  Diga na resposta o que saiu do board.
  - **Gesto que a animação não mostra** (colar um código no Input OTP: o
    valor aparece todo de uma vez, sem tecla nem mão) mantém o selo roxo
    do board ("Colou"), aceso só no momento do gesto. O selo fica
    **embaixo do componente**, a 24px (pedido da pessoa; no board,
    em cima). O selo de um gesto que a animação já mostra sai (o
    "Digitou": o caractere entra e o foco anda).
- **Cursor de texto pisca nas animações** (o Type Indicator do Input
  OTP), como no uso real. Nos exemplos parados, fica aceso, como no
  board, para não chamar atenção em todos os boxes: uma prop (`blink`)
  liga o pisca-pisca, e sem ela o exemplo tira a animação por classe
  (`[&_[data-slot=input-otp-caret]]:animate-none`).
- **Board desenhado em outra escala** (o Drawer de 460px aparece com
  360px no board, e com 240px nas telas): renderize no tamanho real e
  reduza com uma escala fixa (`Scaled` em `layout/overlays.tsx`), numa
  constante com um comentário (`DRAWER_SCALE = 360 / 460`). Marcadores,
  títulos e a mão ficam fora do `Scaled`, no tamanho real. Se o box
  aparecer reduzido em 1440px, escolha uma escala menor só naquele
  exemplo (a Anatomia do Drawer com 328px) e comente.
- **Variantes que pedem outro fundo vão em faixas de ponta a ponta**, como
  no `ButtonStyleExample`, nunca num fundo só em volta da linha: uma faixa
  por fundo, as colunas alinhadas entre as faixas e a numeração contínua.
  Use só os fundos que o componente pede: clara (o fundo do box), branca
  (Background/Primary) para o que some no fundo do box (o ponto do Neutral
  do Badge), escura (Background/Inverse/Primary) para Inverse **e** On
  Color. Não invente uma faixa colorida para diferenciar variantes que
  ficam iguais no escuro (o On Color voltou para a faixa do Inverse).
  Receita em `references/examples.md`.
- **Quando o próprio componente atrapalha o exemplo** (um ponto quase
  invisível, duas cores iguais), mostre como ele é e diga isso na resposta
  como algo a revisar no componente; não mude a cor no exemplo.
- **Overlays** (Tooltip, Dropdown, Modal, Bottom Sheet, Drawer) não
  renderizam dentro da moldura: use cópias estáticas com as medidas do DS,
  de preferência com as próprias peças do componente dentro de um contexto
  fechado (o `StaticSheet` do Bottom Sheet, o `StaticDrawer` e o
  `StaticModal` de `layout/overlays.tsx`).
- **Overlays de desktop** (Drawer, Modal) aparecem numa tela de desktop
  sem moldura de navegador: um retângulo com o fundo da página, o overlay
  do componente e o componente no lugar dele (à direita, na altura toda),
  reduzido na escala das telas do board. Animações começam por um Trigger
  no centro dessa tela.
  - **O overlay é o do componente**, salvo nos esquemas com linhas ou
    medidas por cima: ali ele fica mais claro (`opacity-25`, já no
    `MiniScreen`), porque o roxo de anotação some sobre o tom real.
    Decisão da pessoa. Comente e diga na resposta.
- **Animações** quando o comportamento é o assunto da regra (abrir itens,
  rolar), inclusive no Não fazer; com o componente real, loop curto, altura
  do box fixa durante o loop e versão parada para movimento reduzido.
  Receitas em `references/examples.md`. Não anime por conta própria uma
  regra que é de medida: "redimensione o Máximo" quis dizer reduzir o
  componente na proporção, não animar a largura. Na dúvida, pergunte.
  Um **fluxo desenhado** no board (clique → seta "Navega para o próximo
  item" → resultado) vira uma animação **por padrão**, sem a pessoa
  precisar pedir, com o componente real fazendo o que o fluxo descreve
  (no Date Picker: a abertura e a seleção, a troca de mês e ano e o Chip
  como trigger). A versão parada fica só para o movimento reduzido.
  **Um fluxo com dois resultados** ("Navega ou executa ação", no Tile)
  mostra os dois no mesmo loop: a mão abre uma página, volta pelo botão
  Voltar e depois executa a ação, confirmada por um `StaticToast`.
  **Exceção: a regra é sobre onde clicar** (a Área de interação do List
  Item, com clique → "navega para o item"): o exemplo é parado, com as
  áreas em `TapAreas`, e o resultado do fluxo vira o título roxo do
  cenário ("Navega para o item", "Seleciona o item", "Arrasta o item"), no
  lugar da seta e da etiqueta do board. Decisão da pessoa. Trocar de
  página e reordenar continuam animados.
- **O que some dá lugar ao que vem depois.** Uma parte que o componente só
  mostra às vezes (a Bulk Action Bar, sem seleção) não deixa um vão: o
  conteúdo de baixo sobe, como no componente, e só o **box** mantém a altura,
  com uma cópia invisível do estado mais alto. Pedido da pessoa, em todas as
  páginas.
- **O que muda fora da vista ganha um indicador na tela.** Na seleção
  entre páginas, os itens marcados somem ao avançar: acima da lista, a
  Bulk Action Bar do Data Table (`DataTableBulkActionBar`) mostra se a
  seleção foi preservada ("2 selecionados" continua na página 2) ou apagada
  (a barra some, e a lista sobe). Pedido da pessoa, na Table e no List
  Item. Só nos cenários em que o indicador explica a regra (a "Seleção
  única" não tem). Numa Table, o checkbox do cabeçalho fica
  Indeterminate também na página sem itens marcados.
- **Espera sem duração conhecida é um Spinner de 24px** dentro da lista (o
  carregamento do scroll infinito), não o de 40px, que é do Spinner
  sozinho no box. Pedido da pessoa.
- **Textos de interface que o DS já escreve seguem o componente:** procure
  em `components/ui` antes de inventar, e prefira a peça real ao texto
  copiado (a `DataTableBulkActionBar`, não um contador à mão).
- **Componente que já se anima sozinho** (o Spinner): os quadros que o board
  desenha lado a lado viram um componente só. Uma animação própria fica
  para o que ele não faz (a porcentagem do Não fazer do Spinner).
- **O board mostra só o componente, e a regra compara com outra coisa** (as
  dimensões do Skeleton com as do conteúdo final): acrescente o outro lado
  no exemplo, medido, com o mesmo tamanho no Fazer.
- **Valores do exemplo batem entre si:** quando o board mostra números que
  se contradizem (o campo em "50" com o Slider em 5.000), corrija, comente
  e diga na resposta.
- **Uma animação de clique em JavaScript fica num arquivo próprio**
  (`<slug>-<regra>-demo.tsx`) e usa `wait` e `usePrefersReducedMotion`
  de `layout/motion.ts` e o `followTip` de `chip-menu-demo.tsx` (o
  hover da parte sob a ponta do dedo, pelas partes marcadas com
  `data-demo`). Não copie esses helpers para o arquivo novo.
- **O loop termina onde começou**, sem salto e sem o estado voltando
  sozinho: a sequência de cliques desfaz o que fez (no Chip com Menu, abre,
  marca e aplica, depois abre, limpa e aplica; na seleção misturada,
  Documentos, Imagens e Vídeos voltam ao início). Sumir e reaparecer para
  repor o estado só quando não houver gesto que o desfaça.
- **A mão se move o mínimo:** aparece já sobre o primeiro alvo, fica
  parada sobre ele entre um clique e outro e só se desloca para trocar de
  alvo, em linha reta (na horizontal, quando os alvos estão na mesma
  linha). Nada de subir para um "ponto de descanso" e descer de novo a
  cada clique. Enquanto a ponta do dedo está sobre um Button, ele fica em
  hover.
- **Todo clique sobre um componente que tem estado Pressed mostra o
  Pressed** durante o clique (enquanto a mão está encolhida), em qualquer
  animação, com as cores do próprio componente: `data-force-active` (o
  `:active`) com `useForcedStates` nas animações em JavaScript, ou a
  camada `<nome>-pressed` nas de keyframes. Antes de animar, confira no
  componente se ele tem Pressed (`active:` ou `data-pressed` no
  `components/ui/<nome>.tsx`): o Button, os itens do Dropdown e o Card
  clicável têm; o trigger do Accordion e os indicadores do Carousel não.
- **Só tem hover o que é controle no componente.** Os indicadores do
  Carousel não são clicáveis e não ganham hover, mesmo num Não fazer em
  que a mão clica neles.
- **O cursor segue o gesto** (os dois em `layout/cursor.tsx`), nunca a
  seta:
  - **Clique** (apertar, marcar, abrir, áreas de interação): a mão
    apontando, o `Cursor`. É o cursor padrão. Não use o `img` do asset
    direto: o `Cursor` já põe a ponta do dedo no ponto (1, 1) da
    posição e encolhe em volta dela no clique.
  - **Rolagem e arrastar no celular** (swipe numa linha de Chips, rolar
    uma lista, arrastar um Bottom Sheet): o ponto de toque, o
    `TouchPoint`, um círculo de 40px centrado em `left`/`top`. Ele
    aparece ao tocar, o conteúdo acompanha o dedo enquanto ele arrasta, e
    ao soltar o círculo cresce e some (o conteúdo pode seguir por
    inércia). Receita em `references/examples.md` ("Gesto de rolagem").
  - **Toque simples, quando a regra é o toque** ou telas sem mouse (o
    Tooltip): só o `TouchPoint`, sem cursor. Ele aparece ao encostar e some
    ao soltar, sem andar pela tela. Os outros cliques seguem com a mão,
    também em telas de celular (o Trigger do Bottom Sheet). Decisão da
    pessoa; receita em `references/examples.md` ("Toque simples, sem
    cursor").
  - **Arrastar no desktop** (um arquivo até a Upload Area do Input
    File, o Resize Handle do Input Area): a mão do DS para isso, o
    `GrabCursor` (Cursors / Drag n Drop), nunca a mão apontando nem o
    ponto de toque. Ela aparece aberta
    (Grab) sobre o que vai arrastar, fecha (`grabbing`) para pegar,
    leva o objeto preso logo abaixo dela e abre de novo ao soltar. Decisão
    da pessoa; receita em `references/examples.md` ("Arrastar e soltar
    no desktop"). Num item de lista, a mão pega o próprio Drag Handle e
    fica centrada nele ("Reordenar uma lista").
- **Áreas de interação estáticas** usam `TapAreas` (`layout/tap-areas.tsx`):
  ele mede cada parte clicável, pinta a área em roxo com os mesmos cantos
  e põe a mão onde a fração indicada cair, sem posições calculadas à mão.
  A mão fica num canto vazio da área (`{ x: 0.85, y: 0.8 }` num Card
  inteiro), nunca em cima do texto. Uma área de arrastar leva `grab`, com
  a mão aberta no lugar da de clique. Receita em `references/examples.md`.
- **Animações de overlay começam por um Trigger** no centro da tela: o
  ponteiro clica nele para abrir, mesmo que o pedido só descreva o que
  acontece depois. **Todo elemento que o ponteiro passa por cima ou clica
  mostra hover e pressed** (Trigger, itens, botões do Footer), com as cores
  do componente, sem a pessoa precisar pedir.
- **Mensagens curtas para caber.** Se um componente em linha (Inline) quebra
  linha nos 320px, encurte o texto do exemplo em vez de alargar o box, e
  diga na resposta o que mudou.
- **Direção Stacked quando o texto longo é o cenário.** Se o texto longo é
  o próprio conteúdo do cenário e não pode encurtar (o aviso de manutenção
  do Alert em "Empty State ou Alert?", vindo do board), use a direção
  Stacked do componente em vez de deixar o Inline quebrar. Encurtar fica
  para o texto que é só do exemplo (pedido da pessoa).
- **Uma ação só, em largura total no board** (os botões do Empty State):
  é a direção Stacked do componente. Use Stacked nos exemplos com uma ação
  e Inline nos que têm duas lado a lado, e comente.
- **Comparação com outro componente do DS num cenário real** ("Empty
  State ou Skeleton?", "Empty State ou Alert?"): os dois componentes
  reais no mesmo contexto (a busca com o Input Search, por cima do Empty
  State ou do Skeleton), um cenário com título roxo para cada um. No Não
  fazer de funções trocadas, cada componente recebe o conteúdo do outro
  ("Empty State usado como Alert", "Alert usado como Empty State").

## Verificação

1. Formate e cheque:
   ```
   npx prettier --write docs/src
   npx eslint docs
   npx tsc --noEmit        # demora: rode em segundo plano
   ```
   Remova imports e peças que ficaram sem uso; o ESLint acusa.
   Com outras sessões trabalhando na mesma pasta, passe ao Prettier só os
   arquivos que você mudou: na pasta inteira ele troca a quebra de linha
   (CRLF → LF) de arquivos alheios. Se aparecerem arquivos mudados só por
   isso (`git diff --ignore-cr-at-eol --quiet` sem diferença), descarte.
2. Abra o site: `preview_start` com o nome `docs` (porta 5180, ou a que ele
   informar se a 5180 estiver ocupada) e vá para
   `http://localhost:<porta>/#/components/<slug>`. **Recarregue a página
   (`location.reload()`) antes de medir**: depois de uma edição, o HMR pode
   deixar um box com a redução antiga (`transform: scale(…)`) e enganar a
   medida. O painel do navegador pode estar estreito: use `resize_window`
   com 1440 × 900 para medir no layout de duas colunas.
   **Uma classe nova sem efeito** (`w-[356px]` ignorado) costuma ser o CSS
   do servidor parado, em geral depois de um erro de import (o `nav.ts`
   salvo antes da página existir): crie a página antes de ligá-la no menu,
   e se acontecer, reinicie o servidor `docs` antes de mexer nas classes.
3. Confira cada exemplo com o Figma **medindo**, não a olho: use
   `javascript_tool` para ler larguras, gaps e posições
   (`getBoundingClientRect`) e compare com o `get_metadata`. Ache a seção por
   `document.getElementById('<slug-do-tópico>').closest('section')`.
   Meça as posições em relação ao `figure` (o `.Example` do Figma) e
   confira também se o conteúdo não foi reduzido
   (`figure [inert] > div` sem `transform`). Na resposta, diga o que bateu e
   as diferenças que sobraram (ex.: 40px do padrão contra 41px do Figma).
4. Teste 1440px, 1024px (coluna de exemplo estreita) e mobile
   (`resize_window`): nenhum box rola nem corta, e componentes em linha
   continuam numa linha só (compare o `top` dos itens); o que não cabe aparece
   reduzido na proporção, com marcadores e cursores no lugar. No mobile,
   confira também o Hover fixo, que depende do `forced-states.ts`. Volte o
   viewport para `desktop` no fim.
5. Para animações, pause em pontos do ciclo com `document.getAnimations()` e
   `currentTime` e tire screenshots. Meça a altura do box a cada quadro
   (`requestAnimationFrame`) durante um ciclo inteiro: não pode variar.
   Nas animações com ponteiro (keyframes), confira também:
   - em cada clique, se a ponta do dedo do `Cursor` (no ponto (1, 1) da
     posição dele) está dentro do alvo;
   - num varrimento do ciclo em passos de 0,25%, se o hover de cada
     elemento liga quando a ponta entra nele e desliga quando sai ou quando
     o overlay o cobre. Use os tempos medidos nos keyframes, não os
     estimados.
   Ao mudar a largura da tela, recalcule as posições do ponteiro: alvos
   centralizados e à direita mudam de lugar, os alinhados à esquerda não.
   Nas animações controladas por JavaScript (sem keyframes), amostre o
   ciclo a cada quadro (`requestAnimationFrame`, ~10s): leia a posição da
   mão na matriz do `transform` do `Cursor` e confira que o `y` não muda
   quando os alvos estão na mesma linha, que cada clique (`scale` < 0,95)
   cai no alvo certo e que o componente responde (o indicador destacado
   muda), e conte os quadros em que o hover (`data-force-hover`) não bate
   com a ponta do dedo: no máximo dois quadros em cada entrada e saída
   (o tempo de o React atualizar a tela). No root, procure a mão pelo pai
   do `img[aria-hidden]`, não por `.relative` (os componentes também
   têm essa classe). Confira também que o estado mostrado bate com o
   passo (no Date Picker, o dia 16 aparece marcado quando o painel
   reabre). Com o painel do navegador escondido, o
   `requestAnimationFrame` para (ou cai para 1 ou 2 quadros por segundo)
   e o script não termina: amostre com `setInterval` (a cada 20 a 100ms)
   para medir a altura do box e os cliques nesse caso. Nesse estado, as
   transições CSS também podem parar no meio: uma medida feita depois de
   abrir um overlay pode pegar o componente ainda deslocado (veja
   "Overlay de desktop com a transição do componente" em
   `references/examples.md`). O hover que segue o dedo não dá para
   medir assim: diga na resposta que ficou sem medir. Exibir o painel
   (`show_pane`, pane "preview") pode não bastar: conte os quadros por
   segundo antes de confiar na medida.
   Com as transições paradas, a posição animada da mão
   (`getComputedStyle`) fica para trás e o clique parece cair fora do
   alvo. Confira o destino que o código define, em `style.transform`,
   contra a caixa do alvo (multiplicando pela redução do `Example`).
   Amostre também a sequência de estados (página, marcados, contador) e
   compare com a esperada, passo a passo.
   Nas rolagens do componente real, amostre o `scrollTop` da área e a
   posição das partes que não rolam (o Header e o Footer do Drawer):
   a rolagem vai de 0 ao máximo (`scrollHeight - clientHeight`) e volta,
   e as partes fixas não mudam de lugar.
   Nos gestos de rolagem, amostre a cada quadro o `left` do
   `TouchPoint` e o `scrollLeft` da área: com o dedo encostado,
   `left + scrollLeft` fica constante (o conteúdo acompanha o dedo); no
   fim do ciclo, a rolagem volta a 0.
   **Peça movida para `layout/`** (o `SwipeLoop`, tirado do Chip) ou
   componente do DS alterado: confira também as páginas que já os usavam.
6. Confira o console sem erros e a aba Acessibilidade renderizando.
7. Se mudou um componente ou a story, rode `npm run guidelines` e confira a
   mudança no `guidelines/components/<nome>.md` com
   `git diff --ignore-cr-at-eol`. Rode as checagens lentas (tsc, eslint,
   prettier e o build do site) em paralelo, no mesmo comando.
