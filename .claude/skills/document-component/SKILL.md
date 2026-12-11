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
título roxo e conteúdo genérico no lugar do Slot.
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
| `docs/src/assets/cursor-default.svg` | O cursor do Figma (Cursors / General), para animações e área de interação |
| `docs/src/assets/frame-width.svg` | A moldura do contêiner pai (.Frame Width do Figma), para exemplos de largura |
| `docs/src/layout/doc.tsx` | Peças da página: `DocPage`, `DocTopic`, `DocRow`, `Example`, `RowLabel`, `GuidanceLabel`, `BulletList`, `TermList`, `AnnotationNumber`, `AnnotationLabel` |
| `docs/src/layout/schematic.tsx` | `StaticTooltip`, anotações (`MarginFrame`, `AnnotationArrow`) e esqueletos (`MiniPage`, `MiniButton`, `MiniModal`, `MiniAlert`, `MiniToast`) |
| `docs/src/layout/anatomy-pointer.tsx` | `AnatomyDiagram` com marcadores que medem as partes reais |
| `docs/src/layout/anatomy-callouts.tsx` | `AnatomyCallouts`: marcadores com linhas variáveis, áreas e números alinhados |
| `docs/src/layout/fit.ts` | `screenScale`: desfaz a redução proporcional do `Example` em medidas da tela |
| `docs/src/layout/forced-states.ts` | `useForcedStates` para mostrar Hover/Pressed fixos |
| `docs/src/layout/accessibility.tsx` | `AccessibilityDoc`, `Code` e os tipos `Principle`/`Criterion` |
| `docs/src/index.css` | Animações dos exemplos (keyframes) |
| `components/ui/*.tsx` | Os componentes reais do DS, importados como `@/components/ui/<nome>` |
| `styles/tokens.css` | Tokens: consulte aqui antes de usar qualquer cor, raio ou espaço |

