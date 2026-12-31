import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { AvatarAnatomyExample } from "../examples/avatar-anatomy"
import {
  InitialsDoExample,
  InitialsDontExample,
  PhotoProportionDoExample,
  PhotoProportionDontExample,
} from "../examples/avatar-guidelines"
import {
  AvatarColorsExample,
  AvatarSizesExample,
} from "../examples/avatar-variants"
import { AvatarAccessibility } from "./avatar-accessibility"

// Textos do texto colado pela pessoa (uma fonte só), copiados literalmente.
// Diferenças em relação à fonte:
// - Tamanhos: a fonte lista XX-Large, que o componente não tem (vai até
//   X-Large, prop `size` xs–xl). Ficam só os 5 (aprovado).
// - Cores: não é tópico na fonte. Vem da prop `color`; texto escrito e
//   aprovado. "Accent: cor padrão." passou a "Cor padrão.", pela regra da
//   skill de documentação (texto depois dos dois-pontos com maiúscula).

export function AvatarPage() {
  return (
    <DocPage
      title="Avatar"
      description="Serve para representar usuários, contas ou entidades por meio de imagem ou iniciais, facilitando identificação visual rápida dos usuários."
      storyTitle="Components/Avatar"
      accessibility={<AvatarAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<AvatarAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description: "Área circular que delimita o Avatar.",
              },
              {
                term: "Foto (opcional)",
                description: "Foto do usuário ou entidade.",
              },
              {
                term: "Iniciais",
                description:
                  "Texto exibido quando não houver imagem disponível.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<AvatarSizesExample />}>
          <p>
            Escolha o tamanho do Avatar conforme a necessidade de cada cenário
          </p>
          <TermList
            items={[
              { term: "X-Small" },
              { term: "Small" },
              { term: "Medium" },
              { term: "Large" },
              { term: "X-Large" },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Escrito e aprovado: a fonte não tem tópico de cores. */}
      <DocTopic title="Cores">
        <DocRow example={<AvatarColorsExample />}>
          <p>
            A cor muda o fundo e o texto das iniciais. Avatares com foto não
            mudam.
          </p>
          <TermList
            items={[
              { term: "Accent", description: "Cor padrão." },
              { term: "Blue" },
              { term: "Green" },
              { term: "Yellow" },
              { term: "Red" },
            ]}
          />
          <p>
            Use as cores para diferenciar pessoas lado a lado, como em listas e
            grupos. A cor não tem significado: não a use para comunicar status.
          </p>
        </DocRow>
      </DocTopic>

      <DocTopic title="Proporções da foto">
        <DocRow example={<PhotoProportionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "A foto deve respeitar configurações mínimas de medidas e resolução para ser cadastrável no Avatar.",
              "Mantenha as proporções da foto fixas para evitar distorções.",
            ]}
          />
        </DocRow>
        <DocRow example={<PhotoProportionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não distorça fotos para preencher o container.",
              "Não utilize imagens distorcidas ou cortadas incorretamente.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Iniciais">
        <DocRow example={<InitialsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando a pessoa usuária não possuir foto cadastrada, use as iniciais de seu nome e último sobrenome.",
            ]}
          />
        </DocRow>
        <DocRow example={<InitialsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe o Avatar vazio de conteúdo",
              "Não use iniciais diferentes do recomendado",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
