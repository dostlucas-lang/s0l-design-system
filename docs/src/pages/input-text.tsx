import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  TextOrAreaDoExample,
  TextOrAreaDontExample,
} from "../examples/input-area-guidelines"
import { InputTextAnatomyExample } from "../examples/input-text-anatomy"
import {
  ActionDontExample,
  ErrorDoExample,
  ErrorDontExample,
  HelpDoExample,
  HelpDontExample,
  IconDoExample,
  IconDontExample,
  LabelCautionExample,
  LabelDoExample,
  OverflowDoExample,
  OverflowDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-text-guidelines"
import { ActionDoExample } from "../examples/input-text-copy-demo"
import { InputTextStatesExample } from "../examples/input-text-variants"
import { InputTextAccessibility } from "./input-text-accessibility"

// Textos do board da BMP "Documentações DS IB (Rascunho)", seção Doc Input
// Text (node 354:24961), aprovados. Diferenças da fonte:
// - Intro: o Alert "Use o painel de variações deste card…" saiu (é uma
//   instrução do Figma).
// - Anatomia: "Icon Info" virou Icon Help e "Clear Button" virou Button
//   Clear, como no Input Area; o texto do Button Clear, copiado de um Select
//   ("removendo a(s) opção(ões) selecionada(s)"), é o do Input Area. O
//   Prefix entrou, com um texto novo, porque o componente o tem.
// - Estados: o Default perdeu o "sem seleção" (o exemplo vem preenchido); o
//   Error usa o texto do Input Number (sem "ao usuário"), e as menções ao
//   Input Search saíram; "Read-only" virou Read Only.
// - Tamanhos: o tópico saiu. O Input Text do DS tem um tamanho só, o Small
//   do board (a label fora do campo de 40px).
// - Largura: só o mínimo do Small (60px), levado ao componente; "container"
//   virou "contêiner".
// - Transbordo: "texto de feedback" virou Text Help, e "value", Value.
// - Label: "No Input Field" virou "No Input Text," (o Input Field do board
//   é o Input Text do DS).
// - Mensagem de erro: o Não fazer citava "Opção inválida", copiado do
//   Select; ficou "Não use mensagens genéricas sem contexto."
// - Busca e senha têm página própria (Input Search e Input Password): os
//   tópicos "Label em buscas" e "Erro em buscas" foram para a do Input
//   Search, e as senhas saíram da descrição, dos textos ("mostrar/ocultar
//   senha", "nome, e-mail ou senha") e dos exemplos (decisão da pessoa).
// - "Uso de ícone" e "Ação interna" (camadas Ícones e Action Inset):
//   "ex:" virou "ex.:". O feedback da ação é um Toast, e não o Tooltip nem a
//   mudança de ícone do board (pedido da pessoa).
// - "Icon Info ou Text Help?" virou "Icon Help ou Text Help?", com os textos
//   do Input Area ("ao preenchimento correto", e não "à seleção correta").
// - "Input Text ou Input Area?": os textos e os exemplos da página do Input
//   Area, reaproveitados.
// - Em todo o texto: maiúscula depois dos dois-pontos e ponto final.

export function InputTextPage() {
  return (
    <DocPage
      title="Input Text"
      description="Serve para inserir dados textuais. Pode ser adaptado para diferentes casos de uso, como texto comum, telefones, entre outros."
      storyTitle="Components/Input Text"
      accessibility={<InputTextAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputTextAnatomyExample />}>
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
                description: "Texto antes do valor, como R$ ou https://.",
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
                term: "Action Inset (opcional)",
                description:
                  "Permite realizar uma ação referente ao texto inserido no campo.",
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
        <DocRow example={<InputTextStatesExample />}>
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
            items={[
              "Padrão/Máxima: 100% do contêiner pai.",
              "Mínima: 1,5x a altura do campo (60px).",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não ultrapasse 100% do contêiner pai.",
              "Não defina larguras menores que as recomendadas.",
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
              "Permita truncamento do placeholder ou Value, caso o espaço seja insuficiente.",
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
              "Não permita que o Text Help exceda a largura do input.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["No Input Text, o uso de label é obrigatório por padrão."]}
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

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ícones podem ser usados para facilitar o reconhecimento do propósito do input em formulários longos, mas seu uso é opcional.",
              "Quando aplicar ícone em inputs num formulário, garanta que todos os inputs recebam ícone.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture inputs com e sem ícone dentro de um mesmo formulário.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ação interna">
        <DocRow example={<ActionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use ações internas para acelerar tarefas frequentes (ex.: copiar).",
              "Garanta feedback imediato após a ação (ex.: Toast “Copiado”).",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não adicione ações que não estejam diretamente relacionadas ao valor do campo.",
              "Evite múltiplas ações que compitam entre si ou prejudiquem a legibilidade.",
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
