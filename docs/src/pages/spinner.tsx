import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  SpinnerDoExample as ProgressBarDoExample,
  SpinnerDontExample as ProgressBarDontExample,
} from "../examples/progress-bar-guidelines"
import {
  SpinnerDoExample as SkeletonDoExample,
  SpinnerDontExample as SkeletonDontExample,
} from "../examples/skeleton-guidelines"
import { SpinnerAnatomyExample } from "../examples/spinner-anatomy"
import {
  InComponentsDoExample,
  InComponentsDontExample,
  IndeterminateDoExample,
  IndeterminateDontExample,
} from "../examples/spinner-guidelines"
import { SpinnerSizesExample } from "../examples/spinner-variants"
import { SpinnerAccessibility } from "./spinner-accessibility"

// Textos dos boards do Spinner no Figma: Documentações DS IB (Rascunho), node
// 486:387, e Documentações DS APP (Rascunho), node 2218:20888, copiados
// literalmente, na ordem dos boards. Diferenças:
// - Tipos (só no APP): saiu. O componente só tem o desenho Radial, não o Ring.
// - Tamanhos: o maior é 56, como no componente e no APP (48 no IB).
// - Uso em componentes: os textos são os do IB; os do APP comparam o Radial com
//   o Ring.
// - "Spinner ou Skeleton?" e "Spinner ou Progress Bar?": os textos e os
//   exemplos são os das páginas do Skeleton e da Progress Bar, com as correções
//   de lá ("carregamentos longos, ou de conteúdo estruturado" → "carregamentos
//   longos de conteúdo estruturado"; "longos ou estáticos" → "longos ou
//   estimáveis") e a regra do Não fazer sobre a Progress Bar.
// - Pontos finais, "spinner" → "Spinner" e maiúscula depois dos dois-pontos.

export function SpinnerPage() {
  return (
    <DocPage
      title="Spinner"
      description="Serve para representar visualmente o processamento de uma operação rápida do sistema, em que a duração não importa ou não pode ser prevista."
      storyTitle="Components/Spinner"
      accessibility={<SpinnerAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<SpinnerAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Indicador de carregamento",
                description:
                  "Elemento animado que comunica processamento, carregamento ou espera temporária do sistema.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<SpinnerSizesExample />}>
          <p>Escolha o tamanho adequado de acordo com o contexto.</p>
          <TermList
            items={[
              { term: "16" },
              { term: "20" },
              { term: "24 (padrão)" },
              { term: "32" },
              { term: "40" },
              { term: "56" },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Carregamento indeterminado">
        <DocRow example={<IndeterminateDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o Spinner apenas para carregamentos indeterminados, em que o tempo de conclusão não pode ser previsto e mensurado ou não importa por ser relativamente rápido.",
            ]}
          />
        </DocRow>
        <DocRow example={<IndeterminateDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Spinner para processos longos com duração conhecida.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso em componentes">
        <DocRow example={<InComponentsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Spinner pode ser utilizado internamente em outros componentes, como Button ou Tag. Nesse caso, garanta contraste mínimo com a cor de fundo.",
            ]}
          />
        </DocRow>
        <DocRow example={<InComponentsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não aplique o Spinner em outros componentes sem ajustar a cor para garantir contraste com o fundo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Os mesmos exemplos de "Skeleton ou Spinner?". */}
      <DocTopic title="Spinner ou Skeleton?">
        <DocRow example={<SkeletonDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Spinner</strong> para indicar carregamento de ações
                ou processos curtos.
              </>,
              <>
                Use <strong>Skeleton</strong> quando o layout do conteúdo já é
                conhecido e pode ser antecipado.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SkeletonDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Spinner</strong> para carregamentos longos de
                conteúdo estruturado.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Os mesmos exemplos de "Progress Bar ou Spinner?". */}
      <DocTopic title="Spinner ou Progress Bar?">
        <DocRow example={<ProgressBarDoExample />}>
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
        <DocRow example={<ProgressBarDontExample />}>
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
    </DocPage>
  )
}
