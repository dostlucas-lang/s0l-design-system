import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  RowLabel,
  TermList,
} from "../layout/doc"
import { InputFileAnatomyExample } from "../examples/input-file-anatomy"
import {
  AreaDoExample,
  AreaDontExample,
  ListDoExample,
  ListDontExample,
  ValidationDoExample,
  ValidationDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/input-file-guidelines"
import {
  FileItemStatesExample,
  InputFileStatesExample,
} from "../examples/input-file-variants"
import { InputFileAccessibility } from "./input-file-accessibility"

// Textos do board "Documentações DS IB (Rascunho)", seção Input file (node
// 74:20682). Diferenças da fonte:
// - Anatomia: "Icon Info" virou Icon Help, como no Input Area; o "ou Alert"
//   do item 8 saiu (o componente não tem Alert). Aprovado.
// - Estados: a numeração do board pulava o 4. O Focus, que o componente tem,
//   entrou com texto proposto e aprovado, e o Drag diz que tem o visual do
//   Hover, como no componente (no board, uma borda mais grossa).
// - Validação e erros: "File Input" virou Input File; "description" e "text
//   error" viraram Description e Text Error.
// - Largura e transbordo: o mínimo de 280px (era 320px; decisão da
//   pessoa, para caber em telas de 320px), o Tooltip do nome truncado e a
//   quebra de linha do Text Error do File Item foram levados ao componente.
// - Em todo o texto: maiúscula depois dos dois-pontos e ponto final.

export function InputFilePage() {
  return (
    <DocPage
      title="Input File"
      description="Serve para importar um ou mais arquivos por seleção manual ou arrastar e soltar, exibindo o status ao longo do carregamento."
      storyTitle="Components/Input File"
      accessibility={<InputFileAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<InputFileAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label (opcional)",
                description: "Indica a finalidade do campo.",
              },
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
                term: "Upload Area",
                description:
                  "Região clicável e/ou arrastável para seleção de arquivos.",
              },
              {
                term: "Icon",
                description: "Reforça semanticamente o propósito do campo.",
              },
              {
                term: "Title",
                description: "Descreve como interagir com o campo.",
              },
              {
                term: "Description",
                description:
                  "Descreve as regras de importação (formato, tamanho, quantidade etc.).",
              },
              {
                term: "Text Help/Error",
                description:
                  "Feedback quando algo falha (ex.: limite excedido, tipo inválido).",
              },
              {
                term: "File List",
                description: "Exibe os arquivos enviados ou em envio.",
              },
              {
                term: "File Item",
                description:
                  "Representa o arquivo individual enviado ou em envio.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<InputFileStatesExample />}>
          <RowLabel>Input File</RowLabel>
          <TermList
            items={[
              { term: "Default", description: "Pronto para receber arquivos." },
              { term: "Hover", description: "Indica interatividade da área." },
              {
                term: "Drag",
                description:
                  "Destaca a área ao arrastar arquivos, com o mesmo visual do Hover.",
              },
              {
                term: "Focus",
                description: "Quando a área é selecionada via Tab no teclado.",
              },
              { term: "Error", description: "Erro no campo." },
              {
                term: "Disabled",
                description: "Indisponível para interação.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<FileItemStatesExample />}>
          <RowLabel>File Item</RowLabel>
          <TermList
            items={[
              {
                term: "Loading",
                description:
                  "Upload em andamento (com progresso ou indicador).",
              },
              {
                term: "Uploaded",
                description: "Upload concluído com sucesso.",
              },
              { term: "Error", description: "Falha no upload." },
              {
                term: "Disabled",
                description: "Arquivo indisponível para interação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Área de upload">
        <DocRow example={<AreaDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Os arquivos podem ser selecionados clicando na área de upload ou arrastando e soltando os arquivos desejados nela.",
            ]}
          />
        </DocRow>
        <DocRow example={<AreaDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não limite o clique a elementos internos da área de upload.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Validação e erros">
        <DocRow example={<ValidationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O sistema deve validar tipo, tamanho e quantidade antes do upload sempre que possível.",
              "Use a Description para exibir previamente as regras de importação.",
              "Em caso de erro, explique o motivo do erro e sugira uma solução.",
              "Se o erro estiver relacionado ao Input File como um todo, em vez de arquivos individuais, exiba um Text Error explicando o erro.",
            ]}
          />
        </DocRow>
        <DocRow example={<ValidationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não valide arquivos apenas após submissão, quando possível validar antes.",
              "Não exiba as regras de importação somente após o erro.",
              "Não permita arquivos inválidos sem feedback.",
              "Não use mensagens de erro genéricas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Lista de arquivos">
        <DocRow example={<ListDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Exiba sempre o nome, extensão e tamanho de cada arquivo.",
              "Mostre sempre o status de importação de cada arquivo.",
              "Permita remover arquivos individualmente.",
            ]}
          />
        </DocRow>
        <DocRow example={<ListDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não omita os dados padrão dos arquivos.",
              "Não oculte arquivos já enviados.",
              "Não remova arquivos automaticamente sem ação do usuário.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Largura e transbordo">
        <DocRow example={<WidthDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Largura mínima: 280px.",
              "Use quebra de linha para Text Help, Text Error, Title e Description da Upload Area, quando necessário.",
              "Use quebra de linha para o Text Error do File Item, quando necessário.",
              "Use truncagem com Tooltip para o nome do arquivo, quando necessário.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use largura inferior ao valor recomendado.",
              "Não use quebra de linha para o nome do arquivo.",
              "Não oculte o nome do arquivo sem oferecer uma alternativa.",
              "Não use truncagem para elementos cujo comportamento padrão é quebra de linha.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
