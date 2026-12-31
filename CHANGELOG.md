# Notas de versão

## Próxima versão

### Novidades

- **Dropdown:** `kbd` no `DropdownItem`, com o atalho da ação à direita. Não aparece no mobile.
- **Input Search:** `kbd`, com o atalho que leva à busca. Com ele, a largura mínima passa de 140px para 212px.
- **Tipografia:** estilo `text-label-x-small` (12px), só para componentes compactos. O Badge e a Bottom Bar já o usam.
- **Drawer:** `DrawerDescription`, um texto no corpo que o leitor de tela anuncia junto com o título.

### Mudanças de comportamento

| O que mudou                                                                                                                                   | Como manter o de antes                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Date Picker de data única:** não tem mais footer. A data é aplicada e o painel fecha ao clicar.                                             | `showFooter`                                                       |
| **Dropdown no mobile:** um submenu troca o conteúdo do mesmo Bottom Sheet, com um botão para voltar. Antes abria outro Bottom Sheet por cima. | Sem equivalente. `backLabel` no `DropdownSubContent` muda o texto. |
| **Toast em telas pequenas:** com uma Bottom Bar fixa embaixo, fica 16px acima dela.                                                           | `className="bottom-4"` no `ToastViewport`                          |
| **Card, Table e Data Table:** o ícone de "Mais ações" passa de vertical para horizontal.                                                      | Sem equivalente.                                                   |
| **Input File e Timeline:** a largura mínima cai de 320px para 280px.                                                                          | `className="min-w-80"`                                             |
| **Stepper Vertical:** a label ocupa até 2 linhas antes de ser cortada. Antes, uma.                                                            | Sem equivalente.                                                   |
| **Input OTP e Input Select em Read Only:** continuam na ordem de Tab, com o contorno de foco, como os outros campos.                          | Sem equivalente.                                                   |

### Correções

- **Dropdown e Input Select:** ícone, checkbox, seta e marca de seleção ficam na primeira linha do item quando o texto ocupa mais de uma, e não no meio.
- **Progress Bar:** a label visível dá nome à barra para o leitor de tela. `aria-label`, quando passado, continua valendo.
- **Drawer:** o corpo entra na ordem de Tab quando transborda e não tem controles, para rolar pelo teclado em qualquer navegador. Sem nome acessível, um aviso aparece no console em desenvolvimento.
- **Slider:** a área de toque da alça passa de 20px para 24px. O desenho não muda.
- **Input OTP:** em Read Only, colar não muda mais o valor no iOS nem com `pasteTransformer`.

## 2.0.0 (31 de dezembro de 2026)

Comparada com a 1.0.0 publicada no npm.

**Em resumo**

- Tokens Inverse com nomes novos. Os antigos continuam no CSS e no Tailwind até a 3.0.0.
- Regras de uso da documentação aplicadas nos componentes: larguras mínimas, truncagem, rolagem e seleção.
- Correções de acessibilidade em quase todos os componentes, com os textos padrão em português.
- Paleta e cores dos gráficos ajustadas para contraste, no tema claro e no escuro.

### O que pode quebrar

#### Erros de TypeScript

| O que mudou                                                                                                                                                                              | O que fazer                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Data Table:** saem `actionsDirection`, `bulkActionsDirection`, `direction` (em `DataTableActions`, `DataTableHeader` e `DataTableBulkActionBar`) e o tipo `DataTableActionsDirection`. | Remova as props. As ações vão sempre da direita para a esquerda: a primeira da lista fica mais à direita. Quem usava `left-to-right` deve inverter a lista. |
| **Stats:** `label` é obrigatória.                                                                                                                                                        | Informe a label.                                                                                                                                            |
| **Slider:** `className` aceita só texto, não mais uma função.                                                                                                                            | Passe as classes como texto.                                                                                                                                |

#### Mudanças de comportamento, sem erro de compilação

