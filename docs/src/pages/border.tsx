import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { SampleTokenList, primitiveVar, primitivesOf } from "../layout/tokens"
import {
  BorderNestedDoExample,
  BorderNestedDontExample,
  BorderRadiusExample,
  BorderWidthExample,
} from "../examples/measure-guidelines"
import { borderRadiusUsage, borderWidthUsage } from "./measure-usage"

// Textos escritos e aprovados, a partir das variáveis do Figma e do uso nos componentes.
// A tabela "Border Radius" da página Tokens do Figma mostra Focus com 6px, mas
// a variável tem 10px: vale a variável, que é a usada nos componentes.

const widthUtilities: Record<string, string> = {
  None: "border-0",
  Small: "border",
  Medium: "border-2",
  Large: "outline-3",
}

const radiusUtilities: Record<string, string> = {
  None: "rounded-none",
  "X-Small": "rounded-xs",
  Small: "rounded-sm",
  Medium: "rounded-md",
  Large: "rounded-lg",
  "X-Large": "rounded-xl",
  Pill: "rounded-full",
  Focus: "rounded-focus",
}

function Tokens() {
  return (
    <>
      <DocTopic title="Width">
        <p className="max-w-[720px] text-body-medium">
          A espessura das bordas. A cor vem dos tokens de Borda, na página de
          Cores.
        </p>
        <SampleTokenList
          items={primitivesOf("Border/Width/").map(({ path, name, value }) => ({
            name: path,
            value: `${value}px`,
            utility: widthUtilities[name],
            usage: borderWidthUsage[path as keyof typeof borderWidthUsage],
            sample: (
              <span
                className="h-14 w-28 rounded-md border-solid border-border-strong bg-background-secondary"
                style={{ borderWidth: primitiveVar(path) }}
              />
            ),
          }))}
        />
      </DocTopic>
      <DocTopic title="Radius">
        <p className="max-w-[720px] text-body-medium">
          O arredondamento dos cantos.
        </p>
        <SampleTokenList
          items={primitivesOf("Border/Radius/").map(
            ({ path, name, value }) => ({
              name: path,
              value: `${value}px`,
              utility: radiusUtilities[name],
              usage: borderRadiusUsage[path as keyof typeof borderRadiusUsage],
              sample: (
                <span
                  className="h-14 w-28 border border-border-accent-strong bg-background-accent-soft"
                  style={{ borderRadius: primitiveVar(path) }}
                />
              ),
            })
          )}
        />
      </DocTopic>
    </>
  )
}

export function BorderPage() {
  return (
    <DocPage
      title="Bordas"
      description="Espessuras e raios que delimitam os elementos. Os componentes já trazem os seus: use estes tokens nos seus próprios contêineres."
      storyTitle="Foundations/Design Tokens"
      extraTabs={[{ value: "tokens", label: "Tokens", content: <Tokens /> }]}
      accessibility={
        <DocTopic title="Regras gerais">
          <div className="max-w-[720px] text-body-medium">
            <BulletList
              items={[
                "Não remova nem diminua o anel de foco. Ele tem 3px, a 2px do elemento, e mostra onde a pessoa está ao navegar pelo teclado (WCAG 2.4.7).",
                "Deixe espaço para o anel: um contêiner que corta o que passa dele também corta o foco (WCAG 2.4.11).",
                "Uma borda que é a única forma de reconhecer um controle precisa de contraste de 3:1 com o fundo (WCAG 1.4.11). Veja os valores na página de Cores.",
                "No alto contraste do sistema, os fundos somem e as bordas ficam. Mantenha uma borda, mesmo transparente, no que só o fundo delimita.",
              ]}
            />
          </div>
        </DocTopic>
      }
    >
      <DocTopic title="Espessura">
        <DocRow example={<BorderWidthExample />}>
          <TermList
            items={[
              {
                term: "Small (1px)",
                description: "Contornos e divisores. Padrão.",
              },
              {
                term: "Medium (2px)",
                description: "Controles pequenos, como o Checkbox.",
              },
              { term: "Large (3px)", description: "Só o anel de foco." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Raio">
        <DocRow example={<BorderRadiusExample />}>
          <p>O raio acompanha o tamanho do elemento:</p>
          <TermList
            items={[
              { term: "Small (4px)", description: "Elementos pequenos." },
              {
                term: "Medium (8px)",
                description: "Botões, campos e superfícies. Padrão.",
              },
              {
                term: "X-Large (16px)",
                description: "Superfícies grandes presas a um lado da tela.",
              },
              {
                term: "Pill",
                description: "Pílulas e círculos, em qualquer tamanho.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Raios aninhados">
        <DocRow example={<BorderNestedDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando um elemento fica perto da borda de outro, use no de fora um raio maior: o de dentro mais a distância entre eles. Com Medium (8px) a 4px da borda, o de fora é Large (12px).",
            ]}
          />
        </DocRow>
        <DocRow example={<BorderNestedDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use no elemento de dentro um raio maior que o de fora.",
              "Não misture raios diferentes em elementos do mesmo tipo.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
