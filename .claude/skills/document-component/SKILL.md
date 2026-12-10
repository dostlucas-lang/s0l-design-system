---
name: document-component
description: Cria ou atualiza a página de documentação de um componente do S0L Design System no site de docs (docs/, Vite), no mesmo formato da página do Button — abas "Regras de uso" e "Acessibilidade", tópicos com texto à esquerda e exemplo à direita, exemplos de Fazer/Não fazer com componentes reais. Use sempre que pedirem para documentar um componente, criar ou ajustar a página de um componente na documentação, montar exemplos de regras de uso ou a aba de acessibilidade, mesmo que não digam "skill" nem citem o Button.
---

# Documentar um componente no site de docs

A página do Button (`docs/src/pages/button.tsx`) é a referência viva deste
formato. Na dúvida, abra o arquivo equivalente do Button e copie o padrão.
A página do Accordion (`docs/src/pages/accordion.tsx`) é a referência das
preferências mais recentes: anatomia em blocos, animações com o componente
real, rolagem e área de interação.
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
| `docs/src/layout/doc.tsx` | Peças da página: `DocPage`, `DocTopic`, `DocRow`, `Example`, `RowLabel`, `GuidanceLabel`, `BulletList`, `TermList`, `AnnotationNumber`, `AnnotationLabel` |
| `docs/src/layout/schematic.tsx` | `StaticTooltip`, anotações (`MarginFrame`, `AnnotationArrow`) e esqueletos (`MiniPage`, `MiniButton`, `MiniModal`) |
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
   Button). Com duas fontes (ex.: Notion WEB e APP), sintetize: um texto por
   tópico, com os nomes que batem com as props do componente. Texto que não
   está em nenhuma fonte (uma parte nova da anatomia, um estado) você escreve
   a partir do componente, **mostra para a pessoa e espera aprovação**, e
   deixa um comentário dizendo que foi escrito e aprovado.
2. **Leia o Figma antes de desenhar.** Carregue a skill
   `figma:figma-design-to-code`, depois `get_metadata` (medidas e hierarquia)
   e `get_design_context` (cores e estilos) no nó indicado. Traduza tudo para
   tokens do DS; nunca use as URLs de assets do Figma como fonte em tempo de
   execução: baixe o asset para `docs/src/assets/` (como o cursor). Uma cor
   do Figma que não é token (o roxo de anotação `#9747FF`) fica como valor
   arbitrário com um comentário dizendo que não é token. Se o nó vier vazio,
   chame de novo antes de concluir que não há nada; persistindo, peça o link
   do frame.
3. **Monte a página** (estrutura abaixo) e os exemplos
   (veja `references/examples.md`).
4. **Monte a aba Acessibilidade** (veja `references/accessibility.md`).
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
  da lista é o "2." do exemplo.
- Uma regra pode ter **Fazer, Cuidado e Não fazer**, só os que fizerem
  sentido (não é obrigatório ter Não fazer). `kind="caution"` é o "Cuidado":
  uma alternativa permitida com ressalva (ex.: "apenas um item por vez").
  Ordem: Fazer → Cuidado → Não fazer.
- **Título do tópico específico**: nomeie o que a regra decide ("Expansão de
  itens", "Área de interação"), não um rótulo genérico ("Comportamento").
  Quando o título da fonte for genérico, proponha um mais específico.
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
- **Esqueleto** (só formas) quando a regra é de layout e o conteúdo atrapalha;
  use `MiniPage`/`MiniButton`/`MiniModal` e os tokens de cinza.
- **Componentes se ajustam ao conteúdo** (hug contents), salvo quando a regra
  é sobre largura total ou o componente ocupa a largura do contêiner.
- **Largura padrão de 320px** (`w-80`) para componentes que ocupam a largura
  (Accordion, botões em largura total, listas), inclusive na Anatomia.
- **Sem molduras de aparelho** (celular, navegador desenhado em volta): mostre
  o componente direto no box, com 320px. Uma área visível (rolagem de página)
  é só um recorte de altura fixa com a barra de rolagem ao lado.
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
- **Fazer e Não fazer são o mesmo cenário** com só a diferença da regra.
- **Anotações em roxo `#9747FF`**, nunca em cores do DS.
- **Overlays** (Tooltip, Dropdown, Modal) não renderizam dentro da moldura:
  use cópias estáticas com as medidas do DS.
- **Animações** quando o comportamento é o assunto da regra (abrir itens,
  rolar), inclusive no Não fazer; com o componente real, loop curto, altura
  do box fixa durante o loop e versão parada para movimento reduzido.
  Receitas em `references/examples.md`.

## Verificação

1. Formate e cheque:
   ```
   npx prettier --write docs/src
   npx eslint docs
   npx tsc --noEmit        # demora: rode em segundo plano
   ```
   Remova imports e peças que ficaram sem uso; o ESLint acusa.
2. Abra o site: `preview_start` com o nome `docs` (porta 5180) e vá para
   `http://localhost:5180/#/components/<slug>`.
3. Confira cada exemplo com o Figma **medindo**, não a olho: use
   `javascript_tool` para ler larguras, gaps e posições
   (`getBoundingClientRect`) e compare com o `get_metadata`. Ache a seção por
   `document.getElementById('<slug-do-tópico>').closest('section')`.
4. Teste 1440px, 1024px (coluna de exemplo estreita) e mobile
   (`resize_window`): nenhum box rola nem corta; o que não cabe aparece
   reduzido na proporção, com marcadores e cursores no lugar. Volte o
   viewport para `desktop` no fim.
5. Para animações, pause em pontos do ciclo com `document.getAnimations()` e
   `currentTime` e tire screenshots. Meça a altura do box a cada quadro
   (`requestAnimationFrame`) durante um ciclo inteiro: não pode variar.
6. Confira o console sem erros e a aba Acessibilidade renderizando.
