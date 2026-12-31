import {
  StatsDoExample as DataItemDoExample,
  StatsDontExample as DataItemDontExample,
} from "../examples/data-item-guidelines"
import { StatsAnatomyExample } from "../examples/stats-anatomy"
import {
  FormatDoExample,
  FormatDontExample,
  GroupCautionExample,
  GroupDoExample,
  GroupDontExample,
  LabelDoExample,
  LabelDontExample,
  MissingDoExample,
  MissingDontExample,
  StatsOrLineDoExample,
  StatsOrLineDontExample,
  TrendDoExample,
  TrendDontExample,
} from "../examples/stats-guidelines"
import {
  StatsSizesExample,
  StatsTrendExample,
} from "../examples/stats-variants"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { StatsAccessibility } from "./stats-accessibility"

// O Stats não tem board de documentação no Figma. Os textos foram escritos a
// partir do componente, das práticas de painéis de indicadores e das
// convenções das outras páginas, e aprovados pela pessoa. A descrição é a da
// story.
// - "Stats ou Data Item?" repete os textos e os exemplos de "Data Item ou
//   Stats?", da página do Data Item, que vêm do board dele.
// - A cor pelo significado (`trendColor`, a Color do .Stats Trend no Figma)
//   foi criada junto com a página (decisão da pessoa).
// - A Label é obrigatória no componente (decisão da pessoa), embora o Figma
//   dele tenha o toggle Show Label.
// - Sem documento de acessibilidade: a aba fica em construção.

export function StatsPage() {
  return (
    <DocPage
      title="Stats"
      description="Serve para apresentar indicadores numéricos de alta relevância, permitindo a compreensão rápida de métricas importantes da aplicação."
      storyTitle="Components/Stats"
      accessibility={<StatsAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<StatsAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label",
                description: "Identifica a métrica exibida.",
              },
              {
                term: "Ícone de ajuda (opcional)",
                description:
                  "Explica em um Tooltip o que a métrica significa ou como é calculada.",
              },
              {
                term: "Value",
                description: "Número em destaque, a informação principal.",
              },
              {
                term: "Trend (opcional)",
                description:
                  "Variação em relação a um período anterior, com ícone, cor e valor.",
              },
              {
                term: "Description (opcional)",
                description:
                  "Contexto do número, como o período ou a base de comparação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<StatsSizesExample />}>
          <TermList
            items={[
              {
                term: "Small (padrão)",
                description:
                  "Para espaços compactos, como Cards e painéis com muitos indicadores.",
              },
              {
                term: "Medium",
                description: "Para resumos no topo de páginas e seções.",
              },
              {
                term: "Large",
                description:
                  "Para um indicador principal, com destaque máximo.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tendência">
        <DocRow example={<StatsTrendExample />}>
          <TermList
            items={[
              {
                term: "Positive",
                description: "A métrica subiu em relação ao período anterior.",
              },
              {
                term: "Negative",
                description: "A métrica caiu em relação ao período anterior.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label e Description">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use labels curtas, que digam exatamente o que é medido.",
              "Informe o período ou a base do número na Description.",
              "Use o ícone de ajuda para explicar o cálculo da métrica.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use labels genéricas, como “Total” ou “Dados”.",
              "Não exiba um número sem label.",
              "Não repita a label na Description.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Formato do valor">
        <DocRow example={<FormatDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Abrevie números grandes (ex.: 1,2 mi).",
              "Mostre a unidade junto do número (ex.: R$, %, min).",
            ]}
          />
        </DocRow>
        <DocRow example={<FormatDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use mais casas decimais do que a decisão exige.",
              "Não deixe o valor quebrar linha.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Variação">
        <DocRow example={<TrendDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Informe com o que o valor é comparado (ex.: “vs. mês anterior”).",
              "Exiba sempre o ícone e o valor da variação.",
              "Use a cor pelo significado: quando cair é bom, inverta as cores da tendência.",
            ]}
          />
        </DocRow>
        <DocRow example={<TrendDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba a variação sem a base de comparação.",
              "Não indique alta ou queda só com a cor.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Valores ausentes">
        <DocRow example={<MissingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Represente valores ausentes com “–” (traço).",
              "Use 0 apenas quando o resultado for zero.",
              "Use Skeleton enquanto o valor carrega.",
            ]}
          />
        </DocRow>
        <DocRow example={<MissingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe o valor em branco.",
              "Não exiba 0 enquanto o valor carrega.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Agrupamento">
        <DocRow example={<GroupDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Agrupe métricas relacionadas, da mais para a menos importante.",
              "Use o mesmo tamanho e a mesma estrutura no grupo.",
              "Em telas pequenas, organize o grupo em duas colunas.",
            ]}
          />
        </DocRow>
        <DocRow example={<GroupCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList items={["Evite mais de quatro Stats no mesmo grupo."]} />
        </DocRow>
        <DocRow example={<GroupDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture tamanhos no mesmo grupo.",
              "Não destaque todas as métricas da página com Stats.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Stats ou Data Item?">
        <DocRow example={<DataItemDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Data Item</strong> quando:
          </p>
          <BulletList
            items={[
              "O foco principal for leitura detalhada de informações.",
              "O layout exigir estrutura mais descritiva e informativa.",
              "Existirem múltiplos tipos de dado no mesmo grupo.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Stats</strong> quando:
          </p>
          <BulletList
            items={[
              "O objetivo for destacar métricas importantes rapidamente.",
              "O dado representar resumo quantitativo ou indicador de performance.",
              "A informação servir como visão geral antes do conteúdo detalhado.",
            ]}
          />
        </DocRow>
        <DocRow example={<DataItemDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Stats para conteúdos descritivos ou operacionais extensos.",
              "Não utilize Data Item para métricas que precisam de alto destaque visual.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Stats ou Chart Line?">
        <DocRow example={<StatsOrLineDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Stats</strong> quando:
          </p>
          <BulletList
            items={[
              "O valor atual for a informação principal.",
              "Bastar saber se a métrica subiu ou caiu.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Chart Line</strong> quando:
          </p>
          <BulletList
            items={[
              "A evolução ao longo do tempo for o foco.",
              "For preciso identificar picos, quedas ou sazonalidade.",
            ]}
          />
        </DocRow>
        <DocRow example={<StatsOrLineDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use vários Stats para mostrar a mesma métrica mês a mês.",
              "Não use Chart Line para exibir um único valor.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
