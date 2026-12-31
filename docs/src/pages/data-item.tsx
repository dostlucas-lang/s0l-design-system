import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { DataItemAnatomyExample } from "../examples/data-item-anatomy"
import {
  ActionsDoExample,
  ActionsDontExample,
  HelpDoExample,
  HelpDontExample,
  InputDoExample,
  InputDontExample,
  LabelDoExample,
  LabelDontExample,
  StatsDoExample,
  StatsDontExample,
} from "../examples/data-item-guidelines"
import { DataItemAccessibility } from "./data-item-accessibility"

// Textos do board do Data Block no Figma (Documentações DS IB (Rascunho),
// section 493:353), na ordem do board, conferidos com o componente.
// Diferenças:
// - "Data Block" virou Data Item, o nome do componente do DS, em todos os
//   textos.
// - "Description" virou Text Help, o nome da parte no componente
//   (`helpText`), na Anatomia e no título e nos textos do tópico.
// - "Read-Only Input" virou Input Read Only: os Inputs do DS no estado Read
//   Only.
// - O tópico Alinhamento (Left, Center e Right) saiu: o componente não tem
//   alinhamento (a revisar no componente).
// - A Intro do board virou a descrição da página; "Serve para para" perdeu
//   o "para" repetido e a vírgula final virou ponto.
// - O texto depois dos dois-pontos da Anatomia começa com maiúscula e
//   ganhou ponto final; "…a depender da situação" ganhou ponto final.
// - Sem documento de acessibilidade: a aba fica em construção.

export function DataItemPage() {
  return (
    <DocPage
      title="Data Item"
      description="Serve para exibir informações importantes de forma estruturada, legível e não editável."
      storyTitle="Components/Data Item"
      accessibility={<DataItemAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DataItemAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label",
                description: "Identifica o significado da informação exibida.",
              },
              {
                term: "Value",
                description: "Representa o dado principal apresentado.",
              },
              {
                term: "Text Help (opcional)",
                description:
                  "Adiciona contexto complementar, observações ou detalhes secundários.",
              },
              {
                term: "Ícone de ajuda (opcional)",
                description:
                  "Fornece explicações adicionais sobre o conteúdo exibido.",
              },
              {
                term: "Ações (opcional)",
                description:
                  "Permitem executar interações relacionadas ao dado, como copiar, compartilhar ou visualizar detalhes.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Label e Value">
        <DocRow example={<LabelDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize labels curtas, objetivas e consistentes, com nomenclaturas familiares.",
              "Destaque o Value como informação principal do bloco.",
              "Se necessário, use quebra de linha ou truncagem com Tooltip, a depender da situação.",
            ]}
          />
        </DocRow>
        <DocRow example={<LabelDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize labels genéricas como “Info” ou “Dados”.",
              "Não torne a label visualmente mais importante que o Value.",
              "Não utilize textos excessivamente longos no Value sem estratégia de transbordo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Text Help">
        <DocRow example={<HelpDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize Text Help para complementar ou contextualizar o dado principal.",
              "Prefira descrições curtas e objetivas.",
              "Use Text Help para regras, observações ou informações secundárias.",
            ]}
          />
        </DocRow>
        <DocRow example={<HelpDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Text Help para repetir informações do Value.",
              "Não utilize textos extensos que dificultem leitura rápida.",
              "Não mova informações críticas para o Text Help.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ações">
        <DocRow example={<ActionsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize ações apenas quando relacionadas diretamente ao dado exibido.",
              "Priorize ações utilitárias como copiar, compartilhar ou visualizar.",
              "Utilize ícones familiares e consistentes.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobrecarregue o componente com múltiplas ações simultâneas.",
              "Não utilize ações destrutivas diretamente no Data Item.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Data Item ou Input Read Only?">
        <DocRow example={<InputDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Data Item</strong> quando:
          </p>
          <BulletList
            items={[
              "A informação for predominantemente informativa.",
              "O dado fizer parte de um resumo operacional ou financeiro.",
              "Não existir expectativa de edição imediata.",
              "O objetivo principal for leitura e consulta.",
              "O layout precisar parecer leve e integrado à página.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Input Read Only</strong>{" "}
            quando:
          </p>
          <BulletList
            items={[
              "O campo mantiver aparência de formulário.",
              "A interface alternar entre estados editáveis e não editáveis.",
              "Houver expectativa futura de edição.",
              "O dado precisar preservar estrutura típica de input.",
            ]}
          />
        </DocRow>
        <DocRow example={<InputDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Input Read Only apenas para exibição visual simples.",
              "Não utilize Input Read Only em grandes volumes de informação estática.",
              "Não utilize Data Item quando houver possibilidade de edição na mesma tela.",
              "Não misture ambos os componentes para representar o mesmo tipo de dado no mesmo contexto.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Data Item ou Stats?">
        <DocRow example={<StatsDoExample />}>
          <GuidanceLabel kind="do" />
          <p>
            Use <strong className="font-semibold">Data Item</strong> quando:
          </p>
          <BulletList
            items={[
              "O foco principal for leitura detalhada de informações.",
              "O layout exigir estrutura mais descritiva e informativa.",
              "Existirem múltiplos tipos de dado no mesmo grupo.",
            ]}
          />
          <p>
            Use <strong className="font-semibold">Stats</strong> quando:
          </p>
          <BulletList
            items={[
              "O objetivo for destacar métricas importantes rapidamente.",
              "O dado representar resumo quantitativo ou indicador de performance.",
              "A informação servir como visão geral antes do conteúdo detalhado.",
            ]}
          />
        </DocRow>
        <DocRow example={<StatsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não utilize Stats para conteúdos descritivos ou operacionais extensos.",
              "Não utilize Data Item para métricas que precisam de alto destaque visual.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
