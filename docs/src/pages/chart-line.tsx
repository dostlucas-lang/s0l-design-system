import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { ChartLineAnatomyExample } from "../examples/chart-line-anatomy"
import {
  ColorDoExample,
  ColorDontExample,
  CountDoExample,
  CountDontExample,
  LineOrBarDoExample,
  LineOrBarDontExample,
  TooltipDoExample,
  TooltipDontExample,
  UnitDoExample,
  UnitDontExample,
  WhenToUseDoExample,
  WhenToUseDontExample,
  WritingDoExample,
  WritingDontExample,
} from "../examples/chart-line-guidelines"
import { ChartLineAccessibility } from "./chart-line-accessibility"

// Textos do board do Chart Line no Figma (Documentações DS APP (Rascunho),
// node 2465:1471), na ordem do board, conferidos com o componente e
// aprovados na síntese. Diferenças:
// - Anatomia: "Axis X" e "Axis Y" viraram X Axis e Y Axis, os nomes do
//   componente.
// - Tooltip: no código, a peça se chama overlay; ficou "Tooltip", o nome do
//   board, como parte do Chart Line (não é o componente Tooltip do DS).
// - "Comportamento" virou "Cor e destaque", e "Valores" virou "Unidade dos
//   valores", como no Chart Bar e no Chart Donut.
// - "Node" e "Tooltip" começam com maiúscula no meio do texto, como nomes
//   das partes ("Ao tocar em um Node").
// - Os Não fazer que o componente impede (cores dentro de uma linha, vários
//   Nodes em destaque, a ordem do Tooltip, unidades misturadas) são
//   montados com as peças reais. "Não utilize escalas diferentes…" fica só
//   no texto: o componente tem um eixo só.
// - Chart Line ou Chart Bar?: o Não fazer ganhou o cenário do Chart Bar
//   (proposto e aprovado).
// - Sem documento de acessibilidade: a aba fica em construção.

export function ChartLinePage() {
  return (
    <DocPage
      title="Chart Line"
      description="Serve para representar a variação de um ou mais conjuntos de dados ao longo do tempo."
      storyTitle="Components/Chart Line"
      accessibility={<ChartLineAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ChartLineAnatomyExample />}>
          <TermList
            items={[
              {
                term: "X Axis",
                description:
                  "Representa a sequência temporal ou categórica (dias, meses, anos etc.).",
              },
              {
                term: "Y Axis",
                description: "Representa a escala de valores.",
              },
              {
                term: "Lines",
                description: "Representa a evolução de cada série de dados.",
              },
              {
                term: "Node",
                description: "Destaca o ponto selecionado na linha.",
              },
              {
                term: "Tooltip",
                description:
                  "Exibe os valores correspondentes ao ponto selecionado.",
              },
              {
                term: "Legend",
                description: "Identifica cada série por cor.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quando usar">
        <DocRow example={<WhenToUseDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Utilize <strong className="font-semibold">Chart Line</strong> quando
            o objetivo for:
          </p>
          <BulletList
            items={[
              "Representar evolução ao longo do tempo.",
              "Comparar tendências entre indicadores.",
              "Identificar crescimento, queda ou sazonalidade.",
              "Analisar comportamento contínuo dos dados.",
            ]}
          />
        </DocRow>
        <DocRow example={<WhenToUseDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize para representar composição percentual.",
              "Não utilize quando o objetivo principal for comparar categorias independentes.",
              "Não utilize para poucos valores sem relação temporal.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* No board, "Comportamento". */}
      <DocTopic title="Cor e destaque">
        <DocRow example={<ColorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha a mesma cor para cada série em todo o gráfico.",
              "Destaque visualmente o Node ativo.",
              "Exiba Tooltip ao selecionar um ponto.",
              "Mantenha a legenda consistente com as cores das linhas.",
            ]}
          />
        </DocRow>
        <DocRow example={<ColorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não altere as cores dentro de uma mesma linha.",
              "Não destaque múltiplos Nodes simultaneamente sem necessidade.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Escrita e transbordo">
        <DocRow example={<WritingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize nomes curtos para as séries.",
              "Utilize abreviações conhecidas quando necessário.",
              "Mantenha os rótulos do eixo X objetivos.",
            ]}
          />
        </DocRow>
        <DocRow example={<WritingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize nomes excessivamente longos na legenda.",
              "Não sobrecarregue o eixo X com textos extensos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* No board, "Valores". */}
      <DocTopic title="Unidade dos valores">
        <DocRow example={<UnitDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize a mesma unidade em todas as séries.",
              "Padronize casas decimais e separadores numéricos.",
              "Utilize escalas consistentes durante toda a comparação.",
            ]}
          />
        </DocRow>
        <DocRow example={<UnitDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture moedas, percentuais e quantidades no mesmo eixo.",
              "Não altere o formato dos valores durante a navegação.",
              "Não utilize escalas diferentes para séries comparáveis sem indicação clara.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de séries">
        <DocRow example={<CountDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize entre 1 e 4 linhas.",
              "Utilize uma cor diferente para cada linha.",
            ]}
          />
        </DocRow>
        <DocRow example={<CountDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize muitas linhas simultaneamente.",
              "Não utilize cores iguais para linhas diferentes.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tooltip">
        <DocRow example={<TooltipDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ao tocar em um Node, é exibido um Tooltip com os valores correspondentes.",
              "Mantenha a mesma ordem da legenda.",
            ]}
          />
        </DocRow>
        <DocRow example={<TooltipDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba informações não relacionadas ao ponto selecionado.",
              "Não altere a ordem das séries dentro do Tooltip.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chart Line ou Chart Bar?">
        <DocRow example={<LineOrBarDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Chart Line</strong> quando:
          </p>
          <BulletList
            items={[
              "O objetivo for acompanhar evolução.",
              "Existir continuidade temporal.",
              "A tendência for mais importante que o valor isolado.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Chart Bar</strong> quando:
          </p>
          <BulletList
            items={[
              "O objetivo for comparar categorias independentes.",
              "Evidenciar composição de um total.",
              "Comparar valores absolutos entre grupos.",
            ]}
          />
        </DocRow>
        <DocRow example={<LineOrBarDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Chart Line para comparar categorias sem relação temporal.",
              "Não utilize Chart Bar quando a continuidade dos dados for importante.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
