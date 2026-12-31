// Os breakpoints do Figma (página Tokens, "Breakpoint Tokens", node 4914:85).
// No Figma eles são só uma tabela, e não variáveis: não vêm no snapshot nem em
// styles/tokens.css. Se mudarem lá, mude aqui. Os usos foram escritos
// e aprovados.

export const breakpoints = [
  {
    name: "Small",
    value: 1024,
    // O `lg` do Tailwind tem o mesmo valor.
    utility: "lg:",
    usage:
      "Notebooks pequenos e tablets deitados. É onde começa o layout de desktop, com a navegação lateral visível.",
  },
  {
    name: "Medium",
    value: 1366,
    utility: "min-[85.375rem]:",
    usage:
      "Notebooks comuns. Há espaço para mais colunas ou para um painel ao lado do conteúdo.",
  },
  {
    name: "Large",
    value: 1500,
    utility: "min-[93.75rem]:",
    usage:
      "Notebooks grandes e monitores. Aumente as margens e os espaços antes de aumentar o conteúdo.",
  },
  {
    name: "X-Large",
    value: 1920,
    utility: "min-[120rem]:",
    usage:
      "Monitores Full HD ou maiores. Limite a largura do conteúdo para que as linhas não fiquem longas.",
  },
]
