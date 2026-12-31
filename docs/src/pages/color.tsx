import { isColor } from "@/tokens/lib"

import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  AccentTokenList,
  ColorTokenList,
  PaletteFamily,
  TokenName,
  mode,
  primitives,
} from "../layout/tokens"
import {
  ColorAccentExample,
  ColorEmphasisExample,
  ColorLayersExample,
  ColorNameExample,
  ColorPairsDoExample,
  ColorPairsDontExample,
  ColorStatusDoExample,
  ColorStatusDontExample,
  ColorThemesDoExample,
  ColorThemesDontExample,
} from "../examples/color-guidelines"
import { ColorAccessibility } from "./color-accessibility"
import { colorUsage } from "./color-usage"

// Não há board de texto para Foundations: os textos foram escritos a partir
// das variáveis do Figma e do uso delas nos componentes.

/** Os grupos da coleção Mode (a primeira parte do nome), na ordem do Figma. */
const semanticGroups: Record<string, { title: string; description: string }> = {
  Text: {
    title: "Texto",
    description:
      "Cor de textos. Standard serve a tamanhos de corpo; Display, só a partir de 24px.",
  },
  Icon: {
    title: "Ícone",
    description:
      "Cor de ícones e de marcas gráficas pequenas. Segue os mesmos papéis de Texto: um ícone ao lado de um texto usa o token de mesmo nome.",
  },
  Background: {
    title: "Fundo",
    description:
      "Cor de páginas, superfícies e preenchimentos. Hover e Pressed são translúcidos: ficam por cima do fundo do elemento, sem substituí-lo.",
  },
  Border: {
    title: "Borda",
    description: "Cor de contornos, divisores e do anel de foco.",
  },
  Button: {
    title: "Button",
    description:
      "Tokens do próprio componente. Use só ao criar algo que precise acompanhar o Button.",
  },
  Chart: {
    title: "Gráficos",
    description:
      "Cores das séries, na ordem em que devem ser usadas para que cores vizinhas se diferenciem. Os componentes de gráfico já seguem essa ordem.",
  },
  Gradient: {
    title: "Gradiente",
    description: "Fundo decorativo do aplicativo. Os dois são usados juntos.",
  },
  "Progress Bar": {
    title: "Progress Bar",
    description: "Tokens do próprio componente. Os dois são usados juntos.",
  },
  Toast: {
    title: "Toast",
    description:
      "Tokens do próprio componente, ajustados para o fundo invertido.",
  },
  Shadow: {
    title: "Sombra",
    description:
      "Cor usada dentro dos estilos de sombra. Aplique o estilo, não a cor.",
  },
}

const semanticPaths = Object.keys(mode.variables)

const paletteFamilies = new Map<string, string[]>()
for (const [name, value] of Object.entries(primitives.variables)) {
  if (Array.isArray(value) || !isColor(value)) continue
  // White e Black, sem família, ficam juntos com as versões do White.
  const family = /^(White|Black|Transparent)/.test(name)
    ? "Base"
    : name
        .split("/")
        .slice(0, name.startsWith("Brand/") ? 2 : 1)
        .join(" ")
  paletteFamilies.set(family, [...(paletteFamilies.get(family) ?? []), name])
}

function SemanticTokens() {
  // Um grupo novo no Figma aparece com o próprio nome, até ganhar um texto.
  const groups = [...new Set(semanticPaths.map((path) => path.split("/")[0]))]
  return groups.map((group) => (
    <DocTopic key={group} title={semanticGroups[group]?.title ?? group}>
      <p className="max-w-[720px] text-body-medium">
        {semanticGroups[group]?.description}
      </p>
      <ColorTokenList
        usage={colorUsage}
        paths={semanticPaths.filter((path) => path.split("/")[0] === group)}
      />
    </DocTopic>
  ))
}

function Palette() {
  return (
    <>
      <DocTopic title="Primitivas">
        <p className="max-w-[720px] text-body-medium">
          Os valores brutos da paleta, da coleção Primitives. Não mudam com o
          tema. Existem para alimentar os tokens semânticos: em telas e
          componentes, use o token semântico.
        </p>
        <div className="flex flex-col gap-10">
          {[...paletteFamilies].map(([family, names]) => (
            <div key={family} className="flex flex-col gap-4">
              <h3 className="text-heading-small text-text-primary">{family}</h3>
              <PaletteFamily names={names} />
            </div>
          ))}
        </div>
      </DocTopic>
      <DocTopic title="Variáveis de Accent">
        <p className="max-w-[720px] text-body-medium">
          A ponte entre a paleta e os tokens Accent: cada variável tem uma cor
          para cada um dos nove modos. Não use direto; use o token semântico
          indicado.
        </p>
        <AccentTokenList />
      </DocTopic>
    </>
  )
}

