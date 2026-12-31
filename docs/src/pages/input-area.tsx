import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputAreaAnatomyExample } from "../examples/input-area-anatomy"
import {
  ErrorDoExample,
  ErrorDontExample,
  HelpDoExample,
  HelpDontExample,
  LabelDoExample,
  LabelDontExample,
  LabelOverflowDoExample,
  LabelOverflowDontExample,
  TextOrAreaDoExample,
  TextOrAreaDontExample,
  ValueOverflowDoExample,
  ValueOverflowDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-area-guidelines"
import { InputAreaStatesExample } from "../examples/input-area-variants"
import { InputAreaAccessibility } from "./input-area-accessibility"

// Textos do board "Documentações DS IB (Rascunho)", seção Doc Input Area
// (node 406:10009). Diferenças da fonte:
// - Descrição e "Input Text ou Input Area?": o "Input Field" do board é o
//   Input Text do DS. A descrição começa com "Serve para" (no board,
//   "Permite inserir"), como as das outras páginas (pedido da pessoa).
// - Anatomia: "Clear Button" virou Button Clear, e o texto dele, copiado de
//   um Select ("removendo a(s) opção(ões) selecionada(s)"), foi reescrito e
//   aprovado. "Icon help" virou Icon Help.
// - Largura: o mínimo de 140px é do texto (a cota do board diz 220px) e foi
//   levado ao componente, como o limite de 152px da altura automática.
//   "container" virou "contêiner", como no Não fazer.
// - Transbordo e Label: pontos finais e "Value" com maiúscula; "labels
//   curtos" virou "labels curtas".
// - Mensagem de erro: o Não fazer terminava em "como."; o exemplo do board
//   ("Erro desconhecido") entrou no texto (aprovado).
// - Icon Help ou Text Help?: "à seleção correta" (copiado de um Select)
//   virou "ao preenchimento correto".

export function InputAreaPage() {
  return (
    <DocPage
      title="Input Area"
      description="Serve para inserir uma quantidade maior de texto do que um Input Text. Indicado para comentários, descrições, observações ou respostas dissertativas. Suporta múltiplas linhas e possui redimensionamento manual opcional."
      storyTitle="Components/Input Area"
      accessibility={<InputAreaAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputAreaAnatomyExample />}>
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
                  "O placeholder instrui a pessoa usuária sobre o texto a ser inserido. Já o value é o próprio texto inserido.",
              },
              {
                term: "Button Clear (opcional)",
                description:
                  "Permite limpar o campo rapidamente, removendo o texto inserido.",
              },
              {
                term: "Resize Handle (opcional)",
                description: "Permite ajustar a altura do campo ao arrastar.",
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
        <DocRow example={<InputAreaStatesExample />}>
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
            items={["Padrão/Máxima: 100% do contêiner pai.", "Mínima: 140px."]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use largura maior que 100% do contêiner pai.",
              "Não use largura menor que 140px.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo de Value">
        <DocRow example={<ValueOverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Value sempre apresenta quebra de linha automática.",
              "A altura do campo é ajustada automaticamente conforme o conteúdo, até um limite de 152px.",
              "Quando o conteúdo ultrapassa o espaço disponível, uma barra de rolagem é exibida.",
              "Habilite o redimensionamento manual do campo, se necessário.",
            ]}
          />
        </DocRow>
        <DocRow example={<ValueOverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não trunque o Value.",
              "Não oculte simultaneamente a Scroll Bar e o Resize Handle em caso de textos compridos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo de Label e Text Help">
        <DocRow example={<LabelOverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Escreva Labels curtas e objetivas que não ultrapassem a largura do input.",
              "Utilize Text Help com quebra de linha automática, respeitando o espaço disponível.",
              "Otimize o conteúdo para que nenhuma informação relevante seja truncada.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelOverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não ultrapasse a largura do input em labels ou feedbacks.",
              "Não trunque textos de feedback ou labels.",
              "Não quebre linhas de forma desnecessária em labels curtas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Insira sempre uma label visível no Input Area.",
              "Use linguagem direta, identificando com clareza o propósito do campo.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não omita a label do Input Area."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Mensagem de erro">
        <DocRow example={<ErrorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Em caso de erro, substitua o texto de ajuda por uma mensagem de erro clara e específica.",
              "Explique o erro ao usuário e oriente como solucioná-lo.",
              "Use linguagem acessível e objetiva.",
            ]}
          />
        </DocRow>
        <DocRow example={<ErrorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exiba erros genéricos, como “Erro desconhecido”.",
              "Não oculte o motivo do erro ou deixe o usuário sem instrução.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Icon Help ou Text Help?">
        <DocRow example={<HelpDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o Icon Help para informações adicionais, não obrigatórias.",
              "Use o Text Help para orientações essenciais ao preenchimento correto.",
              "Priorize mensagens visíveis quando forem indispensáveis à tomada de decisão.",
            ]}
          />
        </DocRow>
        <DocRow example={<HelpDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não oculte informações críticas dentro de um Icon Help.",
              "Não duplique as mensagens no Icon Help e no Text Help.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Input Text ou Input Area?">
        <DocRow example={<TextOrAreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                <strong>Input Text:</strong> Campo de entrada de texto curto,
                geralmente usado para informações como nome, e-mail ou telefone.
              </>,
              <>
                <strong>Input Area:</strong> Campo de entrada para textos
                longos, como descrições ou comentários. Suporta múltiplas linhas
                e pode ter redimensionamento opcional.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<TextOrAreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Input Area para campos que requerem apenas uma linha de texto.",
              "Não aplique Input Text em cenários onde o usuário precisa escrever muito.",
              "Não troque as funções dos componentes.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
