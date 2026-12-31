import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import {
  AlertOrToastDoExample,
  AlertOrToastDontExample,
} from "../examples/alert-guidelines"
import {
  ModalOrToastDoExample,
  ModalOrToastDontExample,
} from "../examples/modal-guidelines"
import { ToastAnatomyExample } from "../examples/toast-anatomy"
import {
  ActionDoExample,
  ActionDontExample,
  CloseDoExample,
  CloseDontExample,
  ConciseDoExample,
  ConciseDontExample,
  IconsDoExample,
  IconsDontExample,
  OverflowDoExample,
  OverflowDontExample,
  PositionDoExample,
  PositionDontExample,
  StackDoExample,
  StackDontExample,
  TimeDoExample,
  TimeDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/toast-guidelines"
import {
  ToastColorExample,
  ToastDecorationExample,
} from "../examples/toast-variants"
import { ToastAccessibility } from "./toast-accessibility"

// Síntese de dois boards de outra marca: "Documentações DS IB (Rascunho)"
// (Figma: seção 62:45649), a fonte principal, na ordem dele, e "Documentações
// DS APP (Rascunho)" (seção 2163:42150). Diferenças dos boards:
// - Descrição: "Exibe…" → "Serve para exibir…".
// - Estilo: dividido em Cor e Decoração, os nomes do componente. Accent,
//   Loading e Icon não estão nos boards; textos escritos e aprovados.
// - Largura: 280px (IB) a 380px (componente), decisão da pessoa. O IB diz
//   480px, e o APP, mínima de 320px. A segunda regra do Não fazer começava
//   com "Ou largura muito estreita".
// - Posicionamento: a regra de telas grandes é do IB, e a de telas pequenas,
//   do APP, com as margens do componente.
// - Danger: só para falhas que dá para repetir, e o Toast acima da Bottom Bar
//   em telas pequenas (decisões da pessoa).
// - Tempo de exibição: os 10 segundos com ação são do componente; o cursor é
//   do IB, e o toque, do APP. Texto aprovado.
// - Uso de ação → Ação, como no Alert. "ex:" → "ex.:".
// - Botão "Fechar": no APP, a Anatomia o chama de opcional; fica o IB.
// - Toast ou Alert? e Toast ou Modal?: os exemplos das páginas irmãs.

export function ToastPage() {
  return (
    <DocPage
      title="Toast"
      description="Serve para exibir mensagens rápidas e flutuantes em resposta a ações do usuário, com mínima interrupção da interface."
      storyTitle="Components/Toast"
      accessibility={<ToastAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<ToastAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Icon",
                description:
                  "Representa visualmente o tipo de mensagem (ex.: erro, sucesso, informação).",
              },
              {
                term: "Title (opcional)",
                description:
                  "Contextualiza ou destaca a mensagem com uma ênfase breve.",
              },
              {
                term: "Description",
                description:
                  "Texto principal; comunica a informação ao usuário.",
              },
              {
                term: "Button Close",
                description:
                  "Permite fechar manualmente. Obrigatório para Toasts.",
              },
              {
                term: "Action (opcional)",
                description: "Botão com ação relacionada à mensagem exibida.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Estilo" nos boards, com a Decoração. */}
      <DocTopic title="Cor">
        <DocRow example={<ToastColorExample />}>
          <TermList
            items={[
              {
                term: "Neutral",
                description:
                  "Mensagem genérica sem urgência ou criticidade específica. Única variação em que o ícone pode ser trocado livremente.",
              },
              {
                // Não está nos boards: escrito e aprovado.
                term: "Accent",
                description:
                  "Destaca uma novidade ou mensagem da marca, sem indicar sucesso, alerta ou erro.",
              },
              {
                term: "Info",
                description:
                  "Informa sobre algo relevante ou complementar à ação realizada, sem exigir resposta imediata.",
              },
              {
                term: "Success",
                description:
                  "Confirma que a ação realizada foi concluída com êxito, reforçando o resultado positivo.",
              },
              {
                term: "Warning",
                description:
                  "Alerta sobre uma consequência inesperada ou uma possível limitação, sem caracterizar erro.",
              },
              {
                term: "Danger",
                description:
                  "Indica a falha de uma ação que a pessoa usuária pode tentar de novo. Para situações críticas, use Modal ou Alert.",
              },
              {
                // Não está nos boards: escrito e aprovado.
                term: "Loading",
                description:
                  "Indica que uma ação está em andamento. O ícone é um Spinner, e o Toast muda de cor quando a ação termina.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Decoração">
        <DocRow example={<ToastDecorationExample />}>
          <TermList
            items={[
              {
                // Não está nos boards: escrito e aprovado.
                term: "Icon",
                description: "Reforça o tipo da mensagem. É o padrão.",
              },
              {
                term: "Avatar",
                description:
                  "Exibe uma mensagem associada a uma pessoa ou entidade, utilizando Avatar para reforçar identidade e contexto da ação.",
              },
              {
                term: "Image",
                description:
                  "Exibe uma mensagem com apoio visual por meio de imagem, utilizada para enriquecer o contexto ou ilustrar a ação realizada.",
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
              "Largura máxima: 380px.",
              "Largura mínima: 280px.",
              "Altura: deve se adaptar ao conteúdo, respeitando espaçamento e legibilidade.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use largura excessiva que torne o texto difícil de ler (linhas muito longas, com muito mais que 50 caracteres).",
              "Não use largura muito estreita, que gere quebras de linha artificiais ou truncagem vertical.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo de texto">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Título e descrição sempre devem quebrar linha automaticamente, adaptando-se ao tamanho do contêiner.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Nunca use truncagem com reticências — isso pode ocultar informações críticas ou gerar ambiguidade.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Mensagem concisa">
        <DocRow example={<ConciseDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Escreva mensagens claras, diretas e objetivas, preferencialmente com no máximo duas linhas.",
            ]}
          />
        </DocRow>
        <DocRow example={<ConciseDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Evite textos longos, vagos ou prolixos, que dificultam o entendimento rápido da informação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícones">
        <DocRow example={<IconsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Com exceção da variação Neutral, os ícones das demais variações são fixos em relação à sua semântica.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use ícones que entrem em conflito com a semântica da mensagem.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "No caso de telas grandes, posicione o Toast sempre na parte inferior da página a 32px do fundo e alinhado à direita, a 24px da lateral.",
              // Do APP, com as margens do componente.
              "Em telas pequenas, posicione o Toast sempre na parte inferior central da tela, com 16px de margem. Se houver uma Bottom Bar, posicione o Toast 16px acima dela.",
              "O Toast deve ser sempre flutuante e não ocupar espaço no layout principal.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não insira o Toast em meio ao conteúdo da página.",
              "Não o posicione em locais inconsistentes ou de difícil percepção visual.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tempo de exibição">
        <DocRow example={<TimeDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O tempo de exibição padrão do Toast é de 5 segundos, ou de 10 segundos quando ele tem uma ação.",
              "O Toast continua visível enquanto o cursor estiver em cima dele ou enquanto a pessoa usuária tocar e segurar, mesmo após esse tempo.",
            ]}
          />
        </DocRow>
        <DocRow example={<TimeDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita que o Toast desapareça enquanto o cursor estiver em cima ou enquanto a pessoa usuária estiver segurando.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Empilhamento">
        <DocRow example={<StackDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita o empilhamento vertical com no máximo 3 Toasts visíveis simultaneamente.",
              "Os Toasts mais novos são posicionados abaixo.",
            ]}
          />
        </DocRow>
        <DocRow example={<StackDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita o empilhamento excessivo que cause sobreposição de mensagens ou distração visual.",
              "Não exiba múltiplos Toasts com mensagens redundantes ou muito similares.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Uso de ação" nos boards. */}
      <DocTopic title="Ação">
        <DocRow example={<ActionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Você pode incluir ações imediatas e de baixa complexidade no Toast (ex.: desfazer, abrir link, repetir tentativa).",
              "A ação deve ser clara, curta e complementar à mensagem.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não informe uma falha sem oferecer uma ação para tentar de novo.",
              "Não use Toast para situações críticas: ele some sozinho. Use Modal ou Alert.",
              "Não inclua ações que exigem múltiplos passos ou raciocínio complexo.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Botão “Fechar”">
        <DocRow example={<CloseDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Sempre inclua o botão de fechar para que a pessoa usuária tenha controle imediato sobre a visibilidade do Toast.",
            ]}
          />
        </DocRow>
        <DocRow example={<CloseDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não omita o botão de fechar em Toasts."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Toast ou Alert?">
        <DocRow example={<AlertOrToastDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Alert é exibido em meio ao conteúdo, integrado ao fluxo da interface. Use quando a mensagem for iniciada pelo sistema e precisar permanecer visível até que o usuário interaja ou o contexto mude.",
              "O Toast é uma mensagem flutuante, sobreposta ao conteúdo, sem ocupar espaço fixo no layout. Use quando a notificação for iniciada pelo usuário e for informativa e temporária, sem relação direta com um bloco específico da interface.",
            ]}
          />
        </DocRow>
        <DocRow example={<AlertOrToastDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Toast ou Modal?">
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
