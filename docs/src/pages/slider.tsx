import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { SliderAnatomyExample } from "../examples/slider-anatomy"
import {
  IconsDoExample,
  IconsDontExample,
  InputTextDoExample,
  InputTextDontExample,
  PrecisionDoExample,
  PrecisionDontExample,
  RangeDoExample,
  RangeDontExample,
  ScaleDoExample,
  ScaleDontExample,
  SelectDoExample,
  SelectDontExample,
  UpdateDoExample,
  UpdateDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/slider-guidelines"
import {
  SliderStatesExample,
  SliderTypesExample,
} from "../examples/slider-variants"
import { SliderAccessibility } from "./slider-accessibility"

// Textos dos boards "Documentações DS IB (Rascunho)", seção 941:24071, e
// "Documentações DS APP (Rascunho)", seção 2284:22318, da BMP. Os textos dos
// dois são iguais. Diferenças da fonte:
// - Estados: o Hover, que só o IB tem, saiu: não existe no componente nem no
//   APP (decisão da pessoa).
// - "Comportamento" virou "Atualização do valor", e as regras do Fazer ("A
//   interação por toque e arraste na track", "O valor é atualizado em tempo
//   real durante o arraste") foram para o imperativo (aprovado).
// - Precisão e entrada manual: "Input" virou Input Text, o componente do
//   exemplo.
// - Largura e layout: os mínimos de 160px e 200px foram levados ao
//   componente (decisão da pessoa).
// - Slider ou Input Text?: "Não use Slider para quando não houver" virou
//   "Não use Slider quando não houver".
// - "Slider ou Input Select/Menu?" virou "Slider ou Input Select?": o Menu é
//   o Dropdown, a lista do Input Select.
// - Em todo o texto: ponto final.

export function SliderPage() {
  return (
    <DocPage
      title="Slider"
      description="Serve para selecionar valores dentro de um intervalo, por meio de interação direta com um controle deslizante."
      storyTitle="Components/Slider"
      accessibility={<SliderAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<SliderAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Background (Track)",
                description:
                  "Linha base que representa o intervalo total disponível.",
              },
              {
                term: "Fill",
                description: "Indica visualmente o valor selecionado.",
              },
              {
                term: "Handle (Thumb)",
                description:
                  "Elemento interativo que o usuário arrasta para alterar o valor.",
              },
              {
                term: "Scale (opcional)",
                description:
                  "Marcações visuais que ajudam a interpretar os valores.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<SliderStatesExample />}>
          <TermList
            items={[
              { term: "Default", description: "Disponível para interação." },
              { term: "Focus", description: "Indica navegação por teclado." },
              { term: "Disabled", description: "Indisponível para interação." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<SliderTypesExample />}>
          <TermList
            items={[
              {
                term: "Valor único",
                description:
                  "Permite selecionar um único valor dentro de um intervalo.",
              },
              {
                term: "Intervalo (Range)",
                description:
                  "Permite selecionar um intervalo entre dois valores.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de escala">
        <DocRow example={<ScaleDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use escala quando os valores não são óbvios.",
              "Use divisões consistentes (ex: 0–100 em passos de 25).",
              "Use escala para facilitar precisão.",
            ]}
          />
        </DocRow>
        <DocRow example={<ScaleDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não exiba marcações em excesso."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Atualização do valor">
        <DocRow example={<UpdateDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita a interação por toque e arraste na track.",
              "Atualize o valor em tempo real durante o arraste.",
            ]}
          />
        </DocRow>
        <DocRow example={<UpdateDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não atualize o valor somente após o fim da interação."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Precisão e entrada manual">
        <DocRow example={<PrecisionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Combine com Input Text quando precisão for importante.",
              "Permita digitação direta para valores exatos.",
            ]}
          />
        </DocRow>
        <DocRow example={<PrecisionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não force uso exclusivo do Slider para valores críticos."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção de intervalo">
        <DocRow example={<RangeDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use dois handles para definir início e fim.",
              "Permita movimentação independente dos handles.",
              "Garanta que o valor inicial nunca ultrapasse o final.",
            ]}
          />
        </DocRow>
        <DocRow example={<RangeDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita a seleção de valor final menor que o valor inicial.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícones">
        <DocRow example={<IconsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Você pode substituir a escala por ícones para representar extremos (ex: volume mínimo/máximo) quando for conveniente.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não dependa apenas de ícones para a compreensão do Slider, principalmente quando o ícone não for facilmente reconhecível.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e layout">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Largura mínima para Slider de seleção única: 160px.",
              "Largura mínima para Range Slider: 200px.",
              "Use largura suficiente para permitir controle preciso conforme contexto.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Sliders menores que 160px ou Range Sliders menores que 200px.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Slider ou Input Text?">
        <DocRow example={<InputTextDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Slider</strong> para selecionar valores em um
                intervalo contínuo e conhecido, quando a precisão exata não é
                crítica (ex: 0–100, volume, intensidade).
              </>,
              <>
                Use <strong>Input Text</strong> quando o intervalo for amplo ou
                não previsível.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<InputTextDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Slider</strong> quando não houver um intervalo
                claro, quando houver grande granularidade, ou quando a precisão
                numérica for essencial.
              </>,
              <>
                Não use <strong>Input Text</strong> quando a intenção for ajuste
                rápido e exploratório.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Slider ou Input Select?">
        <DocRow example={<SelectDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Slider</strong> quando houver um intervalo
                específico de valores ou uma grande quantidade de opções.
              </>,
              <>
                Use <strong>Input Select</strong> quando houver mais de 6 opções
                discretas e nomeadas (ex.: dias da semana). Com até 6 opções,
                use <strong>Radio Button</strong>.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SelectDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Slider</strong> para poucas opções fixas (ex: 3
                a 5 valores) ou quando cada valor tiver significado específico e
                não apenas numérico.
              </>,
              <>
                Não use <strong>Input Select</strong> para ranges extensos ou
                valores numéricos sequenciais ou quando a interação exigir
                ajustes rápidos e experimentação contínua.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
