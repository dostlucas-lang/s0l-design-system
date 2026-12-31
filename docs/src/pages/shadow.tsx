import { tokens } from "@/tokens/data"
import { sizeKeys } from "@/tokens/lib"

import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
} from "../layout/doc"
import { SampleTokenList, TokenName, themes } from "../layout/tokens"
import {
  ShadowDoExample,
  ShadowDontExample,
  ShadowLevelsExample,
} from "../examples/measure-guidelines"
import { shadowUsage } from "./measure-usage"

// Textos escritos e aprovados, a partir dos estilos de efeito do Figma e do uso nos
// componentes.

// Classes literais, para o Tailwind gerar cada uma.
const shadowClasses: Record<string, string> = {
  xs: "shadow-xs",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
}

function Tokens() {
  return (
    <DocTopic title="Shadow">
      <p className="max-w-[720px] text-body-medium">
        Estilos de efeito do Figma. Cada um soma duas camadas com a cor do token
        Shadow, que muda com o tema. Os valores são deslocamento vertical,
        desfoque e expansão.
      </p>
      <SampleTokenList
        items={Object.entries(tokens.styles.effect).map(([name, style]) => {
          const utility = shadowClasses[sizeKeys[name.split("/")[1]]]
          return {
            name,
            value: style.layers
              .map(({ y, blur, spread }) => `${y} ${blur} ${spread}px`)
              .join(" + "),
            utility,
            usage: shadowUsage[name as keyof typeof shadowUsage],
            sample: (
              <span className="flex">
                {themes.map((theme) => (
                  <span
                    key={theme}
                    className={`${theme} flex bg-background-primary p-4`}
                  >
                    <span
                      className={`size-12 rounded-md border border-border-secondary bg-background-surface ${utility}`}
                    />
                  </span>
                ))}
              </span>
            ),
          }
        })}
      />
    </DocTopic>
  )
}

export function ShadowPage() {
  return (
    <DocPage
      title="Sombras"
      description="Cinco níveis que mostram a distância entre um elemento e a página. Quanto maior a sombra, mais perto da pessoa ele está."
      storyTitle="Foundations/Design Tokens"
      extraTabs={[{ value: "tokens", label: "Tokens", content: <Tokens /> }]}
      accessibility={
        <DocTopic title="Regras gerais">
          <div className="max-w-[720px] text-body-medium">
            <BulletList
              items={[
                "A sombra tem pouco contraste e some no alto contraste do sistema. Não use só ela para delimitar um elemento: junte uma borda ou um fundo diferente (WCAG 1.4.11).",
                "Não use sombra para indicar foco, seleção ou erro.",
                "Uma camada por cima da tela também precisa se comportar assim no código: o Modal e o Drawer prendem o foco e fecham com Esc.",
              ]}
            />
          </div>
        </DocTopic>
      }
    >
      <DocTopic title="Níveis">
        <DocRow example={<ShadowLevelsExample />}>
          <p>Escolha pela camada em que o elemento está:</p>
          <BulletList
            items={[
              <>
                <strong>X-Small e Small:</strong> Na página, como Cards e Tiles.
                Small também serve aos Tooltips.
              </>,
              <>
                <strong>Medium:</strong> Sobre a página, aberto a partir de um
                elemento, como o Dropdown.
              </>,
              <>
                <strong>Large:</strong> Fixo na parte de baixo da tela, como a
                Bottom Bar.
              </>,
              <>
                <strong>X-Large:</strong> Sobre tudo, como o Modal.
              </>,
            ]}
          />
          <p>
            No Tailwind, use de <TokenName>shadow-xs</TokenName> a{" "}
            <TokenName>shadow-xl</TokenName>.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Aplicação">
        <DocRow example={<ShadowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o mesmo nível em elementos da mesma camada.",
              "Junte a sombra com Border/Secondary. No tema escuro, a sombra quase não aparece, e a borda mantém o limite.",
            ]}
          />
        </DocRow>
        <DocRow example={<ShadowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use sombras maiores só para chamar a atenção.",
              "Não crie sombras novas nem mude a cor delas.",
              "Não troque a sombra dos componentes.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
