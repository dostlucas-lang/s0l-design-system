import { tokens } from "@/tokens/data"
import { cssVar, parseAlias, resolve, slug } from "@/tokens/lib"

import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  TokenName,
  TokenRow,
  TokenRows,
  primitiveVar,
  primitivesOf,
} from "../layout/tokens"
import {
  TypographyBodyDoExample,
  TypographyBodyDontExample,
  TypographyFamiliesExample,
  TypographyGroupsExample,
  TypographyHierarchyDoExample,
  TypographyHierarchyDontExample,
} from "../examples/typography-guidelines"
import { fontWeightUsage, textStyleUsage } from "./typography-usage"

// Não há board de texto para Foundations: os textos foram escritos a partir
// das variáveis e dos estilos do Figma e do uso deles nos componentes.

/** Resolve `{Coleção:Caminho}` até o valor, com a primeira referência. */
function follow(alias: string) {
  const ref = parseAlias(alias)
  if (!ref) return { path: alias, value: alias }
  const { value, chain } = resolve(tokens, ref)
  return { path: ref.path, value, target: chain[0]?.path }
}

const styleColumns =
  "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.4fr)]"
const primitiveColumns =
  "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.6fr)]"

function TextStyleList({ group }: { group: string }) {
  return (
    <TokenRows
      headers={["Amostra", "Estilo", "Valor", "Uso"]}
      columns={styleColumns}
    >
      {Object.entries(tokens.styles.text)
        .filter(([name]) => name.startsWith(`${group}/`))
        .map(([name, style]) => {
          const size = follow(style.fontSize)
          const weight = follow(style.fontWeight)
          const id = slug(name)
          return (
            <TokenRow key={name} columns={styleColumns}>
              <span
                aria-hidden
                className="text-text-primary"
                style={{
                  fontSize: `var(${cssVar({ collection: "Device", path: size.path })})`,
                  fontWeight: Number(weight.value),
                  lineHeight: style.lineHeight,
                }}
              >
                {name.split("/")[1]}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-label-medium text-text-primary">
                  {name}
                </span>
                <code className="font-mono text-body-small wrap-anywhere text-text-secondary">
                  text-{id}
                </code>
              </div>
              <div className="flex min-w-0 flex-col gap-1 text-body-small">
                <span className="text-text-primary">
                  {size.value}px, {weight.path.split("/").at(-1)} (
                  {weight.value}), altura de linha {style.lineHeight * 100}%
                </span>
                <span className="wrap-anywhere text-text-secondary">
                  {size.path} → {size.target?.replace("Text/", "")}
                </span>
              </div>
              <p className="text-body-medium text-text-primary">
                {textStyleUsage[name as keyof typeof textStyleUsage]}
              </p>
            </TokenRow>
          )
        })}
    </TokenRows>
  )
}

function Tokens() {
  // Quais estilos usam cada tamanho da escala.
  const stylesBySize = (path: string) =>
    Object.entries(tokens.styles.text)
      .filter(([, style]) => follow(style.fontSize).target === path)
      .map(([name]) => name)

  return (
    <>
      {[
        {
          group: "Heading",
          description:
            "Títulos e números de destaque. Peso Semi Bold e altura de linha de 125%.",
        },
        {
          group: "Body",
          description:
            "Textos de leitura. Peso Regular e altura de linha de 150%.",
        },
        {
          group: "Label",
          description:
            "Textos curtos de interface. Os mesmos tamanhos de Body, com peso Medium, e o X-Small, de 12px, só para componentes compactos.",
        },
      ].map(({ group, description }) => (
        <DocTopic key={group} title={group}>
          <p className="max-w-[720px] text-body-medium">{description}</p>
          <TextStyleList group={group} />
        </DocTopic>
      ))}

      <DocTopic title="Família">
        <p className="max-w-[720px] text-body-medium">
          Os estilos de texto já aplicam a Primary.
        </p>
        <TokenRows
          headers={["Amostra", "Variável", "Uso"]}
          columns={primitiveColumns}
        >
          {primitivesOf("Text/Font Family/").map(({ path, name, value }) => (
            <TokenRow key={path} columns={primitiveColumns}>
              <span
                aria-hidden
                className="text-heading-medium"
                style={{ fontFamily: primitiveVar(path) }}
              >
                {value}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-label-medium">{name}</span>
                <code className="font-mono text-body-small text-text-secondary">
                  font-{slug(name)}
                </code>
              </div>
              <p className="text-body-medium">
                {name === "Primary"
                  ? "Toda a interface."
                  : "Só onde o Figma indicar. Hoje, a extensão do arquivo no ícone do Input File."}
              </p>
            </TokenRow>
          ))}
        </TokenRows>
      </DocTopic>

      <DocTopic title="Tamanho">
        <p className="max-w-[720px] text-body-medium">
          A escala que alimenta os estilos. Não use direto. No código os valores
          são em rem, para acompanhar o tamanho de fonte escolhido no navegador.
        </p>
        <TokenRows
          headers={["Amostra", "Variável", "Usado por"]}
          columns={primitiveColumns}
        >
          {primitivesOf("Text/Font Size/").map(({ path, name, value }) => (
            <TokenRow key={path} columns={primitiveColumns}>
              <span
                aria-hidden
                className="leading-tight"
                style={{ fontSize: primitiveVar(path) }}
              >
                Station Zero
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-label-medium">{name}</span>
                <span className="text-body-small text-text-secondary">
                  {value}px
                </span>
              </div>
              <p className="text-body-medium">
                {stylesBySize(path).join(", ") || "Nenhum estilo de texto."}
              </p>
            </TokenRow>
          ))}
        </TokenRows>
      </DocTopic>

      <DocTopic title="Peso">
        <p className="max-w-[720px] text-body-medium">
          Os estilos usam três pesos. O pacote carrega a Barlow de Light a Bold;
          os outros pesos existem no Figma, mas o navegador mostra o mais
          próximo.
        </p>
        <TokenRows
          headers={["Amostra", "Variável", "Uso"]}
          columns={primitiveColumns}
        >
          {primitivesOf("Text/Font Weight/").map(({ path, name, value }) => {
            const loaded = Number(value) >= 300 && Number(value) <= 700
            return (
              <TokenRow key={path} columns={primitiveColumns}>
                {loaded ? (
                  <span
                    aria-hidden
                    className="text-heading-small"
                    style={{ fontWeight: Number(value) }}
                  >
                    Station Zero
                  </span>
                ) : (
                  <span className="text-body-small text-text-secondary">
                    Não carregado
                  </span>
                )}
                <div className="flex flex-col gap-1">
                  <span className="text-label-medium">{name}</span>
                  <span className="text-body-small text-text-secondary">
                    {value}
                  </span>
                </div>
                <p className="text-body-medium">
                  {fontWeightUsage[name] ?? "Nenhum estilo de texto."}
                </p>
              </TokenRow>
            )
          })}
        </TokenRows>
      </DocTopic>
    </>
  )
}

