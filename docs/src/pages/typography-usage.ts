import type { TextStyleName } from "../layout/token-names"

// O uso de cada estilo de texto do Figma. Cada estilo tem uma variável de
// tamanho própria na coleção Device, então o uso vale para os dois. Escrito a
// partir de guidelines/foundations/typography.md e do uso nos componentes.
// Textos escritos e aprovados.

export const textStyleUsage = {
  "Heading/X-Large":
    "Números de maior destaque, como o Stats, e títulos de páginas de apresentação.",
  "Heading/Large": "Título da página. Use um só por tela.",
  "Heading/Medium":
    "Título de seção e números de destaque, como o total do Chart Donut.",
  "Heading/Small": "Título de painéis e camadas: Modal, Drawer, Bottom Sheet.",
  "Body/Large": "Parágrafo de abertura, logo abaixo do título da página.",
  "Body/Medium":
    "Texto padrão: parágrafos, conteúdo de campos, listas e tabelas.",
  "Body/Small":
    "Texto de apoio: legendas, metadados, ajuda e erro dos campos. É o menor tamanho para leitura.",
  // Sem uso nos componentes.
  "Label/Large":
    "Texto curto de interface em maior destaque, ao lado de Body/Large.",
  "Label/Medium":
    "Texto curto de interface: Button, Link, Tabs, título do Card e do List Item.",
  "Label/Small":
    "Texto curto em espaços compactos: label dos campos, Tag, Chip, Tooltip.",
  "Label/X-Small":
    "Só dentro de componentes compactos: a contagem do Badge e a label da Bottom Bar.",
} satisfies Record<TextStyleName, string>

/** Uso dos pesos da coleção Primitives. Sem texto: o peso não é usado. */
export const fontWeightUsage: Record<string, string> = {
  Regular: "Estilos Body.",
  Medium: "Estilos Label.",
  "Semi Bold": "Estilos Heading e trechos em destaque dentro de um parágrafo.",
}
