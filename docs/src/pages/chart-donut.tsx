import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  BarOrDonutCautionExample,
  BarOrDonutDoExample,
} from "../examples/chart-bar-guidelines"
import { ChartDonutAnatomyExample } from "../examples/chart-donut-anatomy"
import {
  CountCautionExample,
  CountDoExample,
  OrderDoExample,
  OrderDontExample,
  UnitDoExample,
  UnitDontExample,
  WhenToUseDoExample,
  WhenToUseDontExample,
  WritingDoExample,
  WritingDontExample,
} from "../examples/chart-donut-guidelines"
import {
  ChartDonutLegendExample,
  ChartDonutSizesExample,
} from "../examples/chart-donut-variants"
import { ChartDonutAccessibility } from "./chart-donut-accessibility"

// Textos do board do Chart Donut no Figma (Documentações DS APP (Rascunho),
// node 2460:320), na ordem do board, conferidos com o componente e
// aprovados na síntese. Diferenças:
// - Anatomia: Value e Legend saíram de "(opcional)": no componente, os dois
//   sempre aparecem (menos no X-Small).
// - Tamanhos e Posição da legenda: tópicos novos, das props `size` e
//   `legend` (texto escrito e aprovado).
// - "Comportamento" virou "Ordem, proporção e cor", e "Valores" virou
//   "Unidade dos valores", como no Chart Bar.
// - Escrita e transbordo: o componente nunca quebra linha no centro (o que
//   não cabe é cortado). "Mantenha Label e Value central em poucas linhas"
//   e "Não utilize quebra de linha no valor central" + "Não utilize
//   descrições extensas dentro do gráfico" foram reescritos (aprovado).
// - Unidade dos valores: o componente abrevia o total central. "Exiba o
//   total central utilizando o mesmo formato da legenda" foi reescrito para
//   aceitar a abreviação (decisão da pessoa).
// - Chart Donut ou Chart Bar?: o board chama o segundo bloco de "Não fazer",
//   mas o box é de Cuidado; ficou Cuidado, como no Chart Bar.
// - Os Não fazer de ordem, proporção e unidades são montados à mão.
// - Sem documento de acessibilidade: a aba fica em construção.

export function ChartDonutPage() {
  return (
    <DocPage
      title="Chart Donut"
      description="Serve para destacar a participação relativa de cada categoria em um conjunto de dados, mantendo o valor consolidado em evidência no centro."
      storyTitle="Components/Chart Donut"
      accessibility={<ChartDonutAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ChartDonutAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Chart",
                description:
                  "Representação circular da proporção entre as categorias.",
              },
              {
                term: "Label (opcional)",
                description:
                  "Contextualiza o valor total apresentado no centro do gráfico.",
              },
              {
                term: "Value",
                description: "Valor consolidado representado pelo gráfico.",
              },
              {
                term: "Legend",
                description:
                  "Lista as categorias com suas respectivas cores e valores.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<ChartDonutSizesExample />}>
          <TermList
            items={[
              {
                term: "Large",
                description:
                  "Anel de 240px, para quando o gráfico é o destaque da área.",
              },
              {
                term: "Medium",
                description: "Anel de 134px, o tamanho padrão.",
              },
              {
                term: "X-Small",
                description:
                  "Só o anel e a participação do primeiro item, sem Label e sem Legend, para espaços pequenos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posição da legenda">
        <DocRow example={<ChartDonutLegendExample />}>
          <TermList
            items={[
              {
                term: "Bottom",
                description: "A Legend fica abaixo do anel, em lista.",
              },
              {
                term: "Right",
                description:
                  "A Legend fica à direita do anel. Sem espaço, ela passa para baixo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quando usar">
        <DocRow example={<WhenToUseDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Utilize <strong className="font-semibold">Chart Donut</strong>{" "}
            quando o objetivo for:
          </p>
          <BulletList
            items={[
              "Comparar participação percentual entre categorias.",
              "Destacar a composição de um valor total.",
              "Evidenciar o total consolidado no centro do gráfico.",
              "Apresentar poucas categorias de maneira visual e intuitiva.",
            ]}
          />
        </DocRow>
        <DocRow example={<WhenToUseDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize para representar evolução temporal.",
              "Não utilize quando a comparação exata entre valores for mais importante que a participação relativa.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ordem, proporção e cor">
        <DocRow example={<OrderDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha a mesma ordem entre segmentos e legenda.",
              "Utilize sempre cores consistentes para representar a mesma categoria.",
              "Preserve proporções fiéis aos valores representados.",
            ]}
          />
        </DocRow>
        <DocRow example={<OrderDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não altere a ordem das categorias entre gráfico e legenda.",
              "Não utilize proporções diferentes dos valores apresentados.",
              "Não reutilize uma mesma cor para categorias distintas no mesmo gráfico.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Escrita e transbordo">
        <DocRow example={<WritingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize nomes curtos para categorias.",
              "Priorize termos reconhecidos pelas pessoas usuárias.",
              "Permita quebra de linha apenas na legenda, quando necessário.",
              "Mantenha Label e Value centrais curtos, em uma linha cada.",
            ]}
          />
        </DocRow>
        <DocRow example={<WritingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize categorias com nomes excessivamente longos.",
              "Não utilize descrições extensas dentro do gráfico: o que não cabe em uma linha é cortado.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Unidade dos valores">
        <DocRow example={<UnitDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize sempre a mesma unidade monetária ou métrica.",
              "Padronize a formatação dos valores.",
              "Exiba o total central na mesma unidade da legenda, abreviado quando não couber.",
            ]}
          />
        </DocRow>
        <DocRow example={<UnitDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture moedas ou unidades diferentes.",
              "Não altere o formato numérico entre categorias.",
              "Não omita valores quando eles forem relevantes para comparação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de categorias">
        <DocRow example={<CountDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize preferencialmente entre 2 e 5 categorias.",
              "Caso existam mais categorias, considere agrupar itens pouco representativos em Outros.",
            ]}
          />
        </DocRow>
        <DocRow example={<CountCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Em caso de necessidade, o Chart Donut comporta até 8 categorias. Use esse cenário como exceção.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chart Donut ou Chart Bar?">
        <DocRow example={<BarOrDonutDoExample donutSize="medium" />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Chart Bar</strong> quando:
          </p>
          <BulletList
            items={[
              "Existem mais de cinco categorias, até 10. Reúna as demais em “Outros”.",
              "A comparação entre valores é importante.",
              "Os rótulos precisam ser facilmente legíveis.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Chart Donut</strong> quando:
          </p>
          <BulletList
            items={[
              "Existem poucas categorias (até cinco).",
              "O objetivo é mostrar participação percentual.",
              "A composição visual é mais importante que a comparação precisa.",
            ]}
          />
        </DocRow>
        <DocRow example={<BarOrDonutCautionExample donutSize="medium" />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Apesar de terem enfoques diferentes, em alguns casos é possível que ambos os componentes sejam adequados. Escolha conforme as particularidades de cada cenário.",
              "Evite utilizar Chart Donut com muitas categorias.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
