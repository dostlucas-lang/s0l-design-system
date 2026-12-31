import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
} from "../layout/doc"
import {
  SampleTokenList,
  TokenName,
  primitiveVar,
  primitivesOf,
} from "../layout/tokens"
import {
  SpaceProximityDoExample,
  SpaceProximityDontExample,
  SpaceScaleExample,
} from "../examples/measure-guidelines"
import { spaceUsage } from "./measure-usage"

// Textos escritos e aprovados, a partir das variáveis do Figma e do uso nos componentes.

function Tokens() {
  return (
    <DocTopic title="Space">
      <p className="max-w-[720px] text-body-medium">
        Os mesmos passos servem a espaços internos (padding) e entre elementos
        (gap). No Tailwind, o número da classe é o valor dividido por 4.
      </p>
      <SampleTokenList
        items={primitivesOf("Space/").map(({ path, value }) => ({
          name: path,
          value: `${value}px`,
          utility: `p-${Number(value) / 4}, gap-${Number(value) / 4}`,
          usage: spaceUsage[path as keyof typeof spaceUsage],
          sample: (
            <span
              className="h-8 rounded-xs bg-background-accent-strong"
              style={{ width: primitiveVar(path) }}
            />
          ),
        }))}
      />
    </DocTopic>
  )
}

export function SpacePage() {
  return (
    <DocPage
      title="Espaçamento"
      description="Uma escala de 14 passos, de 2px a 112px, para os espaços dentro e entre os elementos."
      storyTitle="Foundations/Design Tokens"
      extraTabs={[{ value: "tokens", label: "Tokens", content: <Tokens /> }]}
      accessibility={
        <DocTopic title="Regras gerais">
          <div className="max-w-[720px] text-body-medium">
            <BulletList
              items={[
                "Áreas clicáveis precisam ter pelo menos 24 × 24px, ou espaço em volta que compense (WCAG 2.5.8). Os componentes já cuidam da própria área.",
                "Não fixe a altura de elementos com texto. Use o espaço interno, para que a caixa cresça com a fonte (WCAG 1.4.4 e 1.4.12).",
                "A proximidade não chega ao leitor de tela: agrupe também no código, com títulos, listas ou fieldset (WCAG 1.3.1).",
              ]}
            />
          </div>
        </DocTopic>
      }
    >
      <DocTopic title="Escala">
        <DocRow example={<SpaceScaleExample />}>
          <p>
            Quanto mais relacionados os elementos, menor o espaço entre eles:
          </p>
          <BulletList
            items={[
              <>
                <strong>De 2px a 12px:</strong> Dentro de um componente, como
                entre um ícone e um texto.
              </>,
              <>
                <strong>De 16px a 24px:</strong> Entre os elementos de um bloco
                e nas margens internas dele.
              </>,
              <>
                <strong>A partir de 32px:</strong> Entre blocos e seções da
                página.
              </>,
            ]}
          />
          <p>
            No Tailwind, use a escala padrão, como <TokenName>p-4</TokenName> e{" "}
            <TokenName>gap-6</TokenName>. Só os passos da aba Tokens fazem parte
            do S0L.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Proximidade">
        <DocRow example={<SpaceProximityDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Deixe o espaço entre grupos maior que o espaço dentro deles.",
              "Use o mesmo passo para relações iguais na mesma tela.",
            ]}
          />
        </DocRow>
        <DocRow example={<SpaceProximityDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o mesmo espaço entre tudo.",
              "Não crie valores fora da escala, como 5px ou 18px.",
              "Não mude os espaços internos dos componentes.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
