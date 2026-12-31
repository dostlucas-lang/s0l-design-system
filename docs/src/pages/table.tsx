import {
  TableActionTypesExample,
  TableCellTypesExample,
  TableFixedColumnsExample,
  TableOverflowExample,
  TableSelectionTypesExample,
  TableStatesExample,
  TableWidthExample,
} from "../examples/table-variants"
import { TableAnatomyExample } from "../examples/table-anatomy"
import {
  ActionsDoExample,
  ActionsDontExample,
  AlignmentDoExample,
  AlignmentDontExample,
  InteractionAreaDoExample,
  InteractionAreaDontExample,
  MissingDoExample,
  MissingDontExample,
  OverflowDoExample,
  OverflowDontExample,
  PaginationDoExample,
  PaginationDontExample,
  ResponsiveDoExample,
  ResponsiveDontExample,
  SelectionDoExample,
  SelectionDontExample,
  SortDoExample,
  SortDontExample,
  TableOrDataTableExample,
  TableOrListCautionExample,
  TableOrListDoExample,
  TableOrListDontExample,
} from "../examples/table-guidelines"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { tableOrDataTable } from "./table-or-data-table"
import { TableAccessibility } from "./table-accessibility"

// Textos do board da Table/Data Table no Figma: Documentações DS IB
// (Rascunho), node 1098:14394. Diferenças:
// - A página é só da Table: a Anatomia do Data Table fica para a página dele
//   (decisão da pessoa).
// - "Servem para" virou "Serve para"; "ex:" virou "ex.:"; os itens sem ponto
//   final ganharam o ponto; "radio", "tooltip", "modal" e "drawer" viraram os
//   nomes dos componentes; "scroll" e "ellipsis" viraram rolagem e reticências.
// - Tipos de célula: os nomes são os do componente ("Text + Description" é
//   With Description, "Slot / Custom" é Custom). With Avatar, With Icon, With
//   Image e Arrow são do componente (textos aprovados).
// - Estados, Tipos de seleção, Tipos de ações, Método de transbordo, Largura
//   das colunas e Colunas fixas: props sem tópico no board (textos aprovados).
// - Ordenação: no board, a seta para baixo é a ordem descendente e vem
//   primeiro; no componente, ela é a ascendente (A a Z, menor ao maior).
// - "Áreas de clique" virou "Área de interação", "Seleção de linhas" virou
//   "Seleção" e "Ações na tabela" virou "Ações", como no List Item.
// - Ações: a exceção dos três ícones é do componente (decisão da pessoa).
// - Paginação: o exemplo do intervalo segue o texto da Pagination do DS.
// - "List/List Item" virou List Item, o único componente de lista do DS.
// - Sem documento de acessibilidade: a aba fica em construção.

