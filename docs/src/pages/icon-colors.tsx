import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { IconColorsAnatomyExample } from "../examples/icon-colors-anatomy"
import {
  ColorDoExample,
  ColorDontExample,
} from "../examples/icon-colors-guidelines"
import { IconColorsContainerExample } from "../examples/icon-colors-variants"
import { IconColorsAccessibility } from "./icon-colors-accessibility"

// Textos do board "Documentações DS APP (Rascunho)" (node 2283:10695).
// Diferenças da fonte:
// - Uso de cor: a Neutral saiu (o componente não tem), e a Info entrou depois
//   da Accent, com texto escrito e aprovado. O texto depois dos dois-pontos
//   começa com maiúscula e termina com ponto.
// - Container: não é tópico no board; vem da prop `container`. Texto escrito
//   e aprovado.

export function IconColorsPage() {
  return (
    <DocPage
      title="Icon Colors"
      description="Serve para destacar um ícone, reforçando significado, hierarquia ou status."
      storyTitle="Components/Icon Colors"
      accessibility={<IconColorsAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<IconColorsAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container (opcional)",
                description:
                  "Área de fundo que envolve o ícone, responsável por dar destaque visual.",
              },
              {
                term: "Icon",
                description: "Elemento principal que comunica significado.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Não é tópico no board: escrito a partir da prop `container` e
          aprovado. */}
      <DocTopic title="Container">
        <DocRow example={<IconColorsContainerExample />}>
          <TermList
            items={[
              {
                term: "Sem container",
                description: "Só o ícone, na cor escolhida. Padrão.",
              },
              {
                term: "Com container",
                description:
                  "O ícone sobre um fundo suave da mesma cor. Use para dar mais destaque ao ícone.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de cor">
        <DocRow example={<ColorDoExample />}>
          <GuidanceLabel kind="do" />
          <p>Escolha a cor mais adequada para a semântica de cada contexto:</p>
          <BulletList
            items={[
              <>
                <strong>Accent:</strong> Ação ou destaque principal.
              </>,
              // Não está no board: escrito e aprovado.
              <>
                <strong>Info:</strong> Informação ou orientação.
              </>,
              <>
                <strong>Success:</strong> Confirmação.
              </>,
              <>
                <strong>Warning:</strong> Atenção.
              </>,
              <>
                <strong>Danger:</strong> Erro.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ColorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use cores conflitantes com a semântica do contexto."]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
