import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { BadgeAnatomyExample } from "../examples/badge-anatomy"
import {
  CharacterLimitDoExample,
  CharacterLimitDontExample,
  PositionDoExample,
  PositionDontExample,
} from "../examples/badge-guidelines"
import {
  BadgeStyleExample,
  BadgeVariationsExample,
} from "../examples/badge-variants"
import { BadgeAccessibility } from "./badge-accessibility"

// Textos do board "Badge" do Figma (Documentações DS APP (Rascunho), node
// 2199:19075), copiados literalmente, na ordem do board. Diferenças:
// - Estilo: ficam as cores do componente (prop `color`), não as do board
//   (decidido com a pessoa). Sai Disabled, que o componente não tem; entra
//   Info. Os textos de Neutral (vazio no board) e Info foram escritos e
//   aprovados. "Sucess" corrigido para Success, o nome da cor.

export function BadgePage() {
  return (
    <DocPage
      title="Badge"
      description="Serve para destacar informações complementares, status, notificações ou quantidades de forma rápida e contextual"
      storyTitle="Components/Badge"
      accessibility={<BadgeAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<BadgeAnatomyExample />}>
          <TermList
            items={[
              { term: "Container" },
              { term: "Label", description: "Número exibido internamente." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estilo">
        <DocRow example={<BadgeStyleExample />}>
          <TermList
            items={[
              {
                term: "Brand",
                description: "Ação principal de alerta dentro do contexto.",
              },
              {
                // Escrito e aprovado: o board não tem Info.
                term: "Info",
                description:
                  "Indica uma informação nova ou uma atualização, sem urgência.",
              },
              {
                term: "Success",
                description:
                  "Indica que um evento ou ação foi concluído com êxito.",
              },
              {
                term: "Warning",
                description:
                  "Alerta sobre algo que pode precisar de atenção em breve.",
              },
              {
                term: "Danger",
                description:
                  "Comunica erro ou situação crítica que requer atenção imediata.",
              },
              {
                // Escrito e aprovado: sem texto no board. Fica entre Danger e
                // Inverse, a pedido da pessoa (no board, é o primeiro).
                term: "Neutral",
                description:
                  "Contagem ou indicação sem prioridade, com pouco destaque visual.",
              },
              {
                term: "Inverse",
                description:
                  "Use para dar destaque à Badge sobre fundo contrastante em relação ao fundo do tema (ex: fundo escuro no Light Mode, fundo claro no Dark Mode).",
              },
              {
                term: "On Color",
                description:
                  "Use para dar destaque à Badge sobre fundo colorido.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Variações">
        <DocRow example={<BadgeVariationsExample />}>
          <TermList
            items={[
              {
                term: "Indicador",
                description:
                  "Utilizado apenas como ponto visual sem conteúdo interno.",
              },
              {
                term: "Numérico",
                description: "Exibe contagens ou quantidades reduzidas.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Posicione próximo ao componente relacionado, mantendo associação visual clara.",
              "Quando usar sobreposto ao componente relacionado, alinhe no canto superior direito.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobreponha a Badge a conteúdo importante.",
              "Não posicione a Badge de maneira inconsistente em relação às recomendações padrão.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Limite de caracteres">
        <DocRow example={<CharacterLimitDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize apenas informação numérica no Badge.",
              "Utilize no máximo 3 algarismos. No caso de valores acima de 999, adicione um “+” (ex.: 999+).",
            ]}
          />
        </DocRow>
        <DocRow example={<CharacterLimitDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize textos ou palavras dentro da Badge.",
              "Não permita crescimento horizontal excessivo do componente.",
              "Não reduza tamanho da tipografia para acomodar grandes quantidades.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
