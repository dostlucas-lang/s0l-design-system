import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { DividerAnatomyExample } from "../examples/divider-anatomy"
import {
  ExtentDoExample,
  ExtentDontExample,
  SeparationDoExample,
  SeparationDontExample,
  SpaceDoExample,
  SpaceDontExample,
  SpacingDoExample,
  SpacingDontExample,
} from "../examples/divider-guidelines"
import { DividerOrientationExample } from "../examples/divider-variants"
import { DividerAccessibility } from "./divider-accessibility"

// Página sem board de referência no Figma: os textos foram escritos do zero,
// por boas práticas de mercado e pelas convenções das outras páginas, e
// aprovados pela pessoa. A descrição é a da story, e a Anatomia e a
// Orientação seguem o componente. A comparação com a linha própria de outros
// componentes (List Item, Accordion, Dropdown) saiu a pedido da pessoa.

export function DividerPage() {
  return (
    <DocPage
      title="Divider"
      description="Serve para separar visualmente conteúdos ou seções, facilitando a organização e a leitura das informações."
      storyTitle="Components/Divider"
      accessibility={<DividerAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DividerAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Line",
                description: "Linha de 1px que separa os conteúdos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Orientação">
        <DocRow example={<DividerOrientationExample />}>
          <TermList
            items={[
              {
                term: "Horizontal",
                description:
                  "Separa conteúdos empilhados e ocupa a largura do contêiner. Padrão.",
              },
              {
                term: "Vertical",
                description:
                  "Separa conteúdos lado a lado e ocupa a altura da linha.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Separação de conteúdos">
        <DocRow example={<SeparationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o Divider para separar grupos de conteúdo com assuntos diferentes.",
              "Mantenha juntos, sem Divider, os itens de um mesmo grupo.",
            ]}
          />
        </DocRow>
        <DocRow example={<SeparationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não separe um título do conteúdo dele.",
              "Não use o Divider entre todos os elementos da tela.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Extensão">
        <DocRow example={<ExtentDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ocupe toda a largura ou a altura do conteúdo que o Divider separa.",
              "Mantenha a mesma extensão em todos os Dividers de um conjunto.",
            ]}
          />
        </DocRow>
        <DocRow example={<ExtentDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não ultrapasse as margens do conteúdo.",
              "Não misture extensões diferentes num mesmo conjunto.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Espaçamento">
        <DocRow example={<SpacingDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Use o mesmo espaço dos dois lados do Divider."]}
          />
        </DocRow>
        <DocRow example={<SpacingDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não encoste o Divider no conteúdo.",
              "Não use espaços diferentes de cada lado.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Divider ou espaço em branco?">
        <DocRow example={<SpaceDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                <strong>Divider:</strong> Use quando o espaço sozinho não deixa
                claro onde um grupo termina e outro começa.
              </>,
              <>
                <strong>Espaço em branco:</strong> Prefira quando títulos e
                distâncias já separam os grupos.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SpaceDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o Divider para compensar a falta de espaço entre os conteúdos.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