export function TablePage() {
  return (
    <DocPage
      title="Table"
      description="Serve para exibir dados estruturados em formato tabular, permitindo leitura, comparação, análise e, quando necessário, interação com os dados."
      storyTitle="Components/Table"
      accessibility={<TableAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TableAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Body Cell",
                description:
                  "Célula de conteúdo (texto, número, mídia, status, ações etc.).",
              },
              {
                term: "Title Cell",
                description:
                  "Célula de título (pode incluir ordenação e Checkbox).",
              },
              {
                term: "Body Row",
                description:
                  "Linha de dados que representa um item da listagem e pode sofrer interações como hover ou seleção.",
              },
              {
                term: "Title Row",
                description: "Cabeçalho com títulos das colunas.",
              },
              {
                term: "Column",
                description:
                  "Agrupamento vertical de células que define o tipo de conteúdo e orienta alinhamento, largura e ordenação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos de célula">
        <DocRow example={<TableCellTypesExample />}>
          <TermList
            items={[
              { term: "Text", description: "Conteúdo textual simples." },
              {
                term: "Number",
                description: "Valores numéricos (alinhados à direita).",
              },
              {
                term: "With Description",
                description:
                  "Conteúdo principal acompanhado de uma informação complementar.",
              },
              {
                term: "Status",
                description:
                  "Indicador visual do estado de um item ou processo.",
              },
              {
                term: "With Avatar",
                description:
                  "Conteúdo acompanhado do Avatar de uma pessoa ou empresa.",
              },
              {
                term: "With Icon",
                description: "Conteúdo acompanhado de um ícone.",
              },
              {
                term: "With Image",
                description: "Conteúdo acompanhado de uma imagem.",
              },
              { term: "Checkbox", description: "Seleção múltipla de linhas." },
              { term: "Radio Button", description: "Seleção única de linhas." },
              { term: "Actions", description: "Botões ou menus." },
              { term: "Skeleton", description: "Conteúdo sendo carregado." },
              {
                term: "Input Text",
                description: "Campo para edição direta de texto na célula.",
              },
              {
                term: "Input Select",
                description: "Campo de seleção para edição direta na célula.",
              },
              {
                term: "Accordion Off",
                description:
                  "Estado recolhido para expandir conteúdo adicional da linha.",
              },
              {
                term: "Accordion On",
                description:
                  "Estado expandido indicando conteúdo adicional visível.",
              },
              { term: "Custom", description: "Conteúdo customizado." },
              {
                term: "Arrow",
                description: "Seta que indica que a linha leva a outra página.",
              },
              { term: "Empty", description: "Célula vazia." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<TableStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Linha disponível para leitura e interação.",
              },
              { term: "Hover", description: "Destaca a linha sob o cursor." },
              {
                term: "Disabled",
                description: "Linha indisponível, sem interação.",
              },
              {
                term: "Loading",
                description:
                  "Todas as células viram Skeleton enquanto os dados carregam.",
              },
              {
                term: "Empty",
                description:
                  "Um Empty State ocupa o lugar das linhas quando não há dados.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos de seleção">
        <DocRow example={<TableSelectionTypesExample />}>
          <TermList
            items={[
              {
                term: "Multiple",
                description:
                  "Um Checkbox por linha e outro no cabeçalho, que seleciona todas.",
              },
              {
                term: "Single",
                description: "Um Radio Button por linha, para escolher só uma.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos de ações">
        <DocRow example={<TableActionTypesExample />}>
          <TermList
            items={[
              { term: "Action", description: "Um botão com label." },
              {
                term: "Action + Hidden Actions",
                description: "Um botão com label e as demais ações num menu.",
              },
              {
                term: "Hidden Actions",
                description: "Todas as ações num menu.",
              },
              {
                term: "3 Icon Buttons",
                description: "Três botões só com ícone.",
              },
              {
                term: "2 Icon Buttons",
                description: "Dois botões só com ícone.",
              },
              { term: "Icon Button", description: "Um botão só com ícone." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Método de transbordo">
        <DocRow example={<TableOverflowExample />}>
          <TermList
            items={[
              {
                term: "Truncate",
                description:
                  "Mantém uma linha e corta o texto com reticências (padrão).",
              },
              {
                term: "Line Break",
                description: "Quebra o texto, e a linha cresce.",
              },
              {
                term: "None",
                description: "Mantém uma linha e alarga a coluna.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura das colunas">
        <DocRow example={<TableWidthExample />}>
          <TermList
            items={[
              {
                term: "Fill",
                description: "Divide o espaço livre entre as colunas (padrão).",
              },
              { term: "Hug", description: "Acompanha o conteúdo da coluna." },
              {
                term: "Fixed",
                description: "Mantém uma largura definida em pixels.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Colunas fixas">
        <DocRow example={<TableFixedColumnsExample />}>
          <p>
            Com rolagem horizontal, a seleção fica presa à esquerda e as ações,
            à direita, enquanto as outras colunas rolam.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Table ou Data Table?">
        <DocRow example={<TableOrDataTableExample />}>
          <TermList items={tableOrDataTable} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ordenação">
        <DocRow example={<SortDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita ordenação apenas em colunas relevantes.",
              "Com um clique, a coluna escolhida torna-se referência para a ordenação das linhas da tabela, em ordem ascendente (↓).",
              "Com um segundo clique na mesma coluna, a ordem torna-se descendente (↑).",
              "Um terceiro clique torna a ordem novamente ascendente e assim por diante, até que outra coluna seja escolhida.",
              "Apenas uma coluna pode ordenar a tabela por vez.",
              "A célula toda deve ser clicável (não apenas o ícone).",
            ]}
          />
        </DocRow>
        <DocRow example={<SortDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não aplique ordenação em colunas irrelevantes (ex.: ações).",
              "Não esconda o estado atual de ordenação.",
              "Não aplique ordenação em mais de uma coluna por vez.",
              "Não reduza a área de clique de ordenação apenas ao ícone.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção">
        <DocRow example={<SelectionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "A presença de Checkbox na primeira coluna indica seleção múltipla na tabela.",
              "O Checkbox na Title Row permite selecionar ou desselecionar todos os itens da página, além de mostrar que há itens selecionados (estado indeterminado).",
              "Mantenha a seleção feita em outras páginas enquanto a pessoa usuária navega pela tabela.",
            ]}
          />
        </DocRow>
        <DocRow example={<SelectionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Checkbox para seleção única (substitua por Radio Button).",
              "Não apague a seleção feita em outras páginas durante a navegação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de interação">
        <DocRow example={<InteractionAreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                <strong className="font-semibold">
                  Células de seleção (Checkbox):
                </strong>{" "}
                Use para selecionar/desselecionar a linha.
              </>,
              <>
                <strong className="font-semibold">
                  Células de conteúdo (meio):
                </strong>{" "}
                Pode ser configurada conforme o contexto (ex.: mostrar detalhes
                em Modal, Drawer ou nova página). Se não houver interação
                concorrente, permita seleção da linha ao clicar.
              </>,
              <>
                <strong className="font-semibold">Células de ações:</strong> Use
                para abrir menus ou executar ações específicas da linha.
              </>,
              "Para ações de navegação (ex.: “mostrar detalhes”), use o clique na linha, em vez de botões.",
            ]}
          />
        </DocRow>
        <DocRow example={<InteractionAreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobreponha clique de seleção com navegação (conflito de interação).",
              "Não use botões para ações do tipo “mostrar detalhes”.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações">
        <DocRow example={<ActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Para ações referentes à linha, use uma coluna dedicada.",
              "Priorize ações principais: no máximo 2 visíveis, ou 3 quando forem só ícones.",
              "Agrupe demais ações em menu (ex.: “...”).",
              "Use os mesmos botões para cada linha.",
              "Quando uma ação não for possível em uma linha, mas sim em outras, coloque o botão em estado desabilitado.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobrecarregue as linhas com muitas ações.",
              "Não use botões diferentes para cada linha.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Alinhamento de conteúdo">
        <DocRow example={<AlignmentDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Alinhe textos à esquerda.",
              "Alinhe números comparáveis (que representam quantidades) à direita.",
              "Alinhe números nominais e não comparáveis (ex.: CEP, IP, telefone) à esquerda.",
              "Use números tabulares para dados numéricos comparáveis.",
              "Mantenha o cabeçalho alinhado com os dados da coluna.",
            ]}
          />
        </DocRow>
        <DocRow example={<AlignmentDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não centralize conteúdo textual ou numérico.",
              "Não alinhe textos à direita.",
              "Não misture alinhamentos na mesma coluna.",
              "Não alinhe números comparáveis à esquerda.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo de conteúdo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use truncagem com reticências em textos longos.",
              "Exiba conteúdo completo via Tooltip quando necessário.",
              "Permita quebra de linha em células descritivas.",
              "Ao usar quebra de linha, mantenha o conteúdo alinhado ao topo.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use truncagem sem Tooltip.",
              "Não use rolagem interna em células.",
              "Não quebre números ou dados críticos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Valores ausentes">
        <DocRow example={<MissingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Represente valores ausentes com “–” (traço).",
              "Diferencie visualmente de valores reais (ex.: 0).",
            ]}
          />
        </DocRow>
        <DocRow example={<MissingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não deixe células em branco em caso de valores ausentes."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Paginação">
        <DocRow example={<PaginationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "A paginação só deve ser exibida quando houver mais de uma página (ex.: a partir de 11 itens, com 10 por página).",
              "Sempre exiba a quantidade total de itens na tabela e o intervalo exibido na página (ex.: “1 a 10 de 100 itens”).",
            ]}
          />
        </DocRow>
        <DocRow example={<PaginationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use paginação quando só há uma página.",
              "Não oculte a contagem de páginas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Responsividade">
        <DocRow example={<ResponsiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Priorize colunas essenciais em telas menores. As demais podem ser ocultadas.",
              "Permita rolagem horizontal quando necessário.",
              "Considere transformar em List Item ou Card no mobile.",
            ]}
          />
        </DocRow>
        <DocRow example={<ResponsiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não tente manter todas as colunas visíveis em telas pequenas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Table ou List Item?">
        <DocRow example={<TableOrListDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong className="font-semibold">Table</strong> quando os
                dados são estruturados em múltiplas colunas e há necessidade de
                comparação entre atributos.
              </>,
              <>
                Use <strong className="font-semibold">List Item</strong> quando
                o conteúdo é mais descritivo e sequencial, não há necessidade de
                comparação entre campos e o foco é leitura, não análise.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TableOrListCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              <>
                Em alguns cenários, o{" "}
                <strong className="font-semibold">List Item</strong> pode
                substituir a <strong className="font-semibold">Table</strong>,
                como é o caso de telas pequenas.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TableOrListDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong className="font-semibold">Table</strong> quando
                há apenas uma coluna, exceto seleção e/ou ações.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
