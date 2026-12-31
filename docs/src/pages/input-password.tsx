import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputPasswordAnatomyExample } from "../examples/input-password-anatomy"
import {
  ErrorCautionExample,
  ErrorDoExample,
  ErrorDontExample,
  LabelDoExample,
  LabelDontExample,
  RequirementsDoExample,
  RequirementsDontExample,
  ViewDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-password-guidelines"
import {
  InputPasswordStatesExample,
  InputPasswordVisibilityExample,
} from "../examples/input-password-variants"
import { ViewDoExample } from "../examples/input-password-view-demo"
import { InputPasswordAccessibility } from "./input-password-accessibility"

// Página separada da do Input Text (o Input Password é feito sobre ele). De
// onde vêm os textos, todos aprovados:
// - Do Input Text (board da BMP, node 354:24961): a Anatomia (menos o Button
//   View), os Estados, a Largura (menos o mínimo), a label obrigatória, o feedback da ação e
//   o Fazer e o Não fazer da Mensagem de erro.
// - Novos, por boas práticas de mercado: Button View, Visibilidade, o Não
//   fazer da Label, "Mostrar e ocultar senha", "Requisitos da senha" e o
//   Cuidado da Mensagem de erro. A descrição é a da story.
// - Mínimo de 140px, e não os 60px do Input Text: levado ao componente
//   (decisão da pessoa), para sobrar espaço para o texto entre os ícones.
// - Read Only: o texto aprovado dizia "Todas as funções interativas são
//   removidas", mas o Button View continua funcionando no componente; a
//   frase foi corrigida por ele.

export function InputPasswordPage() {
  return (
    <DocPage
      title="Input Password"
      description="Serve para inserir senhas de forma segura, permitindo exibir ou ocultar os caracteres digitados."
      storyTitle="Components/Input Password"
      accessibility={<InputPasswordAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputPasswordAnatomyExample />}>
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
                term: "Button View",
                description: "Alterna entre mostrar e ocultar a senha.",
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
        <DocRow example={<InputPasswordStatesExample />}>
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
                  "Quando o input precisa ser legível, mas não modificável. As funções de edição são removidas, mas o Button View continua disponível, e o campo é focalizável, acessível por leitores de tela e possui contraste para legibilidade.",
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

      <DocTopic title="Visibilidade">
        <DocRow example={<InputPasswordVisibilityExample />}>
          <TermList
            items={[
              {
                term: "Oculta",
                description: "Os caracteres aparecem como pontos. Padrão.",
              },
              {
                term: "Visível",
                description: "Os caracteres aparecem como texto.",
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
              "Não ultrapasse 100% do contêiner pai.",
              "Não defina larguras menores que as recomendadas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={["No Input Password, o uso de label é obrigatório."]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use o placeholder no lugar da label."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Mostrar e ocultar senha">
        <DocRow example={<ViewDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Mantenha a senha oculta por padrão e permita mostrá-la pelo Button View.",
              "Garanta feedback imediato após a ação (ex.: mudança de ícone).",
            ]}
          />
        </DocRow>
        <DocRow example={<ViewDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não remova o Button View."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Requisitos da senha">
        <DocRow example={<RequirementsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ao criar uma senha, mostre os requisitos no Text Help, sempre visíveis.",
            ]}
          />
        </DocRow>
        <DocRow example={<RequirementsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não oculte os requisitos dentro de um Icon Help.",
              "Não espere o erro para informar os requisitos.",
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
        <DocRow example={<ErrorCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              'No login, evite indicar qual campo está errado, para proteger a conta (ex.: "E-mail ou senha incorretos.").',
            ]}
          />
        </DocRow>
        <DocRow example={<ErrorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use mensagens genéricas sem contexto."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
