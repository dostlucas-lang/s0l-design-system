import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputNumberAnatomyExample } from "../examples/input-number-anatomy"
import {
  ErrorDoExample,
  ErrorDontExample,
  LabelCautionExample,
  LabelDoExample,
  SelectDoExample,
  SelectDontExample,
  SliderDoExample,
  SliderDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-number-guidelines"
import { InputNumberStatesExample } from "../examples/input-number-variants"
import { InputNumberAccessibility } from "./input-number-accessibility"

// Textos do board "Documentações DS IB (Rascunho)", seção Doc Input Number
// (node 406:13684), da BMP. Diferenças da fonte:
// - Anatomia: "Icon Info" virou Icon Help, como no Input Area; "Value"
//   virou Placeholder/Value, e o texto fala de "valor" no lugar de "texto"
//   (aprovado); "Button minus/plus" viraram Button Minus e Button Plus.
// - Estados: o "Não ocorre em caso de Input Search" do Error e do Read-only
//   (copiado do Input Text) saiu; o Error usa o texto do Input Area
//   ("Sinaliza que houve um erro…"), e "Read-only" virou Read Only, como no
//   Input Area (aprovado).
// - Tamanhos: o tópico saiu. O Input Number do DS tem um tamanho só, o
//   Small do board (a label fora do campo de 40px).
// - Largura: o mínimo do Small (132px) foi levado ao componente; o do
//   Medium (180px) e o "1,5x a altura do campo" saíram. "container" virou
//   "contêiner", e "referância" virou "referência".
// - Label: "No Input Number uso de label" ganhou a vírgula e o artigo
//   (aprovado).
// - "Input Number ou Input Select/Dropdown?" virou "Input Number ou Input
//   Select?": o Dropdown é a lista do Input Select (aprovado).
// - Em todo o texto: maiúscula depois dos dois-pontos e ponto final.

export function InputNumberPage() {
  return (
    <DocPage
      title="Input Number"
      description="Serve para inserir ou ajustar valores numéricos de forma controlada."
      storyTitle="Components/Input Number"
      accessibility={<InputNumberAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputNumberAnatomyExample />}>
          <TermList
            items={[
              { term: "Label", description: "Indica a finalidade do campo." },
              {
                term: "Obrigatório",
                description:
                  "Indica que o preenchimento do campo é obrigatório.",
              },
              {
                term: "Icon Help (opcional)",
                description:
                  "Exibe um Tooltip com informações adicionais sobre o campo.",
              },
              {
                term: "Icon (opcional)",
                description: "Reforça semanticamente o propósito do campo.",
              },
              {
                term: "Placeholder/Value",
                description:
                  "O placeholder instrui a pessoa usuária sobre o valor a ser inserido. Já o value é o próprio valor inserido.",
              },
              {
                term: "Button Minus",
                description:
                  "Diminui o valor do campo em uma unidade a cada clique, respeitando o valor mínimo definido.",
              },
              {
                term: "Button Plus",
                description:
                  "Aumenta o valor do campo em uma unidade a cada clique, respeitando o valor máximo definido.",
              },
              {
                term: "Text Help (opcional)",
                description:
                  "Opcionalmente, pode fornecer contexto ou explicações complementares sobre o campo. Em caso de erro, seu uso é obrigatório e deve informar como resolver o problema.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<InputNumberStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Campo pronto para interação, sem seleção.",
              },
              {
                term: "Hover",
                description: "Quando o cursor é posicionado em cima do campo.",
              },
              {
                term: "Active",
                description:
                  "Quando o campo é clicado ou selecionado via Tab no teclado.",
              },
              {
                term: "Error",
                description:
                  "Sinaliza que houve um erro e indica como solucioná-lo.",
              },
              {
                term: "Read Only",
                description:
                  "Quando o input precisa ser legível, mas não modificável. Todas as funções interativas são removidas, mas é focalizável, acessível por leitores de tela e possui contraste para legibilidade.",
              },
              {
                term: "Disabled",
                description:
                  "Quando o campo não é interativo em nenhuma circunstância. Não é focalizável ou lido por leitores de tela e não precisa garantir contraste mínimo de texto.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["Padrão/Máxima: 100% do contêiner pai.", "Mínima: 132px."]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não ultrapasse 100% do contêiner pai.",
              "Não defina larguras menores que o valor de referência.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "No Input Number, o uso de label é obrigatório por padrão.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "A label pode ser dispensada apenas quando o contexto é autoexplicativo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Mensagem de erro">
        <DocRow example={<ErrorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mostre a mensagem de erro no lugar do texto de ajuda, caso exista.",
              "Explique claramente qual erro ocorreu e como resolvê-lo.",
            ]}
          />
        </DocRow>
        <DocRow example={<ErrorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use mensagens genéricas sem contexto."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Input Number ou Slider?">
        <DocRow example={<SliderDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Input Number</strong> quando for necessário inserir
                valores exatos ou específicos.
              </>,
              <>
                Use <strong>Slider</strong> para selecionar valores em um
                intervalo contínuo e conhecido, quando a precisão exata não é
                crítica.
              </>,
              <>
                Exceção: ao lado de um Slider, o campo para digitar o valor é o{" "}
                <strong>Input Text</strong>.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SliderDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Slider</strong> quando a precisão numérica for
                essencial.
              </>,
              <>
                Não use <strong>Input Number</strong> quando a intenção for
                ajuste rápido e exploratório.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Input Number ou Input Select?">
        <DocRow example={<SelectDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Utilize <strong>Input Number</strong> para valores livres dentro
                de regras definidas.
              </>,
              <>
                Prefira <strong>Input Select</strong> quando houver mais de 6
                opções pré-definidas. Com até 6, use{" "}
                <strong>Radio Button</strong>.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<SelectDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não utilize <strong>Input Select</strong> para listas extensas
                de números sequenciais.
              </>,
              <>
                Não utilize <strong>Input Number</strong> para escolha entre
                valores fixos e não sequenciais.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
