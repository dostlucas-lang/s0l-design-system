import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { BottomSheetAnatomyExample } from "../examples/bottom-sheet-anatomy"
import {
  AnimationDoExample,
  AnimationDontExample,
  FooterDoExample,
  FooterDontExample,
  HeightDoExample,
  HeightDontExample,
  OverflowDoExample,
  OverflowDontExample,
  OverlapDoExample,
  OverlapDontExample,
  WhenDoExample,
  WhenDontExample,
} from "../examples/bottom-sheet-guidelines"
import { BottomSheetTypesExample } from "../examples/bottom-sheet-variants"
import { BottomSheetAccessibility } from "./bottom-sheet-accessibility"

// Textos enviados pela pessoa (sem board do Figma ainda), na ordem dela. Os
// exemplos seguem as imagens de referência enviadas por ela.
// Diferenças do texto original:
// - Anatomia: entra o Search (opcional), que o componente tem e o texto não
//   citava; texto escrito e aprovado. Os itens seguintes foram renumerados.
// - Tipos: "Selection Simple" virou Selection Single, o nome do componente
//   (`selection-single`).
// - Comportamento virou Animação, e o Não fazer "Não empilhe múltiplos
//   Bottom Sheets" foi para um tópico novo, Sobreposição, com um Fazer
//   escrito e aprovado e a regra dos subitens enviada por ela (pedidos da
//   pessoa).
// - Altura: 80% virou 85%, o limite do componente (`max-h-[85dvh]`),
//   decidido com a pessoa.
// - Correções de português: "ações relacionadas", "telas de smartphone",
//   "é aplicada assim que", e ponto final nos itens que não tinham.

export function BottomSheetPage() {
  return (
    <DocPage
      title="Bottom Sheet"
      description="Serve para exibir conteúdos, ações ou seletores em dispositivos móveis, substituindo menus flutuantes em geral."
      storyTitle="Components/Bottom Sheet"
      accessibility={<BottomSheetAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<BottomSheetAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Header (opcional)",
                description: "Área superior com título e ação de fechar.",
              },
              {
                // Escrito e aprovado: o texto original não tinha o Search.
                term: "Search (opcional)",
                description: "Campo de busca que filtra o conteúdo do Body.",
              },
              {
                term: "Body (Slot)",
                description:
                  "Área principal, flexível para diferentes tipos de conteúdo.",
              },
              {
                term: "Footer (opcional)",
                description: "Área fixa com ações (ex: Cancelar, Aplicar).",
              },
              {
                term: "Title",
                description: "Identifica o conteúdo ou tarefa.",
              },
              {
                term: "Handler",
                description: "Permite redimensionar o Bottom Sheet.",
              },
              { term: "Button Close", description: "Fecha o Bottom Sheet." },
              {
                term: "Scroll Bar",
                description:
                  "Permite rolagem interna quando o conteúdo excede a altura.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<BottomSheetTypesExample />}>
          <TermList
            items={[
              {
                term: "Actions",
                description:
                  "Use quando o objetivo é oferecer uma lista de ações relacionadas a um contexto específico.",
              },
              {
                term: "Selection Single",
                description:
                  "Use quando for possível escolher apenas uma opção dentro de uma lista de opções.",
              },
              {
                term: "Selection Multiple",
                description:
                  "Use quando for possível escolher mais de uma opção simultaneamente dentro de uma lista de opções.",
              },
              { term: "Date Picker", description: "Seleção de data." },
              { term: "Custom", description: "Conteúdo personalizado." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quando usar">
        <DocRow example={<WhenDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Bottom Sheet quando a interface estiver em mobile ou telas pequenas e for necessário substituir componentes como Dropdown, Date Picker, Time Picker e menus flutuantes em geral.",
            ]}
          />
        </DocRow>
        <DocRow example={<WhenDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use menus flutuantes em telas de smartphone."]}
          />
        </DocRow>
      </DocTopic>

      {/* "Comportamento" no texto original; renomeado a pedido da pessoa. */}
      <DocTopic title="Animação">
        <DocRow example={<AnimationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Surge a partir da base da tela (motion vertical).",
              "Pode ser fechado por: ação explícita (botão fechar ou cancelar), gesto (swipe down) ou clique fora.",
            ]}
          />
        </DocRow>
        <DocRow example={<AnimationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não altere o comportamento padrão de abertura."]}
          />
        </DocRow>
      </DocTopic>

      {/* Tópico criado a pedido da pessoa: o Não fazer veio de
          Comportamento; o Fazer foi escrito e aprovado. */}
      <DocTopic title="Sobreposição">
        <DocRow example={<OverlapDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Abra um Bottom Sheet por vez: feche o atual antes de abrir outro.",
              // Regra enviada pela pessoa.
              "Caso um item do Bottom Sheet tenha subitens, recarregue o conteúdo dentro do mesmo Bottom Sheet.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverlapDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não empilhe múltiplos Bottom Sheets."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Altura">
        <DocRow example={<HeightDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              // 85%, o limite do componente (no texto original, 80%).
              "Limite a altura a 85% da viewport.",
              "Use scroll interno para conteúdos longos.",
              "Quando usar Header e Footer, mantenha-os fixos.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeightDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use altura maior que 85% da viewport."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita quebra de linha no Title.",
              "Se necessário, exiba os botões do footer empilhados para garantir a visibilidade.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não use truncagem em conteúdos críticos."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Rodapé">
        <DocRow example={<FooterDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o footer em cenários em que é preciso uma confirmação para aplicar a seleção realizada (ex: seleção múltipla, Date Picker range).",
              "Quando não existir footer, a seleção é aplicada assim que a seleção é concluída (ex: seleção simples, Date Picker de seleção única).",
            ]}
          />
        </DocRow>
        <DocRow example={<FooterDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exija confirmação para seleções únicas.",
              "Não exija confirmação para executar ações.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
