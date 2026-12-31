import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { ProgressBarAnatomyExample } from "../examples/progress-bar-anatomy"
import {
  LabelCautionExample,
  LabelDoExample,
  OverflowDoExample,
  OverflowDontExample,
  SkeletonDoExample,
  SkeletonDontExample,
  SpinnerDoExample,
  SpinnerDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/progress-bar-guidelines"
import {
  ProgressBarColorExample,
  ProgressBarLabelPositionExample,
} from "../examples/progress-bar-variants"
import { ProgressBarAccessibility } from "./progress-bar-accessibility"

// Textos do board "Doc Progress Bar" do Figma (Documentações DS APP
// (Rascunho), node 2118:5699), copiados literalmente, na ordem do board.
// Diferenças:
// - Pontos finais e maiúscula depois dos dois-pontos, pela regra da skill;
//   "quebra de de linha" → "quebra de linha"; "(com tooltip)" → "(com
//   Tooltip)", o nome do componente.
// - Posição da label e Cor: propriedades do componente que o board não tem.
//   Textos escritos e aprovados.
// - Uso de label: o board diz "Posicione labels conforme contexto: lateral
//   (mais comum) ou acima/abaixo (quando há mais espaço)"; o padrão do
//   componente é acima, e a lateral ocupa mais largura. Texto aprovado.
// - Progress Bar ou Spinner?: "longos ou estáticos" → "longos ou estimáveis",
//   correção da pessoa.

export function ProgressBarPage() {
  return (
    <DocPage
      title="Progress Bar"
      description="Serve para representar visualmente o progresso de uma tarefa em relação a um total conhecido, permitindo entender quanto já foi concluído e quanto ainda falta."
      storyTitle="Components/Progress Bar"
      accessibility={<ProgressBarAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ProgressBarAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Track",
                description: "Trilho que representa o total da tarefa.",
              },
              {
                term: "Fill",
                description: "Porção preenchida que indica o progresso atual.",
              },
              {
                term: "Label (opcional)",
                description: "Texto que indica percentual ou contexto.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posição da label">
        <DocRow example={<ProgressBarLabelPositionExample />}>
          <TermList
            items={[
              {
                term: "Top",
                description: "Labels acima da barra. Posição padrão.",
              },
              { term: "Bottom", description: "Labels abaixo da barra." },
              {
                term: "Side",
                description: "Labels nas laterais, na mesma linha da barra.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Cor">
        <DocRow example={<ProgressBarColorExample />}>
          <TermList
            items={[
              {
                term: "Brand Gradient",
                description: "Cor padrão, para o progresso de uma tarefa.",
              },
              {
                term: "Chart 1 a 9",
                description:
                  "Cores dos gráficos, para diferenciar barras de categorias distintas.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use labels para reforçar o entendimento do progresso.",
              "Sempre que fizer sentido, combine descrição (ex: “Enviando documento”) e valor (ex: “60%”).",
              "Posicione labels conforme o contexto: acima (padrão), abaixo ou na lateral (quando há mais espaço horizontal).",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Use sem label apenas quando o contexto já for claramente definido por outros elementos visuais na interface.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e layout">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mínimo: 120px.",
              "Máximo: 100% do contêiner.",
              "Quando usar em listas verticais, garanta que todas as barras tenham exatamente a mesma largura.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use a largura maior ou menor do que os valores recomendados.",
              "Não varie a largura das barras em listas verticais.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Trunque labels longas quando necessário (com Tooltip).",
              "Garanta que o valor de progresso esteja sempre visível.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use quebra de linha em caso de labels longas.",
              "Não use truncagem no valor do progresso.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Progress Bar ou Spinner?">
        <DocRow example={<SpinnerDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Spinner</strong> para processos curtos ou de duração
                imprevisível, quando o tempo de carregamento não puder ser
                estimado.
              </>,
              <>
                Use <strong>Progress Bar</strong> para processos longos ou
                estimáveis, que podem ser medidos, dando previsibilidade ao
                usuário.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SpinnerDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Spinner</strong> em processos longos com duração
                conhecida, em que o usuário precisa acompanhar progresso.
              </>,
              <>
                Não use <strong>Progress Bar</strong> sem indicar claramente a
                evolução.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Progress Bar ou Skeleton?">
        <DocRow example={<SkeletonDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Skeleton</strong> quando há uma estrutura previsível
                de conteúdo, o progresso não pode ser medido com precisão e o
                objetivo é reduzir a percepção de espera.
              </>,
              <>
                Use <strong>Progress Bar</strong> quando o progresso pode ser
                quantificado e a operação é longa ou contínua (upload,
                processamento, instalação).
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SkeletonDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Skeleton</strong> quando o progresso pode ser
                medido claramente.
              </>,
              <>
                Não use <strong>Progress Bar</strong> quando não há uma
                estimativa confiável de progresso.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
