import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { AlertAnatomyExample } from "../examples/alert-anatomy"
import {
  ActionDoExample,
  ActionDontExample,
  AlertOrToastDoExample,
  AlertOrToastDontExample,
  CloseDoExample,
  CloseDontExample,
  ConciseDoExample,
  ConciseDontExample,
  IconsDoExample,
  IconsDontExample,
  OverflowDoExample,
  OverflowDontExample,
  PerBlockDoExample,
  PerBlockCautionExample,
  PositionDoExample,
  PositionDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/alert-guidelines"
import {
  AlertDirectionExample,
  AlertStyleExample,
} from "../examples/alert-variants"
import { AlertAccessibility } from "./alert-accessibility"

// Textos sintetizados das duas páginas "Alert" do Notion (WEB e APP), que são
// quase iguais. Diferenças resolvidas na síntese:
// - Estilo: o Notion fala em Neutral, que o DS não tem. Ficam as cores do
//   componente (prop `color`): Brand herda o texto do Neutral; Info foi
//   escrito e aprovado.
// - Direção: não é tópico no Notion. Vem da frase do WEB "use empilhamento
//   vertical quando o espaço horizontal for limitado" e da prop `direction`;
//   textos escritos e aprovados.
// - "Empilhamento" virou "Quantidade por bloco" e "Uso de ação" virou "Ação"
//   (aprovado), para não confundir com a direção Stacked.
// - Botão "Fechar" e Alert ou Toast: o Não fazer das fontes repetia por
//   engano o de "Uso de ação". O do Botão "Fechar" foi escrito e aprovado; o
//   do Alert ou Toast vem do APP.

export function AlertPage() {
  return (
    <DocPage
      title="Alert"
      description="Serve para exibir mensagens iniciadas pelo sistema, persistentes e contextuais dentro do fluxo da interface."
      storyTitle="Components/Alert"
      accessibility={<AlertAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<AlertAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Icon",
                description:
                  "Representa visualmente o tipo de mensagem (ex: erro, sucesso, informação).",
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
                term: "Action (opcional)",
                description: "Botão com ação relacionada à mensagem exibida.",
              },
              {
                term: "Button Close (opcional)",
                description: "Permite fechar manualmente.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estilo">
        <DocRow example={<AlertStyleExample />}>
          <TermList
            items={[
              {
                // Texto do Neutral do Notion: o DS não tem Neutral.
                term: "Brand",
                description:
                  "Mensagem genérica sem urgência ou criticidade específica. Única variação em que o ícone pode ser trocado livremente.",
              },
              {
                // Não está no Notion: escrito e aprovado.
                term: "Info",
                description:
                  "Comunica uma informação útil ou uma orientação sobre o contexto, sem exigir ação imediata.",
              },
              {
                term: "Success",
                description:
                  "Indica que um evento ou ação foi concluído com êxito.",
              },
              {
                term: "Warning",
                description:
                  "Alerta sobre algo que pode precisar de atenção em breve.",
              },
              {
                term: "Danger",
                description:
                  "Comunica erro ou situação crítica que requer atenção imediata.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Não é tópico no Notion: escrito a partir da prop `direction` e
          aprovado. */}
      <DocTopic title="Direção">
        <DocRow example={<AlertDirectionExample />}>
          <TermList
            items={[
              {
                term: "Inline",
                description: "Ícone, texto e ações lado a lado. É o padrão.",
              },
              {
                term: "Stacked",
                description:
                  "Ações abaixo do texto. Use quando o espaço horizontal for limitado.",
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
              "Largura padrão/máxima: 100% do contêiner pai.",
              "Largura mínima: 280px.",
              "Altura: deve se adaptar ao conteúdo, respeitando espaçamento e legibilidade.",
              // WEB: "Use empilhamento vertical…"; trocado pelo nome da direção.
              "Use a direção Stacked quando o espaço horizontal for limitado.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use largura excessiva que torne o texto difícil de ler (linhas muito longas, com muito mais que 50 caracteres).",
              "Não use largura muito estreita, que gere quebras de linha artificiais ou truncagem.",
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
              "Nunca use truncagem com reticências: isso pode ocultar informações críticas ou gerar ambiguidade.",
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
              "Com exceção da cor Brand, os ícones das demais cores são fixos em relação à sua semântica.",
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
              "Posicione o Alert imediatamente acima ou abaixo do elemento relacionado (ex: formulário, seção).",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          {/* Revisado depois da síntese: difere do Notion ("…ou no topo da
              página sem relação"). */}
          <BulletList
            items={[
              "Nunca posicione o Alert longe do contexto da mensagem, ou no topo da página sem que seja relacionado a todo o conteúdo da página.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Empilhamento" no Notion. */}
      <DocTopic title="Quantidade por bloco">
        <DocRow example={<PerBlockDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Sempre que possível, exiba apenas um Alert por vez no mesmo bloco de conteúdo.",
            ]}
          />
        </DocRow>
        <DocRow example={<PerBlockCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Evite ao máximo empilhar vários Alerts: isso polui visualmente e dilui a atenção do usuário.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Uso de ação" no Notion. */}
      <DocTopic title="Ação">
        <DocRow example={<ActionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Sempre que a mensagem exigir uma resposta do usuário, adicione um botão claro e visível (ex: “Tentar novamente”).",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não solicite ações como “corrija isso” ou “revise os dados” sem fornecer um botão ou Link funcional para facilitar a ação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Botão “Fechar”">
        <DocRow example={<CloseDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Inclua o botão “Fechar” em mensagens informativas ou opcionais, que não precisam ser persistentes.",
            ]}
          />
        </DocRow>
        <DocRow example={<CloseDontExample />}>
          <GuidanceLabel kind="dont" />
          {/* No Notion, este texto repetia o de "Uso de ação": escrito e
              aprovado. */}
          <BulletList
            items={[
              "Não inclua o botão “Fechar” em mensagens que precisam continuar visíveis até o problema ser resolvido (ex: um erro que impede o envio do formulário).",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Alert ou Toast?">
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
          {/* Texto do APP; no WEB repetia o de "Uso de ação". */}
          <BulletList items={["Não troque as funções dos componentes."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
