import { Code } from "../layout/accessibility"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  ModalOrDrawerDoExample,
  ModalOrDrawerDontExample,
} from "../examples/drawer-guidelines"
import { ModalAnatomyExample } from "../examples/modal-anatomy"
import {
  ConfirmationDoExample,
  ConfirmationDontExample,
  DestructiveDoExample,
  DestructiveDontExample,
  HeightCautionExample,
  HeightDoExample,
  HeightDontExample,
  ModalOrToastDoExample,
  ModalOrToastDontExample,
  OverlapDoExample,
  OverlapDontExample,
  PassiveDoExample,
  PassiveDontExample,
  PositionDoExample,
  PositionDontExample,
  TaskDoExample,
  TaskDontExample,
} from "../examples/modal-guidelines"
import { ModalContentExample } from "../examples/modal-variants"
import { ModalAccessibility } from "./modal-accessibility"

// Síntese de dois boards de outra marca: "Documentações DS IB (Rascunho)"
// (Figma: seção 1382:5196), a fonte principal, na ordem dele, e
// "Documentações DS APP (Rascunho)" (seção 2305:29751). Os exemplos usam os
// cenários deles, com o componente e as medidas do DS.
// Diferenças dos boards:
// - Altura e rolagem: o IB permite a rolagem interna (Cuidado), e o APP a
//   proíbe; fica o IB, como o componente (decisão da pessoa). O Cuidado e o
//   Não fazer são animados, como no Drawer.
// - Posicionamento: só o APP tem ("Altura e posicionamento"); aqui, num
//   tópico próprio, sem as regras de altura. A margem é a do componente,
//   16px, e não os 20px do board (decisão da pessoa). Os exemplos são
//   esquemas de tela web e mobile (pedido da pessoa).
// - Conteúdo e a regra da propriedade alert: não estão nos boards; escritos
//   a partir do componente e aprovados.
// - Empilhamento virou Sobreposição, o título do Drawer e do Bottom Sheet;
//   o texto das regras ficou como nos boards.
// - Anatomia: "ao usuário" virou "à pessoa usuária", do APP; o Footer é
//   opcional, como no componente; "modal" com maiúscula; ponto final.
// - Conteúdo dos exemplos: pagadores, pagamentos, Pix e o Internet Banking
//   viraram contatos, relatórios, projetos e um sistema qualquer.

export function ModalPage() {
  return (
    <DocPage
      title="Modal"
      description="Serve para interromper momentaneamente a interação com o restante da tela, voltando a atenção da pessoa usuária para uma informação importante."
      storyTitle="Components/Modal"
      accessibility={<ModalAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ModalAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Estrutura principal que agrupa todo o conteúdo do Modal.",
              },
              {
                term: "Header",
                description: "Identifica o assunto apresentado no Modal.",
              },
              {
                term: "Title",
                description:
                  "Indica o propósito do Modal de forma clara e objetiva.",
              },
              {
                term: "Button Close",
                description:
                  "Permite encerrar o Modal sem executar ações primárias.",
              },
              {
                term: "Body",
                description:
                  "Espaço para formulários, informações ou elementos interativos.",
              },
              {
                term: "Scroll Bar",
                description:
                  "Permite visualizar o conteúdo quando a altura disponível não é suficiente para exibi-lo por completo.",
              },
              {
                term: "Footer (opcional)",
                description:
                  "Contém botões que permitem à pessoa usuária confirmar, cancelar ou executar uma ação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Não está nos boards: escrito a partir do componente e aprovado. */}
      <DocTopic title="Conteúdo">
        <DocRow example={<ModalContentExample />}>
          <TermList
            items={[
              {
                term: "Text",
                description:
                  "Mensagem curta em texto, para avisos e confirmações.",
              },
              {
                term: "Custom",
                description:
                  "Área livre para outros componentes, como campos de formulário e opções de seleção.",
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
              "Priorize conteúdos breves e simples, evitando usar rolagem sempre que possível.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeightCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Permita rolagem interna em casos em que o conteúdo precise exceder a altura disponível.",
              "Quando usar rolagem, mantenha título e ações fixos.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeightDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita que o Modal ultrapasse a altura da viewport.",
              "Não esconda ações fora da área visível.",
              "Não force a pessoa usuária a rolar a página em vez do Modal.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Do APP. */}
      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Posicione o Modal sempre centralizado na tela.",
              // 20px no board; 16px no componente.
              "Use 16px de margem vertical e horizontal.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não alinhe o Modal em posições diferentes do recomendado.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Modal de confirmação">
        <DocRow example={<ConfirmationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para confirmar ações importantes ou irreversíveis.",
              "Utilize linguagem clara e direta.",
              "Destaque a ação principal.",
            ]}
          />
        </DocRow>
        <DocRow example={<ConfirmationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use para ações triviais.",
              "Não utilize textos vagos ou genéricos.",
              "Não omita a opção de cancelar.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Modal destrutivo">
        <DocRow example={<DestructiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para ações com impacto negativo ou irreversível.",
              "Use um botão primário para destacar visualmente a ação destrutiva.",
              "Explique claramente as consequências.",
              // Não está nos boards: escrito a partir do componente e aprovado.
              <>
                Use a propriedade <Code>alert</Code>, para que um clique fora do
                Modal não o feche.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<DestructiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use linguagem ambígua.",
              "Não altere a hierarquia da ação destrutiva.",
              "Não omita a opção de cancelar.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Modal passivo">
        <DocRow example={<PassiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para apresentar informações relevantes sem exigir decisão imediata.",
              "Permita fechamento simples.",
            ]}
          />
        </DocRow>
        <DocRow example={<PassiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não bloqueie a pessoa usuária sem necessidade."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Modal de tarefa">
        <DocRow example={<TaskDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use para tarefas ou configurações rápidas e específicas.",
              "Use um botão primário para confirmar a alteração.",
            ]}
          />
        </DocRow>
        <DocRow example={<TaskDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não concentre tarefas complexas demais.",
              "Não substitua páginas completas por Modais.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Empilhamento" nos boards. */}
      <DocTopic title="Sobreposição">
        <DocRow example={<OverlapDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Utilize apenas um Modal por vez.",
              "Caso necessário, feche o Modal atual antes de abrir outro.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverlapDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não empilhe Modais (Modal sobre Modal)."]} />
        </DocRow>
      </DocTopic>

      {/* Os exemplos são os da página do Drawer. */}
      <DocTopic title="Modal ou Drawer?">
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

      <DocTopic title="Modal ou Toast?">
        <DocRow example={<ModalOrToastDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Toast</strong> quando a informação for transitória,
                leve ou complementar, e não exigir foco exclusivo do usuário.
              </>,
              <>
                Use <strong>Modal</strong> quando a informação ou decisão for
                crítica, exigindo atenção total ou interação do usuário antes de
                continuar.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<ModalOrToastDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
