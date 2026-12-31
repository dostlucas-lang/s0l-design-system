import { LevelIndicatorAnatomyExample } from "../examples/level-indicator-anatomy"
import {
  ColorDoExample,
  ColorDontExample,
  ItemsDoExample,
  ItemsDontExample,
  LabelCautionExample,
  LabelDoExample,
  LabelDontExample,
  ListDoExample,
  ListDontExample,
  ProgressDoExample,
  ProgressDontExample,
} from "../examples/level-indicator-guidelines"
import {
  LevelIndicatorColorsExample,
  LevelIndicatorGroupsExample,
  LevelIndicatorLabelPositionExample,
  LevelIndicatorSizesExample,
} from "../examples/level-indicator-variants"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { LevelIndicatorAccessibility } from "./level-indicator-accessibility"

// O Level Indicator não tem board de documentação no Figma. Os textos foram
// escritos a partir do componente, de boas práticas de mercado e das
// convenções das outras páginas, e aprovados pela pessoa. A descrição é a da
// story.
// - Grupos: cada grupo é uma faixa da mesma escala, não um nível próprio
//   (decisão da pessoa). Para leitores de tela, o componente soma os grupos
//   ("4 de 6"), num medidor só.
// - Quantidade de itens: até 10, como no Figma (Count). O código aceita mais.
// - Sem documento de acessibilidade: a aba fica em construção.

export function LevelIndicatorPage() {
  return (
    <DocPage
      title="Level Indicator"
      description="Serve para representar visualmente um nível em uma escala segmentada, facilitando a identificação e a comparação de valores."
      storyTitle="Components/Level Indicator"
      accessibility={<LevelIndicatorAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<LevelIndicatorAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Group",
                description: "Conjunto de itens que forma a escala.",
              },
              {
                term: "Item ativo",
                description: "Parte preenchida, que mostra o nível atual.",
              },
              {
                term: "Item inativo",
                description:
                  "Parte vazia, que mostra quanto falta até o nível máximo.",
              },
              {
                term: "Label Left (opcional)",
                description: "Diz o que está sendo medido.",
              },
              {
                term: "Label Right (opcional)",
                description: "Diz o nível atual em texto.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<LevelIndicatorSizesExample />}>
          <TermList
            items={[
              {
                term: "Small",
                description:
                  "Itens de 6px, para espaços reduzidos (ex.: tabelas e listas).",
              },
              { term: "Medium", description: "Itens de 16px. Tamanho padrão." },
              {
                term: "Large",
                description: "Itens de 28px, para dar destaque ao nível.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Cor">
        <DocRow example={<LevelIndicatorColorsExample />}>
          <TermList
            items={[
              {
                term: "Accent",
                description:
                  "Cor padrão, para níveis sem conotação positiva ou negativa.",
              },
              { term: "Info", description: "Níveis informativos." },
              { term: "Success", description: "Níveis positivos." },
              { term: "Warning", description: "Níveis que pedem atenção." },
              { term: "Danger", description: "Níveis críticos." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Grupos">
        <DocRow example={<LevelIndicatorGroupsExample />}>
          <TermList
            items={[
              {
                term: "Um grupo",
                description: "Escala contínua, sem divisões.",
              },
              {
                term: "Dois grupos",
                description: "Escala dividida em duas faixas.",
              },
              {
                term: "Três grupos",
                description:
                  "Escala dividida em três faixas (ex.: baixo, médio e alto).",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posição da label">
        <DocRow example={<LevelIndicatorLabelPositionExample />}>
          <TermList
            items={[
              {
                term: "Top",
                description: "Labels acima do indicador. Posição padrão.",
              },
              { term: "Bottom", description: "Labels abaixo do indicador." },
              {
                term: "Side",
                description:
                  "Labels nas laterais, na mesma linha do indicador.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de itens">
        <DocRow example={<ItemsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use um item para cada nível da escala.",
              "Prefira de 3 a 5 itens, fáceis de contar de relance.",
              "Use até 10 itens em escalas numéricas (ex.: notas de 0 a 10).",
            ]}
          />
        </DocRow>
        <DocRow example={<ItemsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use mais de 10 itens.",
              "Não use um único item, que não forma uma escala.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use labels para dizer o que é medido (ex.: “Prioridade”) e o nível atual (ex.: “Alta”).",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Use sem label apenas quando o contexto já estiver claro na interface (ex.: no título de uma coluna).",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use textos que contradigam o nível mostrado."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Significado da cor">
        <DocRow example={<ColorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Escolha a cor pelo significado do nível.",
              "Mude também a quantidade de itens ativos quando o nível mudar.",
            ]}
          />
        </DocRow>
        <DocRow example={<ColorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use cores com significado contrário ao do nível.",
              "Não diferencie níveis só pela cor.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso em listas">
        <DocRow example={<ListDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o mesmo tamanho e a mesma quantidade de itens em todos os indicadores.",
              "Alinhe os indicadores, para facilitar a comparação.",
            ]}
          />
        </DocRow>
        <DocRow example={<ListDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não varie o tamanho nem a quantidade de itens na mesma lista.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Level Indicator ou Progress Bar?">
        <DocRow example={<ProgressDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Level Indicator</strong>{" "}
            quando:
          </p>
          <BulletList
            items={[
              "O valor for um nível em uma escala com poucas etapas (ex.: prioridade, força da senha).",
              "O nível descrever um estado, sem uma conclusão a alcançar.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Progress Bar</strong> quando:
          </p>
          <BulletList
            items={[
              "O valor for o progresso de uma tarefa com começo e fim (ex.: envio de um arquivo).",
              "O avanço for contínuo e medido em porcentagem.",
            ]}
          />
        </DocRow>
        <DocRow example={<ProgressDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Level Indicator para acompanhar o progresso de uma tarefa.",
              "Não use Progress Bar para mostrar um nível ou uma classificação.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
