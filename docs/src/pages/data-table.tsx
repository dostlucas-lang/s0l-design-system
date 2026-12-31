import { DataTableAnatomyExample } from "../examples/data-table-anatomy"
import {
  BulkActionsDoExample,
  BulkActionsDontExample,
  EmptyDoExample,
  EmptyDontExample,
  HeaderActionsDoExample,
  HeaderActionsDontExample,
  PaginationDoExample,
  PaginationDontExample,
  ResponsiveDoExample,
  ResponsiveDontExample,
  SearchDoExample,
  SearchDontExample,
} from "../examples/data-table-guidelines"
import {
  DataTableHeaderActionsExample,
  DataTableStatesExample,
} from "../examples/data-table-variants"
import { TableOrDataTableExample } from "../examples/table-guidelines"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { tableOrDataTable } from "./table-or-data-table"
import { DataTableAccessibility } from "./data-table-accessibility"

// Textos do board da Table/Data Table no Figma: Documentações DS IB
// (Rascunho), node 1098:14394. Só entra o que não está na página da Table: a
// segunda Anatomia (node 1098:14400) e "Table ou Data Table?". Diferenças:
// - Anatomia: "Action Bar" é a Bulk Action Bar e "Footer/Pagination", a
//   Pagination, os nomes do componente; as duas são opcionais nele. O Page
//   Count só conta itens ("páginas ou itens" no board). "ex:" virou "ex.:".
//   Ícone de informação e Linhas por página são do componente.
// - Estados, Ações do Header e as regras de uso não estão no board: textos
//   propostos e aprovados pela pessoa. A direção das ações (sempre da direita
//   para a esquerda) e o rodapé das telas pequenas foram pedidos por ela.
// - Paginação: textos do board enviado pela pessoa, no imperativo, com a
//   contagem como o componente a escreve ("1–10 de 100" no board). A pedido dela,
//   a regra fala da navegação entre páginas, não da Pagination inteira: a
//   contagem fica sempre.
// - Sem documento de acessibilidade: a aba fica em construção.

export function DataTablePage() {
  return (
    <DocPage
      title="Data Table"
      description="Serve para exibir dados estruturados em formato tabular, permitindo análise e interação por meio de recursos como ordenação, filtros e seleção."
      storyTitle="Components/Data Table"
      accessibility={<DataTableAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DataTableAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Header",
                description:
                  "Agrupa elementos de contexto e controle da tabela, como título, descrição, busca e ações.",
              },
              {
                term: "Título",
                description: "Identifica o conteúdo da tabela.",
              },
              {
                term: "Ícone de informação (opcional)",
                description: "Explica a tabela num Tooltip.",
              },
              {
                term: "Descrição (opcional)",
                description:
                  "Fornece contexto adicional sobre os dados da tabela ou orientações de uso.",
              },
              {
                term: "Ações (opcional)",
                description:
                  "Ações globais relacionadas aos dados (ex.: criar, exportar etc.).",
              },
              {
                term: "Busca (opcional)",
                description:
                  "Permite localizar rapidamente itens dentro da tabela.",
              },
              {
                term: "Bulk Action Bar (opcional)",
                description:
                  "Oferece ações em lote referentes aos itens selecionados na tabela.",
              },
              {
                term: "Table",
                description:
                  "Estrutura principal que exibe os dados em formato tabular.",
              },
              {
                term: "Pagination (opcional)",
                description: "Área inferior com navegação por páginas.",
              },
              {
                term: "Page Count",
                description: "Indicador da quantidade de itens exibidos.",
              },
              {
                term: "Linhas por página",
                description:
                  "Campo que define quantas linhas cada página exibe. Não aparece em telas pequenas.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<DataTableStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Lista disponível para leitura e interação.",
              },
              {
                term: "Com seleção",
                description: "A Bulk Action Bar aparece acima da Table.",
              },
              {
                term: "Loading",
                description:
                  "As células viram Skeleton enquanto os dados carregam.",
              },
              {
                term: "Sem resultados",
                description:
                  "Um Empty State avisa que a busca não encontrou itens e permite limpá-la.",
              },
              {
                term: "Sem itens",
                description:
                  "Um Empty State explica que a lista ainda está vazia.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos de ações do Header">
        <DocRow example={<DataTableHeaderActionsExample />}>
          <TermList
            items={[
              {
                term: "Secondary",
                description: "Todas as ações têm o mesmo peso (padrão).",
              },
              {
                term: "Primary",
                description: "A primeira ação ganha destaque.",
              },
              {
                term: "More Actions",
                description: "As demais ações ficam num menu.",
              },
              {
                term: "More Actions em telas pequenas",
                description: "Todas as ações ficam no menu.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Table ou Data Table?">
        <DocRow example={<TableOrDataTableExample />}>
          <TermList items={tableOrDataTable} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Busca">
        <DocRow example={<SearchDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use a busca em listas com mais de uma página.",
              "Diga no placeholder o que pode ser buscado (ex.: “Buscar por nome ou e-mail”).",
              "Busque na lista inteira, não só na página atual.",
            ]}
          />
        </DocRow>
        <DocRow example={<SearchDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não exiba a busca em listas curtas, com uma página só."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações do Header">
        <DocRow example={<HeaderActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para ações que valem para a tabela inteira (ex.: criar, exportar).",
              "Destaque no máximo uma ação, a principal.",
              "Ordene as ações da direita para a esquerda: o menu “Mais ações”, quando houver, fica na ponta direita, e a ação principal, logo antes dele.",
              "Mantenha até 3 ações visíveis e agrupe as demais no menu.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeaderActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não coloque no Header ações de uma única linha (use a coluna de ações).",
              "Não coloque no Header ações que dependem de seleção (use a Bulk Action Bar).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações em lote">
        <DocRow example={<BulkActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Exiba a Bulk Action Bar só quando houver itens selecionados.",
              "Informe quantos itens estão selecionados, inclusive em outras páginas.",
              "Permita selecionar a página, a lista inteira e limpar a seleção.",
            ]}
          />
        </DocRow>
        <DocRow example={<BulkActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use seleção múltipla sem oferecer ações em lote."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Paginação">
        <DocRow example={<PaginationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Exiba a navegação entre páginas (setas e botões) só quando houver mais de uma página (ex.: a partir de 11 itens, com 10 por página).",
              "Sempre exiba a quantidade total de itens na tabela e o intervalo exibido na página (ex.: “1 a 10 de 100”), mesmo com uma página só.",
            ]}
          />
        </DocRow>
        <DocRow example={<PaginationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba a navegação entre páginas quando só há uma página.",
              "Não oculte a contagem de páginas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Lista vazia">
        <DocRow example={<EmptyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Diferencie a lista sem itens da busca sem resultados.",
              "Sem itens, explique o que vai aparecer ali e ofereça a ação para criar o primeiro.",
              "Sem resultados, ofereça a ação para limpar a busca.",
            ]}
          />
        </DocRow>
        <DocRow example={<EmptyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe só o cabeçalho, sem nenhuma mensagem.",
              "Não sugira outra busca quando a lista ainda não tem itens.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Responsividade">
        <DocRow example={<ResponsiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Em espaços menores que 896px, agrupe as ações do Header no menu “Mais ações”.",
              "Na Bulk Action Bar, mantenha até 2 ações visíveis, só com ícone, e agrupe as demais no menu.",
              "No rodapé, use só a Pagination Simple, sem o campo de linhas por página.",
            ]}
          />
        </DocRow>
        <DocRow example={<ResponsiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não tente manter todos os botões visíveis em telas pequenas.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