export function ColorPage() {
  return (
    <DocPage
      title="Cores"
      description="As cores do S0L são tokens com um papel definido. Escolha pelo papel, e o tema claro, o escuro e a cor de destaque se ajustam sozinhos."
      storyTitle="Foundations/Design Tokens"
      extraTabs={[
        {
          value: "tokens",
          label: "Tokens semânticos",
          content: <SemanticTokens />,
        },
        { value: "palette", label: "Paleta", content: <Palette /> },
      ]}
      accessibility={<ColorAccessibility />}
    >
      <DocTopic title="Estrutura">
        <DocRow example={<ColorLayersExample />}>
          <p>
            As cores são variáveis do Figma em três coleções. Cada uma aponta
            para a seguinte:
          </p>
          <TermList
            items={[
              {
                term: "Mode",
                description:
                  "Os tokens semânticos, com um valor para o tema claro e outro para o escuro. São os únicos usados em telas e componentes.",
              },
              {
                term: "Accent",
                description:
                  "A cor de destaque, com nove opções. Alimenta só os tokens Accent.",
              },
              {
                term: "Primitives",
                description: "A paleta, com os valores brutos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Nome do token">
        <DocRow example={<ColorNameExample />}>
          <TermList
            items={[
              {
                term: "Propriedade",
                description:
                  "Onde a cor entra: Text, Icon, Background, Border.",
              },
              {
                term: "Intenção",
                description:
                  "O que ela comunica: Accent, Info, Success, Warning, Danger, ou um papel neutro, como Primary e Inverse.",
              },
              {
                term: "Ênfase ou estado",
                description:
                  "Soft, Strong, Standard, Display, Hover, Pressed. Nem todo token tem.",
              },
            ]}
          />
          <p>
            No Tailwind, a classe é a propriedade CSS seguida do nome:{" "}
            <TokenName>bg-background-danger-soft</TokenName>,{" "}
            <TokenName>text-text-primary</TokenName>. Ícones também usam{" "}
            <TokenName>text-</TokenName>.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Ênfase">
        <DocRow example={<ColorEmphasisExample />}>
          <BulletList
            items={[
              <>
                <strong>Soft:</strong> Fundo ou borda suave, para mensagens e
                destaques que convivem com o resto da tela.
              </>,
              <>
                <strong>Strong:</strong> Preenchimento intenso, para o que
                precisa ser visto primeiro. Em bordas, contorno que se percebe
                sozinho.
              </>,
              <>
                <strong>Standard:</strong> Textos em tamanhos de corpo e os
                ícones ao lado deles.
              </>,
              <>
                <strong>Display:</strong> Textos a partir de 24px e marcas
                gráficas sem texto. Mais vivo, com menos contraste.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Accent">
        <DocRow example={<ColorAccentExample />}>
          <p>
            A cor de destaque marca a ação principal, a seleção e o foco. Brand
            é o padrão. Para trocar, use{" "}
            <TokenName>data-accent="teal"</TokenName> em qualquer elemento: tudo
            dentro dele acompanha.
          </p>
          <BulletList
            items={[
              "Escolha uma cor de destaque por produto ou área da marca.",
              "Não misture cores de destaque na mesma tela.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Token semântico ou primitiva?">
        <DocRow example={<ColorThemesDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use tokens semânticos em telas e componentes. Eles mudam com o tema.",
              "Escolha pelo papel, e não pela aparência: um divisor usa Border/Secondary, mesmo que outro token tenha a mesma cor hoje.",
            ]}
          />
        </DocRow>
        <DocRow example={<ColorThemesDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use primitivas, como Gray/900, nem valores soltos, como #0f112b. Eles ficam iguais no tema escuro.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Cores de status">
        <DocRow example={<ColorStatusDoExample />}>
          <GuidanceLabel kind="do" />
          <p>Use cada cor só com o significado dela:</p>
          <BulletList
            items={[
              <>
                <strong>Info:</strong> Informação ou orientação.
              </>,
              <>
                <strong>Success:</strong> Confirmação ou resultado positivo.
              </>,
              <>
                <strong>Warning:</strong> Atenção, algo que pode dar errado.
              </>,
              <>
                <strong>Danger:</strong> Erro ou ação destrutiva.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ColorStatusDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use uma cor que contradiz a mensagem.",
              "Não use cores de status para decorar ou separar categorias. Há duas exceções: o Ribbon do Accordion e do List Item, que pode usá-las para indicar categorias, e o Avatar, que usa cores parecidas só para diferenciar pessoas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Combinação de texto e fundo">
        <DocRow example={<ColorPairsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Sobre fundos Strong, use On Color.",
              "Sobre fundos Soft, use Standard da mesma intenção ou Text/Primary.",
              "Sobre Background/Inverse/Primary, use os tokens Inverse.",
            ]}
          />
        </DocRow>
        <DocRow example={<ColorPairsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Standard sobre fundos Strong.",
              "Não use Display em textos pequenos nem sobre fundos Soft.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