Se uma peça só existe dentro de `button-guidelines.tsx` (como `StaticModal`,
`DemoMenu`, `Cursor`) e o novo componente também precisa dela, mova-a para
`docs/src/layout/` e importe dos dois lugares, em vez de copiar.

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
       Alert, o XX-Large do Avatar, o Disabled do Badge);
     - partes, variantes e props que o componente tem e a fonte não cita
       entram (o Info do Alert e do Badge, o Search do Bottom Sheet);
     - valores seguem o componente (a altura máxima do Bottom Sheet é 85%,
       não os 80% do texto);
     - os nomes seguem as props ("cor Brand", "direção Stacked", "Selection
       Single" e não "Selection Simple"), também dentro das regras.
     Um comentário no código registra cada diferença da fonte, e a resposta
     lista todas, para a pessoa saber o que mudou.
   - **Texto que falta** (uma parte ou variante que entrou pelo componente,
     um item só com o nome, como o Neutral do Badge) você propõe e mostra
     para aprovação antes de usar, de preferência com a prévia do texto na
     própria pergunta. A posição do item novo na lista segue a ordem do
     componente (o Search entre o Header e o Body). Só o texto é pergunta;
     se o item entra, não.
   - **Erros de digitação** no nome de uma variante ("Sucess") são
     corrigidos para o nome da prop, sem perguntar; diga na resposta.
   - **Erros de cópia nas fontes** (um Não fazer que repete o de outro
     tópico) não são copiados: proponha um texto e diga de onde veio o
     engano.
   - **Uma prop sem tópico na fonte** (a `direction` do Alert) entra como
     tópico próprio de propriedade, pela mesma regra; o texto dele é
     proposto para aprovação.
   - Texto que a pessoa revisar depois da síntese fica como ela escreveu,
     com um comentário dizendo que difere da fonte.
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

## Estrutura da página

```tsx
export function XPage() {
  return (
    <DocPage
      title="X"
      description="Uma frase: para que serve."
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
- **Um bloco por exemplo, título à esquerda.** Quando um tópico tem mais de um
  diagrama ou cenário com regra própria (ex.: Anatomia do Accordion e do
  Content Left), use uma `DocRow` para cada um, com o título em `RowLabel`
  no texto à esquerda (o mesmo estilo de "Fazer"), em vez de títulos roxos
  dentro do box. Para a numeração continuar, `<TermList start={6} …>`.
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
  ("Protestados" / "Negativações" foram trocados no Badge). Troque também
  os ícones para combinarem com o texto novo e comente o texto original.
- **Componente dentro de outros:** quando a regra é sobre onde o componente
  fica (Badge no Avatar, no Button, nas Tabs), use os componentes reais e
  as peças que eles já têm para isso (`BadgeObject`, a prop `badge` da
  `TabsTrigger`, `data-icon="inline-end"` no Button). Para o Não fazer,
  posicione à mão só o que o componente não deixa errar.
- **Esqueleto** (só formas) quando a regra é de lugar na página
  (posicionamento, quantos por bloco, Alert ou Toast) e o conteúdo atrapalha;
  use `MiniPage`/`MiniButton`/`MiniModal`/`MiniAlert`/`MiniToast` e os tokens
  de cinza. Dentro da página em miniatura, o componente segue as **mesmas
  margens do conteúdo** (a coluna de 248px), não a largura da página.
- **Regras de largura não usam esqueleto**: mostre o componente com cotas e
  a moldura do contêiner (veja "Largura" em `references/examples.md`).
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
  Body do Accordion).
- **Espaços do padrão:** 40px entre blocos dentro do box (`gap-10`) e o
  padding do `Example` (40px; 72px no topo com `kind`). Não invente outros.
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
- **Anotações em roxo `#9747FF`**, nunca em cores do DS.
- **Variantes que pedem outro fundo vão em faixas de ponta a ponta**, como
  no `ButtonStyleExample`, nunca num fundo só em volta da linha: uma faixa
  por fundo, as colunas alinhadas entre as faixas e a numeração contínua.
  Use só os fundos que o componente pede: clara (o fundo do box), branca
  (Background/Primary) para o que some no fundo do box (o ponto do Neutral
  do Badge), escura (Background/Inverse/Default) para Inverse **e** On
  Color. Não invente uma faixa colorida para diferenciar variantes que
  ficam iguais no escuro (o On Color voltou para a faixa do Inverse).
  Receita em `references/examples.md`.
- **Quando o próprio componente atrapalha o exemplo** (um ponto quase
  invisível, duas cores iguais), mostre como ele é e diga isso na resposta
  como algo a revisar no componente; não mude a cor no exemplo.
- **Overlays** (Tooltip, Dropdown, Modal, Bottom Sheet) não renderizam
  dentro da moldura: use cópias estáticas com as medidas do DS, de
  preferência com as próprias peças do componente dentro de um contexto
  fechado (o `StaticSheet` do Bottom Sheet).
- **Animações** quando o comportamento é o assunto da regra (abrir itens,
  rolar), inclusive no Não fazer; com o componente real, loop curto, altura
  do box fixa durante o loop e versão parada para movimento reduzido.
  Receitas em `references/examples.md`. Não anime por conta própria uma
  regra que é de medida: "redimensione o Máximo" quis dizer reduzir o
  componente na proporção, não animar a largura. Na dúvida, pergunte.
- **Animações de overlay começam por um Trigger** no centro da tela: o
  ponteiro clica nele para abrir, mesmo que o pedido só descreva o que
  acontece depois. **Todo elemento que o ponteiro passa por cima ou clica
  mostra hover e pressed** (Trigger, itens, botões do Footer), com as cores
  do componente, sem a pessoa precisar pedir.
- **Mensagens curtas para caber.** Se um componente em linha (Inline) quebra
  linha nos 320px, encurte o texto do exemplo em vez de alargar o box, e
  diga na resposta o que mudou.

## Verificação

1. Formate e cheque:
   ```
   npx prettier --write docs/src
   npx eslint docs
   npx tsc --noEmit        # demora: rode em segundo plano
   ```
   Remova imports e peças que ficaram sem uso; o ESLint acusa.
2. Abra o site: `preview_start` com o nome `docs` (porta 5180, ou a que ele
   informar se a 5180 estiver ocupada) e vá para
   `http://localhost:<porta>/#/components/<slug>`. **Recarregue a página
   (`location.reload()`) antes de medir**: depois de uma edição, o HMR pode
   deixar um box com a redução antiga (`transform: scale(…)`) e enganar a
   medida. O painel do navegador pode estar estreito: use `resize_window`
   com 1440 × 900 para medir no layout de duas colunas.
3. Confira cada exemplo com o Figma **medindo**, não a olho: use
   `javascript_tool` para ler larguras, gaps e posições
   (`getBoundingClientRect`) e compare com o `get_metadata`. Ache a seção por
   `document.getElementById('<slug-do-tópico>').closest('section')`.
   Meça as posições em relação ao `figure` (o `.Example` do Figma) e
   confira também se o conteúdo não foi reduzido
   (`figure [inert] > div` sem `transform`). Na resposta, diga o que bateu e
   as diferenças que sobraram (ex.: 40px do padrão contra 41px do Figma).
4. Teste 1440px, 1024px (coluna de exemplo estreita) e mobile
   (`resize_window`): nenhum box rola nem corta; o que não cabe aparece
   reduzido na proporção, com marcadores e cursores no lugar. Volte o
   viewport para `desktop` no fim.
5. Para animações, pause em pontos do ciclo com `document.getAnimations()` e
   `currentTime` e tire screenshots. Meça a altura do box a cada quadro
   (`requestAnimationFrame`) durante um ciclo inteiro: não pode variar.
   Nas animações com ponteiro (keyframes), confira também:
   - em cada clique, se a ponta do ponteiro (1px dentro do canto do
     `Cursor`) está dentro do alvo;
   - num varrimento do ciclo em passos de 0,25%, se o hover de cada
     elemento liga quando a ponta entra nele e desliga quando sai ou quando
     o overlay o cobre. Use os tempos medidos nos keyframes, não os
     estimados.
   Ao mudar a largura da tela, recalcule as posições do ponteiro: alvos
   centralizados e à direita mudam de lugar, os alinhados à esquerda não.
6. Confira o console sem erros e a aba Acessibilidade renderizando.
