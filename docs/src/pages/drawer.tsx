import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { DrawerAnatomyExample } from "../examples/drawer-anatomy"
import {
  HeightDoExample,
  HeightDontExample,
  ModalOrDrawerDoExample,
  ModalOrDrawerDontExample,
  MotionDoExample,
  MotionDontExample,
  PageDoExample,
  PageDontExample,
  OverlapDoExample,
  OverlapDontExample,
} from "../examples/drawer-guidelines"
import { DrawerAccessibility } from "./drawer-accessibility"

// Textos do board "Documentações DS IB (Rascunho)" (Figma: seção 1398:4788),
// na ordem dele. O board é de outra marca: os exemplos usam os textos e os
// cenários dele, com o componente e as medidas do DS.
// Diferenças do board:
// - Anatomia: "é responsável por envolve o conteúdo" virou "por envolver"
//   (gramática).
// - Exemplos: o Drawer tem 460px e 24px de padding, os do DS (no board, o
//   Drawer da outra marca tem 40px de padding, reduzido a 360px); o Modal da
//   comparação tem 496px, o do DS, na mesma escala do Drawer (no board, os
//   dois com 360px).
// - Movimento: o Drawer do DS entra 2.5rem (40px) pela direita, aparecendo,
//   em 200ms; não desliza desde fora da tela. A animação mostra o movimento
//   do componente; o texto do board ficou como está.
// - Empilhamento virou Sobreposição, o título do Bottom Sheet (pedido da
//   pessoa).
// - Altura e rolagem: no lugar das marcações "Fixo", uma animação da
//   rolagem do Body com o Header e o Footer parados; no Não fazer, a mesma
//   rolagem com o Header e o Footer rolando junto; os tópicos do Não fazer
//   no imperativo (pedidos da pessoa).
// - Movimento: sem as setas Move-In / Move-Out e o "Instant" do board, e
//   Drawer ou nova página?: a página sem a barra lateral (pedidos da pessoa).
// - Conteúdo: "Pagadores Cadastrados" e o histórico com CPF viraram o
//   histórico de um documento; o cadastro de pagador virou "Novo contato".

export function DrawerPage() {
  return (
    <DocPage
      title="Drawer"
      description="Serve para exibir conteúdos complementares ou permitir a execução de tarefas sem abandonar o contexto da página."
      storyTitle="Components/Drawer"
      accessibility={<DrawerAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DrawerAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                // "por envolve" no board.
                description:
                  "Estrutura que desliza a partir da lateral da tela e é responsável por envolver o conteúdo.",
              },
              {
                term: "Header",
                description: "Identifica o assunto apresentado no Drawer.",
              },
              {
                term: "Title",
                description:
                  "Indica o assunto principal do Drawer em formato textual.",
              },
              {
                term: "Button Close",
                description: "Permite fechar o Drawer rapidamente.",
              },
              {
                term: "Body",
                description: "Contém o conteúdo principal do Drawer.",
              },
              {
                term: "Scroll Bar",
                description:
                  "Permite visualizar o conteúdo quando a altura disponível não é suficiente para exibi-lo por completo.",
              },
              {
                term: "Footer (opcional)",
                description:
                  "Contém ações referentes ao Drawer e é opcional para Drawers estritamente informativos.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Altura e rolagem">
        <DocRow example={<HeightDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita rolagem interna no conteúdo.",
              "Mantenha cabeçalho e ações visíveis quando necessário.",
              "Priorize informações importantes no topo.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeightDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita rolagem da página ao invés do Drawer.",
              "Não esconda ações fora da área visível.",
              "Não deixe o conteúdo ultrapassar a viewport.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Empilhamento" no board; renomeado a pedido da pessoa, como no
          Bottom Sheet. */}
      <DocTopic title="Sobreposição">
        <DocRow example={<OverlapDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize apenas um Drawer por vez.",
              "Feche o Drawer atual antes de abrir outro.",
              "Caso necessário, um Modal pode sobrepor um Drawer.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverlapDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não sobreponha um Drawer sobre outro.",
              "Não sobreponha um Drawer sobre um Modal.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Movimento">
        <DocRow example={<MotionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Por regra, o Drawer realiza um movimento de fora para dentro da tela quando acionado e de dentro para fora quando dispensado.",
            ]}
          />
        </DocRow>
        <DocRow example={<MotionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não mude o padrão de movimento do Drawer."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Drawer ou Modal?">
        <DocRow example={<ModalOrDrawerDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Modal</strong> para conteúdos curtos, que caibam sem
                rolagem: mensagens pontuais, confirmações ou tarefas simples.
              </>,
              <>
                Use <strong>Drawer</strong> para conteúdos médios, em uma única
                etapa, que exijam rolagem vertical.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ModalOrDrawerDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Modal</strong> para conteúdos longos ou tarefas
                com várias etapas.
              </>,
              <>
                Não use <strong>Drawer</strong> para confirmações ou para exibir
                informações que caberiam num Modal.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Drawer ou nova página?">
        <DocRow example={<PageDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Drawer</strong> para tarefas de uma única etapa ou
                para exibir detalhes, preservando o contexto da página original.
              </>,
              <>
                Crie uma <strong>nova página</strong> quando o fluxo tiver
                várias etapas ou quando o conteúdo tiver várias seções.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<PageDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              <>
                Não use <strong>Drawer</strong> para conteúdos com várias seções
                ou tarefas com várias etapas.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
