import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { ChartBarAnatomyExample } from "../examples/chart-bar-anatomy"
import {
  BarOrDonutCautionExample,
  BarOrDonutDoExample,
  OrderDoExample,
  OrderDontExample,
  UnitDoExample,
  UnitDontExample,
  WhenToUseDoExample,
  WhenToUseDontExample,
  WritingDoExample,
  WritingDontExample,
} from "../examples/chart-bar-guidelines"
import { ChartBarAccessibility } from "./chart-bar-accessibility"

// Textos do board do Chart Bar no Figma (Documentações DS APP (Rascunho),
// node 2444:33637), na ordem do board, conferidos com o componente e
// aprovados na síntese. Diferenças:
// - Anatomia: a imagem do board tem seis números e o texto, quatro termos.
//   Color e Label entraram com texto escrito e aprovado.
// - "Comportamento" virou "Ordem, proporção e cor", e "Valores" virou
//   "Unidade dos valores" (para não confundir com a parte Value).
// - Unidade dos valores: "a mesma unidade monetária" virou "a mesma
//   unidade", porque o componente também mostra números e porcentagens.
// - Chart Bar ou Chart Donut?: o board chama o segundo bloco de "Não fazer",
//   mas o box é de Cuidado e o texto é um conselho; ficou Cuidado.
// - O componente já garante a ordem e a proporção dos segmentos, os valores
//   numa linha e a mesma unidade em todos. As regras ficaram (decisão da
//   pessoa) e os Não fazer delas são montados à mão.
// - Sem documento de acessibilidade: a aba fica em construção.

export function ChartBarPage() {
  return (
    <DocPage
      title="Chart Bar"
      description="Serve para representar visualmente a composição de um valor total por meio de segmentos proporcionais."
      storyTitle="Components/Chart Bar"
      accessibility={<ChartBarAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ChartBarAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Legend",
                description:
                  "Identifica cada categoria representada no gráfico.",
              },
              {
                term: "Color",
                description: "Cor da categoria, a mesma do segmento na barra.",
              },
              { term: "Label", description: "Nome da categoria." },
              {
                term: "Value",
                description: "Valor correspondente à categoria.",
              },
              {
                term: "Bar",
                description: "Representação proporcional de cada categoria.",
              },
              {
                term: "Total",
                description: "Valor consolidado de todas as categorias.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quando usar">
        <DocRow example={<WhenToUseDoExample />}>
          <GuidanceLabel kind="do" />
          <p>Utilize Chart Bar quando o objetivo for:</p>
          <BulletList
            items={[
              "Comparar composição de um total.",
              "Entender participação entre categorias.",
              "Visualizar distribuição de recursos.",
            ]}
          />
        </DocRow>
        <DocRow example={<WhenToUseDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Chart Bar quando os dados representarem sequência temporal.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ordem, proporção e cor">
        <DocRow example={<OrderDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha a proporção entre os segmentos e seus valores.",
              "Utilize a mesma ordem entre legenda e segmentos.",
              "Mantenha cores consistentes para uma mesma categoria em toda a aplicação.",
            ]}
          />
        </DocRow>
        <DocRow example={<OrderDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não altere a ordem da legenda sem alterar a ordem da barra.",
              "Não utilize proporções diferentes dos valores apresentados.",
              "Não reutilize a mesma cor para categorias diferentes no mesmo gráfico.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Escrita e transbordo">
        <DocRow example={<WritingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize nomes curtos para as categorias.",
              "Priorize termos conhecidos pelas pessoas usuárias.",
              "Permita quebra de linha apenas na legenda, quando necessário.",
              "Mantenha os valores em uma única linha.",
            ]}
          />
        </DocRow>
        <DocRow example={<WritingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize nomes excessivamente longos para categorias.",
              "Não quebre valores monetários em duas linhas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Unidade dos valores">
        <DocRow example={<UnitDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Utilize sempre a mesma unidade dentro do gráfico."]}
          />
        </DocRow>
        <DocRow example={<UnitDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não misture unidades."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Chart Bar ou Chart Donut?">
        <DocRow example={<BarOrDonutDoExample />}>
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
        <DocRow example={<BarOrDonutCautionExample />}>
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
