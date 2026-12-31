import { breakpoints } from "../layout/breakpoints"
import { BulletList, DocPage, DocRow, DocTopic, TermList } from "../layout/doc"
import { SampleTokenList, TokenName } from "../layout/tokens"
import { BreakpointRangesExample } from "../examples/measure-guidelines"

// Os valores são do Figma (ver layout/breakpoints.ts). Os textos foram
// escritos e aprovados: o Figma não descreve os breakpoints. A lista de componentes que se
// adaptam vem do código deles.

const largest = Math.max(...breakpoints.map(({ value }) => value))

function Tokens() {
  return (
    <DocTopic title="Breakpoint">
      <p className="max-w-[720px] text-body-medium">
        Cada valor é a largura mínima da tela: a regra vale dele em diante, até
        o próximo. As classes usam rem, a unidade dos breakpoints do Tailwind.
      </p>
      <SampleTokenList
        items={breakpoints.map(({ name, value, utility, usage }) => ({
          name: `Breakpoint/${name}`,
          value: `${value}px`,
          utility,
          usage,
          sample: (
            <span
              className="h-8 rounded-sm border border-border-accent-soft bg-background-accent-soft"
              style={{ width: `${(value / largest) * 100}%` }}
            />
          ),
        }))}
      />
    </DocTopic>
  )
}

export function BreakpointsPage() {
  return (
    <DocPage
      title="Breakpoints"
      description="As larguras de tela em que o layout pode mudar para aproveitar melhor o espaço."
      extraTabs={[{ value: "tokens", label: "Tokens", content: <Tokens /> }]}
      accessibility={
        <DocTopic title="Regras gerais">
          <div className="max-w-[720px] text-body-medium">
            <BulletList
              items={[
                "O conteúdo precisa caber em 320px de largura sem rolar na horizontal, exceto tabelas e gráficos (WCAG 1.4.10).",
                "O zoom do navegador também muda o breakpoint: uma tela de 1366px com zoom de 200% se comporta como uma de 683px. Não retire conteúdo nem funções nas larguras menores. A exceção são as tabelas, que podem ocultar colunas não essenciais.",
                "Mantenha a ordem de leitura e do foco quando os blocos mudarem de lugar (WCAG 1.3.2 e 2.4.3).",
                "Não bloqueie a tela em uma orientação (WCAG 1.3.4).",
              ]}
            />
          </div>
        </DocTopic>
      }
    >
      <DocTopic title="Larguras">
        <DocRow example={<BreakpointRangesExample />}>
          <TermList
            items={breakpoints.map(({ name, value }, index) => ({
              term: name,
              description: breakpoints[index + 1]
                ? `De ${value}px a ${breakpoints[index + 1].value - 1}px.`
                : `A partir de ${value}px.`,
            }))}
          />
          <p>
            Abaixo de {breakpoints[0].value}px ficam celulares e tablets em pé.
            O Figma não define um breakpoint para eles: o layout base já deve
            atender essas telas.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Como usar">
        <div className="max-w-[720px] text-body-medium">
          <BulletList
            items={[
              "Comece pela tela menor e acrescente mudanças conforme a largura aumenta.",
              "Mude o layout só quando o conteúdo pedir. Não é preciso ter uma versão para cada breakpoint.",
              "Entre um breakpoint e outro, deixe o conteúdo ocupar o espaço disponível, sem larguras fixas.",
              <>
                Cuidado com os nomes: no Tailwind, <TokenName>sm:</TokenName>,{" "}
                <TokenName>md:</TokenName> e <TokenName>xl:</TokenName> são
                larguras do próprio Tailwind (640, 768 e 1280px), e não Small,
                Medium e X-Large do S0L. Use as classes da aba Tokens.
              </>,
            ]}
          />
        </div>
      </DocTopic>

      <DocTopic title="Componentes que se adaptam">
        <div className="flex max-w-[720px] flex-col gap-3 text-body-medium">
          <p>
            Alguns componentes mudam sozinhos, em larguras próprias. Não é
            preciso criar regras para eles:
          </p>
          <BulletList
            items={[
              <>
                <strong>Calendar e Date Picker:</strong> O intervalo mostra dois
                meses em telas a partir de 640px, e um mês nas menores.
              </>,
              <>
                <strong>Toast:</strong> Fica no canto da tela a partir de 640px,
                e centralizado embaixo nas menores, acima da Bottom Bar quando
                ela existe.
              </>,
              <>
                <strong>Data Table:</strong> Mostra a versão completa quando ele
                mesmo tem pelo menos 896px, seja qual for a tela.
              </>,
              <>
                <strong>Chart Donut:</strong> Com a legenda à direita, ela desce
                para baixo do gráfico quando ele mesmo tem menos de 512px.
              </>,
              <>
                <strong>Pagination:</strong> Vira Simple quando os botões não
                cabem no contêiner.
              </>,
            ]}
          />
        </div>
      </DocTopic>
    </DocPage>
  )
}