| O que mudou                                                                                                                                      | Como manter o de antes                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| **Textos padrão em português:** nomes acessíveis e textos visíveis, como o placeholder "Buscar" do Input Search. Antes eram em inglês.           | Passe os textos nas props (`closeLabel`, `dismissLabel`, `labels`, `placeholder`…). |
| **Accordion:** vários itens podem ficar abertos ao mesmo tempo.                                                                                  | `allowMultiple={false}`                                                             |
| **Chip Group:** uma linha só, que rola na horizontal. Antes quebrava em várias linhas.                                                           | `overflow="wrap"`                                                                   |
| **Tile e Tile Group:** o tamanho padrão passa de Small para Medium.                                                                              | `size="sm"`                                                                         |
| **Kbd Group:** mostra o sinal de + entre as teclas. Quem já escrevia o "+" à mão o verá duplicado.                                               | `showPlus={false}`, ou remova o "+" escrito à mão.                                  |
| **Dropdown:** a seleção única fecha ao clicar, a menos que haja um footer.                                                                       | `closeOnClick={false}` no `DropdownRadioItem`                                       |
| **Dropdown, Input Select e Date Picker:** abrem a 12px do campo ou botão, e não a 4px. A largura mínima do Dropdown cai de 268px para 160px.     | No Dropdown, `sideOffset={4}` e `className="min-w-67"` no `DropdownContent`.        |
| **Carousel:** os indicadores só mostram a posição e não respondem mais ao clique.                                                                | Sem equivalente. A navegação é pelas setas, pelo teclado ou pelo arraste.           |
| **Calendar e Date Picker:** os dias de outros meses não podem mais ser escolhidos.                                                               | Sem equivalente.                                                                    |
| **Calendar:** não tem mais fundo próprio.                                                                                                        | Coloque-o sobre uma superfície. O Date Picker já faz isso.                          |
| **Date Picker com intervalo:** mostra um mês só em telas com menos de 640px.                                                                     | `calendarProps={{ fitScreen: false }}`                                              |
| **Pagination:** vira Simple quando os botões não cabem no contêiner.                                                                             | Dê mais largura ao contêiner (352px em Small, 424px em Medium).                     |
| **Data Table:** com menos de 896px de largura, a paginação fica simples e sem o campo de linhas por página. Com uma página só, a navegação some. | Sem equivalente.                                                                    |
| **Toast:** com uma ação, fica 10 segundos na tela, e não 5. Toasts Danger são anunciados na hora pelo leitor de tela.                            | `timeout` e `priority` no `toast.add()`                                             |
| **Read Only:** campos, Checkbox, Radio Button e Toggle Switch entram na ordem do Tab. O Input Select e o Input OTP continuam fora.               | Sem equivalente.                                                                    |
| **Card e List Item clicáveis:** o clique e o foco ficam num botão transparente dentro do componente, e não mais na raiz com `role="button"`.     | Ajuste testes e seletores que procuravam o papel de botão na raiz.                  |
| **Dropdown com header ou footer:** o painel vira `dialog`, e o papel `menu` passa para a lista.                                                  | Ajuste testes e seletores.                                                          |

#### Larguras mínimas

Quem usa estes componentes em espaços menores vai vê-los crescer. Para voltar ao tamanho livre, passe `className="min-w-0"`.

| Componente                                | Mínimo                                     |
| ----------------------------------------- | ------------------------------------------ |
| Input Text                                | 60px                                       |
| Input Select                              | 96px                                       |
| Progress Bar                              | 120px                                      |
| Input Number                              | 132px                                      |
| Input Area, Input Search e Input Password | 140px                                      |
| Slider                                    | 160px com um valor, 200px com um intervalo |
| Input File e Timeline                     | 320px                                      |

#### Textos longos

- **Tabs:** cada aba tem até 200px, e o que passar é truncado.
- **Stepper Horizontal:** a label tem até 200px e 2 linhas.
- **Dropdown e Tile:** textos em até 2 linhas.
- **Chip:** até 75% da largura do Chip Group.
- **Tag:** trunca na largura do contêiner.
- **Input Area:** cresce até 152px e depois rola. Arrastar o canto libera a altura.
- **Link:** quebra linha em vez de vazar do contêiner.

Quando um destes componentes trunca o texto, o texto completo aparece ao passar o mouse.

### Tokens

#### Nomes novos

| Antes                      | Agora                      | Nome antigo no CSS e no Tailwind          |
| -------------------------- | -------------------------- | ----------------------------------------- |
| Text/Inverse               | Text/Inverse/Primary       | `text-inverse`, até a 3.0.0               |
| Icon/Inverse               | Icon/Inverse/Primary       | `icon-inverse`, até a 3.0.0               |
| Background/Inverse/Default | Background/Inverse/Primary | `background-inverse-default`, até a 3.0.0 |
| Border/Inverse/Soft        | Border/Inverse/Primary     | `border-inverse-soft`, até a 3.0.0        |
| Text/Inverse Disabled      | Text/Inverse/Disabled      | Não muda: `text-inverse-disabled`         |
| Icon/Inverse Disabled      | Icon/Inverse/Disabled      | Não muda: `icon-inverse-disabled`         |

