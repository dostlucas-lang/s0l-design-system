import type {
  BorderRadiusName,
  BorderWidthName,
  ShadowName,
  SpaceName,
} from "../layout/token-names"

// O uso dos tokens de espaço, borda e sombra. Como nas cores, o Figma não tem
// descrição: textos escritos a partir do uso nos componentes. Os marcados com
// "sem uso nos componentes" foram deduzidos da escala. Textos escritos e
// aprovados.

export const spaceUsage = {
  "Space/100":
    "Ajustes finos: respiro vertical de elementos compactos, como a Tag e o Chip.",
  "Space/200":
    "Entre partes de um elemento pequeno e respiro interno de Badge, Kbd e Tooltip.",
  "Space/300":
    "Entre um ícone e o texto dele, entre a label e o campo e em volta dos itens do Dropdown.",
  "Space/400":
    "Lateral interna dos campos e espaço entre o ícone e o texto de Alert e Toast.",
  "Space/500":
    "Espaço interno de Card, Alert e Popover, e entre elementos relacionados. Na dúvida, comece por ele.",
  "Space/600":
    "Espaço interno de Modal e Drawer, e entre blocos diferentes de um mesmo conteúdo.",
  // Do Space/700 em diante, só o 800 e o 1000 têm uso nos componentes.
  "Space/700": "Entre grupos de conteúdo dentro de uma seção.",
  "Space/800":
    "Entre partes independentes de um bloco, como o gráfico e a legenda do Chart Donut e as etapas da Timeline.",
  "Space/900": "Entre seções em telas menores.",
  "Space/1000":
    "Respiro em volta de um conteúdo isolado, como a mensagem de uma Table vazia.",
  "Space/1100": "Entre seções de uma página.",
  "Space/1200": "Entre seções de páginas com pouco conteúdo.",
  "Space/1300":
    "Acima e abaixo de uma seção de destaque, como a abertura de uma página.",
  "Space/1400":
    "O maior respiro, para páginas de apresentação em telas largas.",
} satisfies Record<SpaceName, string>

export const borderWidthUsage = {
  "Border/Width/None":
    "Remove a borda, como num elemento que já se separa pelo fundo.",
  "Border/Width/Small":
    "A espessura padrão: campos, Card, Divider, Button Secondary.",
  "Border/Width/Medium":
    "Contorno de controles pequenos, que precisam ser vistos sozinhos: Checkbox e Radio Button.",
  "Border/Width/Large":
    "Anel de foco dos componentes, a 2px de distância do elemento. Não use como contorno comum.",
} satisfies Record<BorderWidthName, string>

export const borderRadiusUsage = {
  "Border/Radius/None":
    "Lados que encostam em outro elemento ou na borda da tela, como o meio de um intervalo no Calendar.",
  "Border/Radius/X-Small":
    "Áreas muito pequenas, como o foco em volta de um ícone ou de um texto clicável.",
  "Border/Radius/Small":
    "Elementos pequenos: Checkbox, Kbd, Link e itens do Breadcrumb.",
  "Border/Radius/Medium":
    "O raio padrão: Button, campos, Card, Alert, Dropdown, Modal.",
  // Sem uso nos componentes.
  "Border/Radius/Large":
    "Contêineres que envolvem elementos com raio Medium a uma distância pequena.",
  "Border/Radius/X-Large":
    "Superfícies grandes presas a um lado da tela, como o topo do Bottom Sheet.",
  "Border/Radius/Pill":
    "Formas de pílula ou círculo: Tag, Chip, Badge, Avatar, Radio Button, Toggle Switch.",
  "Border/Radius/Focus":
    "Só para o anel de foco de elementos sem raio próprio, como o List Item. É o raio Medium mais os 2px de distância do anel.",
} satisfies Record<BorderRadiusName, string>

export const shadowUsage = {
  "Shadow/X-Small":
    "Superfícies apoiadas na página: Card, List Item com contêiner e o controle do Slider.",
  "Shadow/Small":
    "Elementos pequenos que se destacam da página: Tile, Tooltip.",
  "Shadow/Medium":
    "Painéis que abrem a partir de um elemento: Dropdown, Popover.",
  "Shadow/Large":
    "Barras e painéis fixos na parte de baixo da tela: Bottom Bar, Bottom Sheet.",
  "Shadow/X-Large":
    "Camadas que interrompem a tarefa e cobrem a tela: Modal, Drawer.",
} satisfies Record<ShadowName, string>
