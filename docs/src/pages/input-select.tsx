import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputSelectAnatomyExample } from "../examples/input-select-anatomy"
import {
  CompareCautionExample,
  CompareDoExample,
  ErrorDoExample,
  ErrorDontExample,
  LabelCautionExample,
  LabelDoExample,
  LabelDontExample,
  OverflowDoExample,
  OverflowDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-select-guidelines"
import { InputSelectStatesExample } from "../examples/input-select-variants"
import { InputSelectAccessibility } from "./input-select-accessibility"

// Textos de dois boards da BMP: "Documentações DS IB (Rascunho)", seção Doc
// Input Select (node 1346:3553), e "Documentações DS APP (Rascunho)" (node
// 369:21238), sintetizados e aprovados. Diferenças da fonte:
// - Descrição: começa com "Serve para" (no board, "Permite a seleção de").
// - Anatomia: "Icon Info" virou Icon Help e "Clear Button" virou Button
//   Clear, como no Input Number e no Input Area. O Prefix entrou, com um
//   texto novo, porque o componente o tem. O "menu" do Chevron é o
//   Dropdown do DS.
// - Estados: o Default perdeu o "sem seleção" (o exemplo vem preenchido); o
//   "menu" do Active virou o Dropdown; o Error usa o texto do Input Number
//   (sem "ao usuário"); "Read-only" virou Read Only.
// - Tamanhos: o tópico saiu. O Input Select do DS tem um tamanho só, o
//   Small do board (a label fora do campo de 40px).
// - Largura: o mínimo de 96px (o do APP e das cotas; o IB dizia "2x a altura
//   do campo", 80px no Small e 112px no Medium) foi levado ao componente.
//   "container" virou "contêiner".
// - Transbordo: o Não fazer é o do APP (o do IB repetia a regra do Text Help
//   e não tinha a do Value). "Help Text" virou Text Help, e "value", Value.
// - "Uso de label" virou Label, como no Input Number. O Não fazer é o do APP
//   (o do IB falava do campo preenchido), com o artigo ("Não omita a
//   label"); "No Input Select uso" ganhou a vírgula.
// - Mensagem de erro: o Não fazer é o do APP ("genéricas ou sem contexto").
// - "Input Select ou Radio/Checkbox?" (IB) virou o título do APP, "Input
//   Select ou Radio Button/Checkbox?". O Cuidado dizia "para menos de três
//   opções", e o Fazer, "até três": ficou "até 6" nos dois, o limite do Radio
//   Button e do Checkbox (aprovado).
// - Em todo o texto: maiúscula depois dos dois-pontos e ponto final.

export function InputSelectPage() {
  return (
    <DocPage
      title="Input Select"
      description="Serve para selecionar uma ou mais opções a partir de uma lista flutuante."
      storyTitle="Components/Input Select"
      accessibility={<InputSelectAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputSelectAnatomyExample />}>
          <TermList
            items={[
              { term: "Label", description: "Indica a finalidade do campo." },
              {
                term: "Obrigatório/Opcional",
                description:
                  "Indica obrigatoriedade ou não do preenchimento do campo.",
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
                term: "Prefix (opcional)",
                description: "Texto antes do valor, como R$ ou +55.",
              },
              {
                term: "Placeholder/Value",
                description:
                  "O placeholder instrui a pessoa usuária a selecionar uma opção ou mais. Já o value exibe a(s) opção(ões) selecionada(s).",
              },
              {
                term: "Button Clear (opcional)",
                description:
                  "Permite limpar o campo rapidamente, removendo a(s) opção(ões) selecionada(s).",
              },
              {
                term: "Chevron",
                description:
                  "Indica que, ao clicar no campo, o Dropdown é exibido.",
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
        <DocRow example={<InputSelectStatesExample />}>
          <TermList
            items={[
              { term: "Default", description: "Campo pronto para interação." },
              {
                term: "Hover",
                description: "Quando o cursor é posicionado em cima do campo.",
              },
              {
                term: "Active",
                description:
                  "Quando o campo é clicado ou selecionado via Tab no teclado. Exibe o Dropdown para seleção.",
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
            items={[
              "Padrão/Máxima: 100% do contêiner pai.",
              "Mínima: 96px.",
              "Ajuste a largura conforme o contexto da interface.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não ultrapasse 100% do contêiner pai.",
              "Não defina larguras menores do que os valores mínimos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Escreva labels curtas e diretas que caibam sem truncamento ou quebra de linha.",
              "Permita truncamento do Value, caso o espaço seja insuficiente.",
              "Utilize a quebra de linha automática no Text Help, respeitando a largura do input.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use quebra de linha nas labels.",
              "Não permita que a label exceda a largura do input.",
              "Não use quebra de linha no placeholder ou Value.",
              "Não trunque ou permita que o Text Help exceda a largura do input.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "No Input Select, o uso de label é obrigatório por padrão.",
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
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não omita a label quando o contexto não for autoexplicativo.",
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
          <BulletList
            items={["Não use mensagens genéricas ou sem contexto."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Input Select ou Radio Button/Checkbox?">
        <DocRow example={<CompareDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use o <strong>Input Select</strong> quando houver mais de 6
                opções de escolha.
              </>,
              <>
                Prefira <strong>Radio Button</strong> ou{" "}
                <strong>Checkbox</strong> quando houver até 6 opções.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<CompareCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              <>
                Apesar de não ser proibido, evite usar{" "}
                <strong>Input Select</strong> para até 6 opções.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