Exemplo de troca: `bg-background-inverse-default text-text-inverse` vira `bg-background-inverse-primary text-text-inverse-primary`.

**Quem lê o `tokens.json` ou o objeto `tokens` precisa trocar os seis nomes já nesta versão.** Neles, os nomes antigos não existem mais. A lista `deprecatedTokens`, exportada por `@lucasdost/design-system/tokens`, traz os quatro pares que têm apelido no CSS.

**Quem usa o `styles.css` pronto, sem Tailwind:** as variáveis antigas continuam (`--s0l-text-inverse`), mas classes como `bg-background-inverse-default` saem do arquivo, que só traz as classes usadas pelos componentes. Troque pelas novas ou use as variáveis.

#### Tokens novos

Text/Inverse/Secondary, Icon/Inverse/Secondary, Background/Inverse/Secondary e Border/Inverse/Secondary.

#### Cores que mudaram

- **Paleta:** Gray, Yellow e Brand/Secondary, com as versões Alpha.
- **Gráficos:** Chart/1 a Chart/10 agora apontam para a paleta.
- **Tema escuro:** textos, ícones e bordas de status e de destaque (Accent) têm mais contraste.
- **Link:** Accent e Danger usam os tokens Standard, com mais contraste.

### Novidades

- **Accordion e List Item:** `tagColor` e `contentCustom`. No List Item, também `contentCustomRight`.
- **Avatar:** `name`, lido pelo leitor de tela.
- **Badge:** `label` no `BadgeObject`, com o significado do Badge.
- **Checkbox:** `error` no Checkbox e no Checkbox Group, e o novo `CheckboxNestedGroup` para opções aninhadas.
- **Chip Group:** seleção única ou múltipla (`selection`), com "Todos" (`allLabel`) e "Limpar" (`clearable`).
- **Date Picker:** intervalo num campo só (`singleField`) e outro elemento para abrir o painel (`trigger`).
- **Dropdown:** `indeterminate` no item de Checkbox, para "Selecionar todos".
- **Input Select:** seleção múltipla (`multiple`).
- **Inputs:** `required` mostra "(obrigatório)" na label.
- **Kbd:** novo visual (borda, texto de 14px e ícone de 16px), `label` e `inverse`.
- **Modal:** `alert`, para confirmar ações destrutivas.
- **Radio Group:** `error`.
- **Skeleton:** novo `SkeletonGroup`, que avisa o carregamento ao leitor de tela.
- **Slider:** `aria-label`, `aria-labelledby` e `getThumbLabel`.
- **Stats:** `trendColor`, para métricas em que cair é bom.
- **Stepper:** etapa `disabled` e `statusLabels`.
- **Table:** `caption` e `showCaption`, e ações com `disabled`.
- **Tile:** `badge`.
- **Timeline:** `headingLevel`.
- **Toast:** ícone próprio no Neutral (`data.icon`).
- **Tooltip:** `description`, `openOnTouch` e margem de 24px até a borda da tela. Com um Kbd, mantém os paddings de 12px, com 8px entre o texto e as teclas.

### Acessibilidade

- **Movimento reduzido:** com essa preferência ligada no sistema, as animações viram um fade curto.
- **Alto contraste do Windows:** os estados e valores continuam visíveis.
- **Teclado:** as grades de mês e ano do Calendar e o conteúdo com rolagem do Modal e do Bottom Sheet são alcançados pelo teclado.
- **Área de toque:** Checkbox, Radio Button e Toggle Switch com label têm 40px de altura clicável, com a label em uma linha.
- **Level Indicator:** vários grupos sem nome próprio são lidos como uma escala só ("4 de 6"), e não um por um.
- **Ícones:** são ignorados pelo leitor de tela, a menos que tenham `aria-label`.
- **Avisos no console:** em desenvolvimento, Modal, Bottom Sheet, Checkbox e Radio Button avisam quando estão sem nome acessível.

### Descontinuado

Continua funcionando nesta versão.

| Em desuso                                  | Use                             | Remoção  |
| ------------------------------------------ | ------------------------------- | -------- |
| Os quatro nomes antigos dos tokens Inverse | Os nomes novos, na tabela acima | 3.0.0    |
| `contentLeft` (List Item e Accordion)      | `contentCustom`                 | Sem data |
| `contentRight` (List Item)                 | `contentCustomRight`            | Sem data |
