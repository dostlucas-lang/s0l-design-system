import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { InputSearchAnatomyExample } from "../examples/input-search-anatomy"
import {
  LabelCautionExample,
  LabelDoExample,
  LabelDontExample,
  NoResultsDoExample,
  NoResultsDontExample,
  OverflowDoExample,
  OverflowDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-search-guidelines"
import { InputSearchStatesExample } from "../examples/input-search-variants"
import { InputSearchAccessibility } from "./input-search-accessibility"

// Página separada da do Input Text, que juntava os dois (o Input Search é
// feito sobre ele). De onde vêm os textos, todos aprovados:
// - Do Input Text (board da BMP, node 354:24961), iguais: Estados (sem o
//   Error, que o componente não tem), Largura (menos o mínimo),
//   "Label e placeholder" (era "Label em buscas") e "Busca sem resultado"
//   (era "Erro em buscas").
// - Diferenças do board: o placeholder genérico passou de Não fazer a
//   Cuidado (decisão da pessoa), e "estado vazio (Empty State)" virou Empty
//   State.
// - Kbd, na Anatomia: entrou com a prop `kbd` do componente (Show Kbd no
//   Figma do DS). Texto aprovado.
// - Action Inset, na Anatomia: difere do texto do Input Text ("ação referente
//   ao texto inserido no campo"), para combinar com o microfone do exemplo;
//   texto aprovado.
// - Novos: na Anatomia, Icon, Placeholder/Value e Text Help; no Transbordo,
//   as duas regras do placeholder. A descrição é a da story.
// - Mínimo de 140px, e não os 60px do Input Text: levado ao componente
//   (decisão da pessoa), para sobrar espaço para o texto entre os ícones.
//   Com o Kbd, o mínimo do componente é 212px; texto aprovado.

export function InputSearchPage() {
  return (
    <DocPage
      title="Input Search"
      description="Serve para encontrar conteúdo relevante ao inserir palavras-chave."
      storyTitle="Components/Input Search"
      accessibility={<InputSearchAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputSearchAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Icon",
                description: "Lupa que identifica o campo como busca.",
              },
              {
                term: "Placeholder/Value",
                description:
                  "O placeholder indica o tipo de informação que pode ser buscada. Já o value é o termo inserido.",
              },
              {
                term: "Kbd (opcional)",
                description: "Mostra o atalho de teclado que leva à busca.",
              },
              {
                term: "Button Clear (opcional)",
                description:
                  "Permite limpar o campo rapidamente, removendo o texto inserido.",
              },
              {
                term: "Action Inset (opcional)",
                description:
                  "Permite realizar uma ação complementar à busca, como buscar por voz.",
              },
              {
                term: "Text Help (opcional)",
                description:
                  "Fornece contexto ou explicações complementares sobre a busca.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<InputSearchStatesExample />}>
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
              "Mínima: 140px, ou 212px com o Kbd.",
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
              "Escreva placeholders curtos, que caibam no campo.",
              "Permita truncamento do placeholder ou Value, caso o espaço seja insuficiente.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use o placeholder para instruções longas."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label e placeholder">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Ao contrário de outros tipos de Input, o Input Search não usa label externa, pois o contexto da busca geralmente está claro.",
              "No entanto, o uso de placeholder é obrigatório, e deve indicar o tipo de informação que pode ser buscada.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={['Evite placeholders genéricos ou vagos, como "Buscar".']}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não omita o placeholder.", "Não utilize labels externas."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Busca sem resultado">
        <DocRow example={<NoResultsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Em caso de Input Search, exiba um Empty State quando nenhum resultado for encontrado.",
              "Oriente o usuário a revisar os termos da busca.",
              "Acomode variações ortográficas e erros de digitação nos resultados, sem aplicar marcação de erro visual.",
            ]}
          />
        </DocRow>
        <DocRow example={<NoResultsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não aplique estado de erro visual ao Input Search.",
              "Não mostre mensagens de erro como se o input estivesse incorreto.",
              "Não bloqueie o usuário por erros leves de digitação ou uso de sinônimos.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
