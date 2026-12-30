// O texto de "Table ou Data Table?" (node 1098:14295), igual nas duas páginas.
export const tableOrDataTable = [
  {
    term: "Table",
    description:
      "É a estrutura base de dados tabulares, composta por células organizadas em linhas e colunas, incluindo cabeçalhos de coluna e linhas de conteúdo. É responsável apenas pela exibição dos dados, sem contemplar elementos de contexto ou controle adicionais. É indicada para cenários simples, com baixo volume de dados e sem necessidade de interação avançada.",
  },
  {
    term: "Data Table",
    description: (
      <>
        É o conjunto completo formado por{" "}
        <strong className="font-semibold">Header + Table + Pagination</strong>.
        Enquanto a Table resolve a organização visual dos dados, a Data Table
        resolve a experiência completa de manipulação e exploração desses dados.
        Pode ser entendida como uma camada de contexto e controle sobre a Table,
        ampliando sua capacidade de uso em interfaces mais robustas.
      </>
    ),
  },
]