function Accessibility() {
  return (
    <DocTopic title="Regras gerais">
      <div className="max-w-[720px] text-body-medium">
        <BulletList
          items={[
            <>
              O estilo é só visual. Escolha a tag pela estrutura da página (
              <TokenName>h1</TokenName>, <TokenName>h2</TokenName>,{" "}
              <TokenName>p</TokenName>), sem pular níveis de título, e aplique o
              estilo por cima (WCAG 1.3.1).
            </>,
            "Os tamanhos são em rem. Não fixe a altura de caixas com texto: ele precisa caber com a fonte em 200% (WCAG 1.4.4).",
            "Deixe a caixa crescer se a pessoa aumentar o espaço entre linhas, letras e palavras (WCAG 1.4.12).",
            "Texto abaixo de 24px precisa de contraste de 4,5:1 com o fundo; a partir de 24px, 3:1 (WCAG 1.4.3). Os pares aprovados estão na aba Acessibilidade de Cores.",
            "Não use tamanhos abaixo de Body/Small e Label/Small (14px) em telas. Label/X-Small (12px) é só para componentes compactos, como o Badge e a Bottom Bar.",
            "Alinhe parágrafos à esquerda e limite as linhas a cerca de 80 caracteres.",
          ]}
        />
      </div>
    </DocTopic>
  )
}

export function TypographyPage() {
  return (
    <DocPage
      title="Tipografia"
      description="Onze estilos de texto, em três grupos, cobrem toda a interface. Cada um define tamanho, peso e altura de linha juntos."
      storyTitle="Foundations/Design Tokens"
      extraTabs={[{ value: "tokens", label: "Tokens", content: <Tokens /> }]}
      accessibility={<Accessibility />}
    >
      <DocTopic title="Famílias">
        <DocRow example={<TypographyFamiliesExample />}>
          <TermList
            items={[
              {
                term: "Primary (Barlow)",
                description: "A fonte de toda a interface. Padrão.",
              },
              {
                term: "Secondary (Inter)",
                description:
                  "Fonte de apoio. Use só onde o Figma indicar, nunca para variar o visual.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Grupos de estilos">
        <DocRow example={<TypographyGroupsExample />}>
          <TermList
            items={[
              {
                term: "Heading",
                description: "Títulos e números de destaque.",
              },
              { term: "Body", description: "Textos de leitura." },
              {
                term: "Label",
                description:
                  "Textos curtos de interface: botões, nomes de campos, abas.",
              },
            ]}
          />
          <p>
            No Tailwind, a classe tem o nome do estilo, como{" "}
            <TokenName>text-heading-medium</TokenName>. Combine com uma cor de
            texto: <TokenName>text-text-primary</TokenName>.
          </p>
          <p>
            Os tamanhos ficam na coleção Device do Figma, que hoje tem um só
            modo (Large): são os mesmos em qualquer tela.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Hierarquia">
        <DocRow example={<TypographyHierarchyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use um Heading/Large por tela, no título da página, e tamanhos menores para as seções.",
              "Diferencie textos vizinhos pelo estilo e pela cor, como Text/Primary no título e Text/Secondary na descrição.",
            ]}
          />
        </DocRow>
        <DocRow example={<TypographyHierarchyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Heading/X-Large no título da página. Ele é para números de destaque e páginas de apresentação.",
              "Não use um título de seção maior que o da página.",
              "Não crie tamanhos, pesos ou alturas de linha fora dos estilos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Body ou Label?">
        <DocRow example={<TypographyBodyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Body em frases e parágrafos.",
              "Use Label em textos curtos, de uma linha, que nomeiam algo ou acionam uma ação.",
            ]}
          />
        </DocRow>
        <DocRow example={<TypographyBodyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Label em parágrafos: com tudo em destaque, nada se destaca.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
