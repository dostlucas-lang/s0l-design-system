import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { EmptyStateAnatomyExample } from "../examples/empty-state-anatomy"
import {
  ActionsDoExample,
  ActionsDontExample,
  AlertDoExample,
  AlertDontExample,
  IconDoExample,
  IconDontExample,
  MessageDoExample,
  MessageDontExample,
  OverflowDoExample,
  OverflowDontExample,
  SkeletonDoExample,
  SkeletonDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/empty-state-guidelines"
import { EmptyStateDirectionExample } from "../examples/empty-state-variants"
import { EmptyStateAccessibility } from "./empty-state-accessibility"

// Textos sintetizados dos boards "Documentações DS APP (Rascunho)" (node
// 2397:1482) e "Documentações DS IB (Rascunho)" (node 61:45590), na ordem do
// APP. Síntese aprovada. Diferenças das fontes:
// - Anatomia: "Media (Icon / Ilustração)" virou Icon (o componente só aceita
//   o Icon Colors). Pelo componente, o Title é opcional e a Description não
//   (as fontes diziam o contrário: o Figma do componente tem Show Title e
//   não tem um toggle da Description). Os 4 itens são os do APP; o IB
//   separava Primary e Secondary Action.
// - Direção: não é tópico nas fontes; vem da prop `direction`. Texto
//   escrito e aprovado.
// - Largura: a máxima é a do componente (360px), não os 480px do IB
//   (decisão aprovada). A mínima de 180px não é aplicada pelo componente;
//   o exemplo a aplica por classe. Fica "Mantenha o conteúdo centralizado"
//   (APP) no lugar de "Centralize o conteúdo em áreas amplas e vazias" (IB);
//   "espaçamento generoso" e a largura total do contêiner vêm do IB.
// - Uso de ícone: o Não fazer do IB sobre ilustrações saiu (o componente
//   não aceita ilustração).
// - Correções: "+" virou "e", "Ex:" virou "ex.:", "Nunca use" virou "Não
//   use", "title" e "description" viraram os nomes das partes (Title e
//   Description), e "empty state" ganhou maiúsculas.
// - Os nomes de outros componentes do DS (Skeleton, Alert) ficam em negrito,
//   como nos boards.

export function EmptyStatePage() {
  return (
    <DocPage
      title="Empty State"
      description="Serve para representar a ausência de conteúdo ou resultados em uma interface, orientando o usuário sobre o motivo e o próximo passo a ser tomado."
      storyTitle="Components/Empty State"
      accessibility={<EmptyStateAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<EmptyStateAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Icon (opcional)",
                description:
                  "Recurso visual que ajuda a contextualizar o estado.",
              },
              {
                term: "Title (opcional)",
                description:
                  "Mensagem principal, clara e objetiva, explicando o estado atual.",
              },
              {
                term: "Description",
                description:
                  "Complementa o título com mais contexto ou instruções.",
              },
              {
                term: "Actions (opcional)",
                description:
                  "Direcionam a pessoa usuária para a resolução do estado.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Não é tópico nas fontes: escrito a partir da prop `direction` e
          aprovado. */}
      <DocTopic title="Direção">
        <DocRow example={<EmptyStateDirectionExample />}>
          <TermList
            items={[
              { term: "Inline", description: "Ações lado a lado. Padrão." },
              {
                term: "Stacked",
                description:
                  "Ações empilhadas, ocupando a largura do Empty State. Use em espaços menores.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Conteúdo e mensagem">
        <DocRow example={<MessageDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use linguagem clara, direta e orientada à ação.",
              "Explique o que aconteceu e o que fazer a seguir.",
              "Adapte o tom ao cenário (neutro, instrucional ou empático).",
            ]}
          />
        </DocRow>
        <DocRow example={<MessageDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use mensagens vagas (ex.: “Nada aqui”, “Erro 404”).",
              "Não culpe o usuário.",
              "Não use tom excessivamente técnico.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e layout">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Largura mínima: 180px.",
              "Largura máxima: 360px.",
              "Mantenha o conteúdo centralizado.",
              "Use espaçamento generoso para destacar o estado.",
              "Use botões empilhados (direção Stacked) em espaços menores.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use larguras menores de 180px.",
              "Não permita que o Empty State ocupe a largura total do contêiner pai.",
              "Não alinhe o Empty State à direita ou à esquerda.",
              "Não use botões lado a lado quando não houver espaço suficiente.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Prefira títulos breves, com no máximo 1 linha.",
              "Quando necessário, use quebra de linha no Title e na Description.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use truncagem no Title ou na Description."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações">
        <DocRow example={<ActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Sempre que possível, ofereça uma ação clara de saída do estado.",
              "Use uma ação primária dominante.",
              "Use ação secundária apenas quando fizer sentido.",
              "Priorize ações que resolvem o problema diretamente.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba Empty State sem ação quando existe um próximo passo possível.",
              "Não use ações genéricas que não ajudam o usuário (ex.: “Saiba mais” sem contexto).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use ícones simples para reforço semântico da mensagem.",
              "Garanta consistência com o contexto (ex.: lupa para busca).",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use iconografia sem relação direta com a mensagem exibida.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Empty State ou Skeleton?">
        <DocRow example={<SkeletonDoExample />}>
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
        <DocRow example={<SkeletonDontExample />}>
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

      <DocTopic title="Empty State ou Alert?">
        <DocRow example={<AlertDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Empty State</strong> para ausência de conteúdo na
                página.
              </>,
              <>
                Use <strong>Alert</strong> para comunicar status ou mensagens do
                sistema.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<AlertDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
