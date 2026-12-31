import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  SkeletonDoExample as EmptyStateDoExample,
  SkeletonDontExample as EmptyStateDontExample,
} from "../examples/empty-state-guidelines"
import {
  SkeletonDoExample as ProgressBarDoExample,
  SkeletonDontExample as ProgressBarDontExample,
} from "../examples/progress-bar-guidelines"
import { SkeletonAnatomyExample } from "../examples/skeleton-anatomy"
import {
  DimensionsDoExample,
  DimensionsDontExample,
  SpinnerDoExample,
  SpinnerDontExample,
} from "../examples/skeleton-guidelines"
import { SkeletonFormatsExample } from "../examples/skeleton-variants"
import { SkeletonAccessibility } from "./skeleton-accessibility"

// Textos dos boards do Skeleton no Figma: Documentações DS IB (Rascunho), node
// 491:916, e Documentações DS APP (Rascunho), node 2218:29421. Os dois têm os
// mesmos textos, copiados literalmente, na ordem dos boards; a pontuação e os
// nomes de componentes com maiúscula são os do APP. Diferenças:
// - Anatomia: o "Icon (opcional)", que só o IB tem, saiu, porque o componente
//   não tem essa parte.
// - Pontos finais na Anatomia e nos Formatos; "do skeleton" → "do Skeleton".
// - "Spinner ou Skeleton?" → "Skeleton ou Spinner?", com o componente da
//   página primeiro, como nos outros tópicos de comparação.

export function SkeletonPage() {
  return (
    <DocPage
      title="Skeleton"
      description="Serve para representar visualmente o carregamento de conteúdo, simulando a estrutura da interface antes que os dados reais sejam exibidos."
      storyTitle="Components/Skeleton"
      accessibility={<SkeletonAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<SkeletonAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Shape",
                description:
                  "Forma do placeholder (linha, bloco, círculo, etc.).",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Formatos">
        <DocRow example={<SkeletonFormatsExample />}>
          <p>Adapte o formato do Skeleton ao conteúdo carregado:</p>
          <TermList
            items={[
              {
                term: "Text",
                description: "Linhas simulando títulos e parágrafos.",
              },
              {
                term: "Avatar/Icon",
                description: "Formas circulares ou quadradas.",
              },
              {
                term: "Media",
                description: "Blocos para imagens ou vídeos.",
              },
              {
                term: "Card/List",
                description: "Combinação de múltiplos shapes.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Dimensões">
        <DocRow example={<DimensionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use dimensões próximas ao conteúdo final.",
              "Represente a quantidade real esperada de conteúdo.",
            ]}
          />
        </DocRow>
        <DocRow example={<DimensionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use tamanhos genéricos desconectados do conteúdo.",
              "Não altere o tamanho entre loading e conteúdo final (evita layout shift).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Skeleton ou Spinner?">
        <DocRow example={<SpinnerDoExample />}>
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
        <DocRow example={<SpinnerDontExample />}>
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

      {/* Os mesmos exemplos de "Progress Bar ou Skeleton?". */}
      <DocTopic title="Skeleton ou Progress Bar?">
        <DocRow example={<ProgressBarDoExample />}>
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
        <DocRow example={<ProgressBarDontExample />}>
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

      {/* Os mesmos exemplos de "Empty State ou Skeleton?". */}
      <DocTopic title="Skeleton ou Empty State?">
        <DocRow example={<EmptyStateDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Skeleton</strong> quando o conteúdo está carregando.
              </>,
              <>
                Use <strong>Empty State</strong> quando não há conteúdo
                disponível.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<EmptyStateDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Empty State</strong> durante carregamento.
              </>,
              <>
                Não use <strong>Skeleton</strong> quando já se sabe que não há
                dados.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
