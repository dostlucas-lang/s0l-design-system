import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { TagAnatomyExample } from "../examples/tag-anatomy"
import {
  IconDoExample,
  IconDontExample,
  IconOnlyDoExample,
  IconOnlyDontExample,
  LabelCautionExample,
  LabelDoExample,
  LabelDontExample,
} from "../examples/tag-guidelines"
import {
  TagColorsExample,
  TagSizesExample,
  TagStatesExample,
} from "../examples/tag-variants"
import { TagAccessibility } from "./tag-accessibility"

// Textos dos boards da Tag no Figma: Documentações DS IB (Rascunho) e
// Documentações DS APP (Rascunho), node 61:45586 nos dois, quase iguais.
// Diferenças:
// - Estados: o fim do texto do Disabled ("indicando indisponibilidade visual
//   sem alterar seu comportamento") foi reescrito e aprovado: no componente, o
//   Icon Clear deixa de responder.
// - Cor e ênfase: o título é o do APP ("Estilo" no IB). "Subtle" → Soft, o nome
//   da prop. A cor Info não está nos boards; texto escrito e aprovado.
//   "relacionados" → "relacionadas".
// - Tamanhos: só no IB, com o título no plural, como nas outras páginas.
// - Apenas ícone: as regras do Tooltip e da informação crítica são só do IB.
// - "Comprimento de label" → "Comprimento da label".
// - "tag" e "tooltip" → "Tag" e "Tooltip"; "ex:" → "ex.:"; pontos finais.

export function TagPage() {
  return (
    <DocPage
      title="Tag"
      description="Serve para representar itens, categorias ou atributos de forma compacta, facilitando a identificação e organização de informações na interface."
      storyTitle="Components/Tag"
      accessibility={<TagAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<TagAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description: "Define a forma e o estilo visual da Tag.",
              },
              {
                term: "Icon/Decoration (opcional)",
                description:
                  "Elemento visual que complementa ou reforça o significado.",
              },
              {
                term: "Label",
                description:
                  "Texto que representa o item, categoria ou atributo.",
              },
              {
                term: "Icon Clear (opcional)",
                description: "Permite remover a Tag quando aplicável.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<TagStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description:
                  "Estado padrão, utilizado para exibir informações de forma estática, sem interação.",
              },
              {
                term: "Disabled",
                // O fim foi reescrito e aprovado.
                description:
                  "Usado quando a Tag estiver inserida em um contexto desabilitado (ex.: dentro de inputs ou cards desativados), indicando indisponibilidade. O Icon Clear deixa de responder.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Cor e ênfase">
        <DocRow example={<TagColorsExample />}>
          <TermList
            items={[
              {
                term: "Neutral",
                description: "Informações neutras com baixo destaque.",
              },
              {
                term: "Accent",
                description:
                  "Informações relacionadas à identidade da marca ou com alto destaque.",
              },
              {
                // Escrito e aprovado: os boards não têm Info.
                term: "Info",
                description:
                  "Informações complementares ou em andamento, sem urgência.",
              },
              {
                term: "Success",
                description: "Associação positiva ou baixa criticidade.",
              },
              {
                term: "Warning",
                description:
                  "Associação de alerta, pendência ou média criticidade.",
              },
              {
                term: "Danger",
                description:
                  "Associação negativa, de erro ou alta criticidade.",
              },
            ]}
          />
          <BulletList
            items={[
              <>
                <strong>Soft:</strong> Utiliza menor contraste visual para
                informações secundárias, categorias ou status de menor destaque.
              </>,
              <>
                <strong>Strong:</strong> Utiliza maior contraste visual para
                destacar informações importantes, facilitar identificação rápida
                ou aumentar a visibilidade do status.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<TagSizesExample />}>
          <p>
            Escolha o tamanho da Tag conforme contexto hierárquico e espaço
            disponível em tela:
          </p>
          <TermList items={[{ term: "Small" }, { term: "Medium" }]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Use para facilitar o reconhecimento semântico da Tag."]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use ícones quando não houver necessidade (ex.: usar o mesmo ícone em várias Tags de um mesmo grupo).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Apenas ícone">
        <DocRow example={<IconOnlyDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use apenas ícone quando o significado for amplamente reconhecido.",
              "Garanta acessibilidade com Tooltip ou label complementar.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconOnlyDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use apenas ícone quando houver risco de ambiguidade.",
              "Não dependa exclusivamente de ícones para transmitir informação crítica.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Comprimento da label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use labels breves, de modo que caibam em uma única linha e sem truncar.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Em caso de necessidade, use truncagem para lidar com labels longas.",
              "Use Tooltip para complementar a informação.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use quebra de linha."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
