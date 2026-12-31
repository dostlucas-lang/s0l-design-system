import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { TooltipAnatomyExample } from "../examples/tooltip-anatomy"
import {
  ComplementDoExample,
  ComplementDontExample,
  InteractionDoExample,
  InteractionDontExample,
  LabelDoExample,
  LabelDontExample,
  PositionDoExample,
  PositionDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/tooltip-guidelines"
import { TooltipAccessibility } from "./tooltip-accessibility"

// Textos dos boards do Tooltip no Figma: Documentações DS IB (Rascunho) e
// Documentações DS APP (Rascunho), node 62:45651 nos dois. O IB é a fonte
// principal. Diferenças:
// - "tooltip" e "tootltip" viraram Tooltip; "container" e "contêiner" viraram
//   container, como na Anatomia; "(ex: …)" virou "(ex.: …)"; os itens sem
//   ponto final ganharam o ponto; "Exiba tooltip" ganhou o artigo.
// - As props `side` e `align` não têm tópico próprio: o Posicionamento já as
//   mostra (pedido da pessoa).
// - Posicionamento: as margens de 24px dos boards estão no componente (decisão
//   da pessoa).
// - Informação complementar: no APP, o título é "Quando usar", e a regra das
//   instruções essenciais não aparece.
// - Interação: junta o IB (hover e foco) e o APP (toque). O toque vale só para
//   telas sem mouse (decisão da pessoa) e está no componente; por isso, "Não
//   exija clique para exibir tooltip" ganhou "Em telas com mouse".
// - Sem documento de acessibilidade: a aba fica em construção.

export function TooltipPage() {
  return (
    <DocPage
      title="Tooltip"
      description="Serve para fornecer informações complementares de forma contextual e temporária, acionado por hover ou foco."
      storyTitle="Components/Tooltip"
      accessibility={<TooltipAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TooltipAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Estrutura visual que contém o conteúdo do Tooltip.",
              },
              {
                term: "Label",
                description:
                  "Texto que descreve ou complementa o elemento associado.",
              },
              {
                term: "Pointer",
                description:
                  "Indica visualmente a relação entre o Tooltip e o elemento de origem.",
              },
              {
                term: "Trigger",
                description:
                  "Elemento que ativa o Tooltip (ex.: ícone, botão, texto).",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e transbordo">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Tooltip possui uma largura máxima de 240px.",
              "O container se adapta ao tamanho da label até preencher o tamanho máximo.",
              "A partir de 240px de largura, use quebra de linha.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use truncagem na label.",
              "Não use o Tooltip com larguras maiores que 240px.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label concisa">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use textos curtos e diretos, até no máximo 4 linhas.",
              "Foque em uma única informação.",
              "Escreva de forma clara e objetiva.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use textos longos, com mais de 4 linhas.",
              "Não inclua múltiplos tópicos no mesmo Tooltip.",
              "Não use linguagem vaga ou ambígua.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O pointer deve sempre apontar para o trigger.",
              "Utilize offset de 16px partindo do container.",
              "Respeite as margens da viewport.",
              "Ajuste automaticamente a posição quando não houver espaço.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não posicione o Tooltip fora da área visível.",
              "Não sobreponha conteúdo importante.",
              "Não fixe posição sem considerar o espaço em tela.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Informação complementar">
        <DocRow example={<ComplementDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para informações complementares e contextuais.",
              "Use para esclarecer dúvidas rápidas.",
              "Use em elementos compactos (ícones, ações, abreviações).",
            ]}
          />
        </DocRow>
        <DocRow example={<ComplementDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use para informações críticas.",
              "Não use para instruções essenciais.",
              "Não use para conteúdo que o usuário precisa ver sempre.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Interação">
        <DocRow example={<InteractionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Exiba o Tooltip em hover e foco.",
              "Garanta acessibilidade via teclado.",
              "Oculte ao perder foco ou hover.",
              "Em telas sem mouse, exiba o Tooltip ao tocar no trigger e feche ao tocar fora dele.",
              "Garanta área de toque adequada para facilitar a interação.",
            ]}
          />
        </DocRow>
        <DocRow example={<InteractionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Em telas com mouse, não exija clique para exibir o Tooltip.",
              "Não exija pressionar e segurar para exibir o Tooltip.",
              "Não mantenha o Tooltip fixo na tela.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
