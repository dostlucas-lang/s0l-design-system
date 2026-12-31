import type { SemanticColor } from "../layout/token-names"

// O uso de cada token semântico de cor (coleção Mode do Figma). As variáveis
// não têm descrição no Figma: os textos foram escritos a partir de onde os
// componentes usam cada token. Os marcados com "sem uso nos componentes"
// seguem o papel do nome e dos tokens irmãos. Textos escritos e aprovados.

export const colorUsage = {
  // Texto
  "Text/Primary": "Títulos, texto corrido e valores. É a cor padrão do texto.",
  "Text/Secondary":
    "Texto de apoio: descrições, legendas, metadados e placeholders.",
  "Text/Inverse/Primary":
    "Texto principal sobre Background/Inverse/Primary, como no Toast e no Tooltip.",
  "Text/Inverse/Secondary":
    "Texto de apoio sobre Background/Inverse/Primary, como o atalho (Kbd) dentro do Tooltip.",
  "Text/Inverse/Disabled":
    "Texto desabilitado sobre Background/Inverse/Primary, como o Button e o Link nas versões para fundo invertido.",
  "Text/On Color":
    "Texto sobre fundos Strong (Accent e status), como o Button Primary e a Tag Strong. É branco nos dois temas.",
  "Text/On White":
    "Texto sobre Background/White, que continua branco no tema escuro, como o Badge sobre uma cor.",
  "Text/Read Only":
    "Valor e label de campos e controles somente leitura. Tem contraste de texto normal, porque o conteúdo ainda precisa ser lido.",
  "Text/Disabled":
    "Texto de elementos desabilitados. Não use em informação que a pessoa precisa ler.",
  "Text/Accent/Standard":
    "Texto na cor de destaque em tamanhos de corpo: links, aba ativa, item selecionado.",
  // Sem uso nos componentes.
  "Text/Accent/Display":
    "Texto na cor de destaque em tamanhos grandes (24px ou mais): títulos e números em evidência.",
  "Text/Info/Standard":
    "Texto informativo em tamanhos de corpo, como na Tag e no Alert Info.",
  // Sem uso nos componentes.
  "Text/Info/Display":
    "Título ou número informativo em tamanhos grandes (24px ou mais).",
  "Text/Success/Standard":
    "Texto de sucesso em tamanhos de corpo: confirmação, variação positiva no Stats.",
  // Sem uso nos componentes (só no resumo da aba Acessibilidade das docs).
  "Text/Success/Display":
    "Título ou número de resultado positivo em tamanhos grandes (24px ou mais).",
  "Text/Warning/Standard":
    "Texto de atenção em tamanhos de corpo, como na Tag e no Alert Warning.",
  // Sem uso nos componentes (só no resumo da aba Acessibilidade das docs).
  "Text/Warning/Display":
    "Título ou número que pede atenção em tamanhos grandes (24px ou mais).",
  "Text/Danger/Standard":
    "Texto de erro em tamanhos de corpo: mensagem de erro dos campos, ação destrutiva no Dropdown, variação negativa no Stats.",
  // Sem uso nos componentes (só no resumo da aba Acessibilidade das docs).
  "Text/Danger/Display":
    "Título ou número crítico em tamanhos grandes (24px ou mais).",

  // Ícone
  "Icon/Primary":
    "Ícones principais, com o mesmo peso do texto: fechar, navegar, valor de um campo.",
  "Icon/Secondary":
    "Ícones de apoio ao lado de um texto: chevrons, ícone à esquerda de campos e itens de lista. Também é o contorno do Checkbox e do Radio Button.",
  "Icon/Inverse/Primary":
    "Ícones sobre Background/Inverse/Primary, como o fechar do Toast.",
  "Icon/Inverse/Secondary":
    "Ícones de apoio sobre Background/Inverse/Primary, como os do Kbd dentro do Tooltip.",
  "Icon/Inverse/Disabled":
    "Ícones desabilitados sobre Background/Inverse/Primary.",
  "Icon/On Color":
    "Ícones sobre fundos Strong (Accent e status): o ícone do Button Primary, a marca do Checkbox.",
  // Sem uso nos componentes.
  "Icon/On White":
    "Ícones sobre Background/White, que continua branco no tema escuro. Par de Text/On White.",
  "Icon/Read Only":
    "Ícones e controles somente leitura: ícone de um campo, marca e contorno do Checkbox e do Radio Button.",
  "Icon/Disabled": "Ícones e controles desabilitados.",
  "Icon/Accent/Standard":
    "Ícones na cor de destaque junto de um texto: link, aba ativa, Icon Colors Accent.",
  "Icon/Accent/Display":
    "Marcas gráficas de destaque sem texto: o ponto do Badge, a barra do Level Indicator.",
  "Icon/Info/Standard":
    "Ícones informativos junto de um texto, como no Alert e na Tag Info.",
  "Icon/Info/Display":
    "Marcas gráficas informativas sem texto, como no Badge e no Level Indicator.",
  "Icon/Success/Standard":
    "Ícones de sucesso junto de um texto, como no Alert, na Tag e no Stats.",
  "Icon/Success/Display":
    "Marcas gráficas de sucesso sem texto, como no Badge e no Level Indicator.",
  "Icon/Warning/Standard":
    "Ícones de atenção junto de um texto, como no Alert e na Tag Warning.",
  "Icon/Warning/Display":
    "Marcas gráficas de atenção sem texto, como no Badge e no Level Indicator.",
  "Icon/Danger/Standard":
    "Ícones de erro ou de ação destrutiva junto de um texto, como no Alert e no Dropdown.",
  "Icon/Danger/Display":
    "Marcas gráficas de erro sem texto, como no Badge e no Level Indicator.",

  // Fundo
  "Background/Primary":
    "Fundo da página e das camadas que abrem sobre ela: Modal, Drawer, Bottom Sheet, Dropdown.",
  "Background/Secondary":
    "Áreas de apoio dentro da página: seções, painéis laterais, trilha da barra de rolagem, teclas (Kbd).",
  "Background/Surface":
    "Superfícies de conteúdo sobre a página: Card, List Item, campos, Bottom Bar. No tema escuro é translúcido e clareia o fundo que está embaixo.",
  "Background/White":
    "Superfície que precisa ser branca nos dois temas, como o Badge sobre uma cor. Use com Text/On White e Icon/On White.",
  "Background/Hover":
    "Camada de hover sobre elementos neutros: Card, List Item, item do Dropdown, Button Ghost.",
  "Background/Pressed": "Camada de pressed sobre elementos neutros.",
  "Background/Overlay":
    "Véu que cobre a tela atrás do Modal, do Drawer e do Bottom Sheet (Backdrop).",
  "Background/Disabled/Soft":
    "Fundo desabilitado de baixo contraste e trilhas vazias: Tag e Tile desabilitados, trilha da Progress Bar e do Slider.",
  "Background/Disabled/Strong":
    "Fundo desabilitado de elementos que são preenchidos quando ativos, como o Button Primary e o Chip. Também o Skeleton e os indicadores inativos do Carousel.",
  "Background/Inverse/Primary":
    "Superfícies que se destacam por inverter o tema: Toast, Tooltip, barra de ações em massa do Data Table.",
  "Background/Inverse/Secondary":
    "Áreas de apoio dentro de uma superfície invertida, como o Kbd no Tooltip.",
  "Background/Inverse/Hover":
    "Camada de hover sobre uma superfície invertida, como o Button dentro da barra de ações em massa.",
  "Background/Inverse/Pressed":
    "Camada de pressed sobre uma superfície invertida.",
  "Background/Accent/Soft":
    "Destaque suave: aba ativa, intervalo do Calendar, Alert Brand, Tag e Icon Colors Accent.",
  "Background/Accent/Strong":
    "Preenchimento de maior destaque: Button Primary, controles marcados, Chip selecionado. Use com Text/On Color e Icon/On Color.",
  "Background/Accent/Hover":
    "Camada de hover sobre elementos na cor de destaque, como o item ativo da Bottom Bar e a área do Input File.",
  // Sem uso nos componentes.
  "Background/Accent/Pressed":
    "Camada de pressed sobre elementos na cor de destaque. Par de Background/Accent/Hover.",
  "Background/Info/Soft":
    "Fundo de mensagens informativas: Alert, Tag e Icon Colors Info.",
  "Background/Info/Strong":
    "Preenchimento informativo de maior destaque, como a Tag Strong. Use com Text/On Color.",
  // Sem uso nos componentes.
  "Background/Info/Hover":
    "Camada de hover sobre elementos interativos informativos.",
  // Sem uso nos componentes.
  "Background/Info/Pressed":
    "Camada de pressed sobre elementos interativos informativos.",
  "Background/Success/Soft":
    "Fundo de mensagens de sucesso: Alert, Tag e Icon Colors Success.",
  "Background/Success/Strong":
    "Preenchimento de sucesso de maior destaque: Tag Strong, etapa concluída do Stepper. Use com Text/On Color.",
  // Sem uso nos componentes.
  "Background/Success/Hover":
    "Camada de hover sobre elementos interativos de sucesso.",
  // Sem uso nos componentes.
  "Background/Success/Pressed":
    "Camada de pressed sobre elementos interativos de sucesso.",
  "Background/Warning/Soft":
    "Fundo de mensagens de atenção: Alert, Tag e Icon Colors Warning.",
  "Background/Warning/Strong":
    "Preenchimento de atenção de maior destaque, como a Tag Strong. Use com Text/On Color.",
  // Sem uso nos componentes.
  "Background/Warning/Hover":
    "Camada de hover sobre elementos interativos de atenção.",
  // Sem uso nos componentes.
  "Background/Warning/Pressed":
    "Camada de pressed sobre elementos interativos de atenção.",
  "Background/Danger/Soft":
    "Fundo de mensagens de erro: Alert, Tag e Icon Colors Danger.",
  "Background/Danger/Strong":
    "Preenchimento crítico de maior destaque: Button Primary destrutivo, Tag Strong. Use com Text/On Color.",
  "Background/Danger/Hover":
    "Camada de hover sobre ações destrutivas sem preenchimento: Button Secondary e Ghost, item do Dropdown.",
  "Background/Danger/Pressed":
    "Camada de pressed sobre ações destrutivas sem preenchimento.",

  // Borda
  "Border/Primary":
    "Contorno de campos, como o Input Text e o Input File, e divisores do header e do footer do Dropdown.",
  "Border/Secondary":
    "Divisores e contorno de superfícies: Divider, Card, Modal, linhas da Table. É a borda padrão.",
  "Border/Strong":
    "Linhas que precisam de contraste máximo: marcador e linha da Timeline, linha do ponto ativo no Chart Line.",
  "Border/Inverse/Primary":
    "Contorno de controles sobre Background/Inverse/Primary, como o Button Secondary desabilitado.",
  "Border/Inverse/Secondary":
    "Divisores e contornos suaves sobre Background/Inverse/Primary, como o Kbd no Tooltip.",
  "Border/Inverse/Strong":
    "Contorno de maior contraste sobre Background/Inverse/Primary, como o Button Secondary.",
  "Border/Disabled/Soft":
    "Contorno de elementos desabilitados e de campos somente leitura.",
  // Sem uso nos componentes.
  "Border/Disabled/Strong":
    "Contorno desabilitado que ainda precisa delimitar a área, quando o Soft some no fundo.",
  "Border/Accent/Soft":
    "Contorno de elementos com Background/Accent/Soft, como o Alert, a Tag e o Avatar.",
  "Border/Accent/Strong":
    "Anel de foco dos componentes e contorno do Input File no hover e ao arrastar um arquivo.",
  "Border/Info/Soft":
    "Contorno de elementos com Background/Info/Soft, como o Alert e a Tag.",
  // Sem uso nos componentes.
  "Border/Info/Strong":
    "Contorno informativo que precisa ser percebido sozinho, sem um fundo de apoio.",
  "Border/Success/Soft":
    "Contorno de elementos com Background/Success/Soft, como o Alert e a Tag.",
  // Sem uso nos componentes.
  "Border/Success/Strong":
    "Contorno de sucesso que precisa ser percebido sozinho, como um campo validado.",
  "Border/Warning/Soft":
    "Contorno de elementos com Background/Warning/Soft, como o Alert e a Tag.",
  // Sem uso nos componentes.
  "Border/Warning/Strong":
    "Contorno de atenção que precisa ser percebido sozinho, sem um fundo de apoio.",
  "Border/Danger/Soft":
    "Contorno de elementos com Background/Danger/Soft, como o Alert e a Tag.",
  "Border/Danger/Strong":
    "Contorno de campos com erro e anel de foco de ações destrutivas.",

  // Button
  "Button/Primary/Standard/Background":
    "Fundo do Button Primary e do dia selecionado no Calendar.",
  "Button/Primary/Standard/Label": "Label sobre o fundo Primary.",
  "Button/Primary/Standard/Icon": "Ícone sobre o fundo Primary.",
  // Os três Primary/Danger: sem uso nos componentes. O Button usa os tokens de
  // mesmo valor, Background/Danger/Strong, Text/On Color e Icon/On Color.
  "Button/Primary/Danger/Background": "Fundo do Button Primary destrutivo.",
  "Button/Primary/Danger/Label": "Label do Button Primary destrutivo.",
  "Button/Primary/Danger/Icon": "Ícone do Button Primary destrutivo.",
  "Button/Secondary/Standard/Border":
    "Contorno do Button Secondary e do Chip não selecionado.",
  "Button/Secondary/Standard/Label":
    "Label do Button Secondary e do Chip não selecionado.",
  "Button/Secondary/Standard/Icon":
    "Ícone do Button Secondary e do Chip não selecionado.",
  "Button/Secondary/Danger/Border": "Contorno do Button Secondary destrutivo.",
  "Button/Secondary/Danger/Label": "Label do Button Secondary destrutivo.",
  "Button/Secondary/Danger/Icon": "Ícone do Button Secondary destrutivo.",
  "Button/Ghost/Standard/Label": "Label do Button Ghost.",
  "Button/Ghost/Standard/Icon": "Ícone do Button Ghost.",
  "Button/Ghost/Danger/Label": "Label do Button Ghost destrutivo.",
  "Button/Ghost/Danger/Icon": "Ícone do Button Ghost destrutivo.",

  // Gráficos
  "Chart/1": "Primeira série. É a cor de um gráfico com uma série só.",
  "Chart/2": "Segunda série.",
  "Chart/3": "Terceira série.",
  "Chart/4": "Quarta série.",
  "Chart/5": "Quinta série.",
  "Chart/6": "Sexta série.",
  "Chart/7": "Sétima série.",
  "Chart/8": "Oitava série.",
  "Chart/9": "Nona série.",
  "Chart/10": "Décima série. Depois dela, a sequência recomeça na primeira.",

  // Gradiente (sem uso nos componentes)
  "Gradient/Background App/Initial":
    "Início do gradiente de fundo do aplicativo.",
  "Gradient/Background App/Final": "Fim do gradiente de fundo do aplicativo.",

  // Progress Bar
  "Progress Bar/Gradient/Start":
    "Início do preenchimento em gradiente da Progress Bar, à esquerda.",
  "Progress Bar/Gradient/End":
    "Fim do preenchimento em gradiente da Progress Bar, à direita, onde está o progresso atual.",

  // Toast
  "Toast/Icon/Accent":
    "Ícone e decoração do Toast Accent, sobre o fundo invertido.",
  "Toast/Icon/Info":
    "Ícone e decoração do Toast Info, sobre o fundo invertido.",
  "Toast/Icon/Success":
    "Ícone e decoração do Toast Success, sobre o fundo invertido.",
  "Toast/Icon/Warning":
    "Ícone e decoração do Toast Warning, sobre o fundo invertido.",
  "Toast/Icon/Danger":
    "Ícone e decoração do Toast Danger, sobre o fundo invertido.",

  // Sombra
  Shadow:
    "Cor de todas as sombras do DS, de shadow-xs a shadow-xl. Não use em texto, fundo ou borda.",
} satisfies Record<SemanticColor, string>
