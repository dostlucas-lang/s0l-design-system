import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"

import {
  MenuCautionExample,
  MenuDoExample,
} from "../examples/checkbox-guidelines"
import { DropdownAnatomyExample } from "../examples/dropdown-anatomy"
import {
  ActionCountCautionExample,
  ActionCountDoExample,
  BehaviorDoExample,
  BehaviorDontExample,
  DestructiveDoExample,
  DestructiveDontExample,
  HeightDoExample,
  HeightDontExample,
  IconCautionExample,
  IconDoExample,
  IconDontExample,
  OverflowCautionExample,
  OverflowDoExample,
  PositionDoExample,
  PositionDontExample,
  SelectAllDoExample,
  SelectAllDontExample,
  WidthDoExample,
  WidthDontExample,
} from "../examples/dropdown-guidelines"
import {
  DropdownMobileExample,
  DropdownStatesExample,
  DropdownTypesExample,
} from "../examples/dropdown-variants"
import { DropdownAccessibility } from "./dropdown-accessibility"

// Fonte: Figma "Documentações DS IB (Rascunho)", seção Doc. Dropdown (node
// 61:45589), board da BMP adaptado aos componentes e às medidas do DS.
// Diferenças do board:
// - Intro: a página "Intro" do board não vira tópico; a frase dela é a
//   descrição da página.
// - Anatomia: sem o Section title (o 9 do board): o Dropdown não tem título
//   de seção. Entrou o Icon (prop `icon` dos itens), depois do Dropdown
//   item; texto aprovado. A lista foi renumerada. O Kbd (prop `kbd` do
//   DropdownItem, Show Kbd no Figma do DS) é o 11, num segundo diagrama no
//   mesmo box: só os itens de ação têm Kbd. Texto aprovado.
// - Estados: sem o Empty state (o 6 do board): o Dropdown não tem esse
//   estado.
// - Mobile: tópico novo (prop `mobile`, o Bottom Sheet); texto aprovado.
// - Largura: o mínimo de 160px do board foi aplicado no componente; o
//   máximo de 400px não entra (o Dropdown tem a largura do trigger, sem
//   máximo; decisão da pessoa). O Não fazer mostra só a largura abaixo do
//   mínimo.
// - Altura e rolagem: no componente, a altura máxima é o espaço disponível
//   na tela; os 320px do board são aplicados por classe nos exemplos
//   (mantido assim por decisão da pessoa).
// - Posicionamento: o offset de 12px do board foi aplicado no componente
//   (Dropdown e Input Select). O terceiro cenário do Fazer repete o segundo e não entra.
// - Selecionar todos: o estado indeterminado do board entrou no componente
//   (`indeterminate` no DropdownCheckboxItem).
// - Transbordo: a truncagem em 2 linhas entrou no componente; o texto
//   completo aparece no tooltip do navegador (como no Chip), e o exemplo
//   desenha o Tooltip do DS.
// - "Comportamento" virou "Abertura e fechamento", título que diz o que a
//   regra decide (aprovado). Os itens de seleção única passaram a fechar ao
//   selecionar no componente, salvo com footer. "Deve ser fechar" virou "Deve
//   fechar", e "seleção simples" virou "seleção única", o nome do tipo.
// - "Dropdown ou Radio / Checkbox?" virou "Dropdown ou Radio Button /
//   Checkbox?", o nome do componente do DS. Os exemplos são os de "Checkbox
//   ou Dropdown?" da página do Checkbox.
// - Correções: "ações relacionados" → "relacionadas"; "em que quantidade" →
//   "em que a quantidade"; espaço duplo em "até  no máximo"; textos depois
//   dos dois-pontos com maiúscula; pontos finais; "Dropdown", "Input
//   Select", "Radio Button" e "Checkbox" com maiúscula no meio do texto.
// - Conteúdo dos exemplos genérico, no lugar dos termos bancários (veja
//   dropdown-content.tsx). Legendas roxas que só descrevem o movimento
//   ("Click", "Hover") saem.
// - Sem documento de acessibilidade: a aba fica em construção.

export function DropdownPage() {
  return (
    <DocPage
      title="Dropdown"
      description="Serve para exibir uma lista de opções ou ações de forma contextual, permitindo seleção única, múltipla ou execução de ações."
      storyTitle="Components/Dropdown"
      accessibility={<DropdownAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DropdownAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Trigger",
                description:
                  "Elemento que abre o Dropdown (input, botão ou campo de seleção).",
              },
              {
                term: "Container",
                description: "Estrutura que contém as opções.",
              },
              {
                term: "Header (opcional)",
                description: "Área superior com título, busca ou contexto.",
              },
              {
                term: "Section",
                description: "Agrupamento de opções relacionadas.",
              },
              {
                term: "Dropdown item",
                description: "Opção individual selecionável ou acionável.",
              },
              // Não está no board (texto aprovado): a prop `icon` dos itens.
              {
                term: "Icon (opcional)",
                description: "Ícone que reforça o significado do item.",
              },
              {
                term: "Label",
                description: "Descreve a ação ou opção disponível.",
              },
              {
                term: "Description",
                description:
                  "Fornece contexto adicional ou esclarece o significado do item.",
              },
              {
                term: "Section divider",
                description: "Separador visual entre grupos.",
              },
              {
                term: "Footer (opcional)",
                description:
                  "Área para ações complementares (ex.: aplicar, limpar).",
              },
              {
                term: "Kbd (opcional)",
                description:
                  "Mostra o atalho de teclado da ação. Disponível só nos itens de ação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<DropdownStatesExample />}>
          <TermList
            items={[
              { term: "Default", description: "Pronto para uso." },
              {
                term: "Hover",
                description: "Quando o cursor do mouse passa por cima.",
              },
              {
                term: "Pressed",
                description: "Quando está sendo clicado ou tocado.",
              },
              {
                term: "Focus",
                description: "Com contorno de foco para navegação por teclado.",
              },
              {
                term: "Disabled",
                description: "Item indisponível para interação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<DropdownTypesExample />}>
          <TermList
            items={[
              {
                term: "Ações",
                description:
                  "Use quando o objetivo é oferecer uma lista de ações relacionadas a um contexto específico.",
              },
              {
                term: "Seleção única",
                description:
                  "Use quando for possível escolher apenas uma opção dentro de uma lista de opções.",
              },
              {
                term: "Seleção múltipla",
                description:
                  "Use quando for possível escolher mais de uma opção simultaneamente dentro de uma lista de opções.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Tópico novo, da prop `mobile` (texto aprovado). */}
      <DocTopic title="Mobile">
        <DocRow example={<DropdownMobileExample />}>
          <TermList
            items={[
              {
                term: "Desktop",
                description:
                  "O Dropdown abre num menu flutuante junto do trigger.",
              },
              {
                term: "Mobile",
                description:
                  "O Dropdown abre num Bottom Sheet, que pode ser arrastado para baixo para fechar. Um submenu troca o conteúdo do mesmo Bottom Sheet, com um botão para voltar.",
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
              "Mínimo: 160px.",
              "Quando o trigger for um Input Select, ajuste a largura do Dropdown à largura do trigger.",
            ]}
          />
        </DocRow>
        <DocRow example={<WidthDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use a largura menor do que o mínimo recomendado."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Altura e rolagem">
        <DocRow example={<HeightDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Altura máxima: 320px.",
              "Quando o espaço vertical não for suficiente para exibir todas as ações, use rolagem e ajuste a altura para cortar o último item visível.",
            ]}
          />
        </DocRow>
        <DocRow example={<HeightDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não use rolagem para alturas menores que 172px."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Posicionamento">
        <DocRow example={<PositionDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Posicione abaixo do trigger por padrão.",
              "Use offset de 12px.",
              "Aplique flip automático quando necessário.",
            ]}
          />
        </DocRow>
        <DocRow example={<PositionDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={["Não permita que o container ultrapasse o viewport."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Selecionar todos">
        <DocRow example={<SelectAllDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando for conveniente, para opções múltiplas, use a primeira section do Dropdown para a opção “Selecionar todos”.",
            ]}
          />
        </DocRow>
        <DocRow example={<SelectAllDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não adicione a opção “Selecionar todos” em cenários como filtros, em que selecionar todos e nenhum significam a mesma coisa.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Prefira labels e descriptions concisas.",
              "Quando a largura não for suficiente para acomodar a label e description em uma linha, use quebra de linha até no máximo 2 linhas.",
              "Quando label e description excederem o espaço disponível, use truncagem, com um Tooltip mostrando o texto completo.",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={["Evite usar labels e descriptions com mais de 2 linhas."]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Quantidade de ações">
        <DocRow example={<ActionCountDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Por regra, o Dropdown de ações deve conter pelo menos 2 itens.",
              "Em vez de um Dropdown com 1 única ação, use diretamente um botão.",
            ]}
          />
        </DocRow>
        <DocRow example={<ActionCountCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Como exceção, em cenários em que a quantidade de ações é variável, pode ocorrer um Dropdown com 1 única ação.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícone">
        <DocRow example={<IconDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Quando houver mais de 4 ações, se possível, use ícones para reforço semântico.",
              "Em menus com 4 ações ou menos, o uso de ícone é opcional.",
              "Sempre use ícone para ações destrutivas.",
              "Em cada section, mantenha o uso de ícones consistente (ou todos os itens com ou todos sem).",
            ]}
          />
        </DocRow>
        <DocRow example={<IconCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Em alguns cenários onde o menu possui mais de 4 ações muito específicas, dificultando a escolha de ícones, é possível dispensar o uso.",
            ]}
          />
        </DocRow>
        <DocRow example={<IconDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não misture ações com ícone e sem ícone na mesma section.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Ação destrutiva">
        <DocRow example={<DestructiveDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Posicione a ação destrutiva sempre no final da lista, dentro de uma section própria.",
            ]}
          />
        </DocRow>
        <DocRow example={<DestructiveDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não mostre ações destrutivas com aparência neutra e/ou sem ícone.",
              "Não liste a ação de exclusão em outra ordem que não a última e/ou sem separar das demais por uma section.",
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Comportamento" no board (título aprovado). */}
      <DocTopic title="Abertura e fechamento">
        <DocRow example={<BehaviorDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O Dropdown deve abrir ao clicar no trigger e fechar ao clicar fora.",
              "Deve fechar ao clicar em uma ação.",
              "Deve fechar ao selecionar em caso de seleção única (a não ser que exista um botão “Aplicar” no footer).",
              "Deve ser mantido aberto ao selecionar em caso de seleção múltipla (com ou sem botão “Aplicar” no footer).",
              "Deve fechar ao clicar no botão “Aplicar” no footer.",
            ]}
          />
        </DocRow>
        <DocRow example={<BehaviorDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não permita que o menu abra via hover."]} />
        </DocRow>
      </DocTopic>

      <DocTopic title="Dropdown ou Radio Button / Checkbox?">
        <DocRow example={<MenuDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use{" "}
                <strong className="font-semibold">
                  Radio Button ou Checkbox
                </strong>{" "}
                para listas com até 6 opções.
              </>,
              <>
                Use <strong className="font-semibold">Dropdown</strong> quando
                houver mais de 6 opções, ou quando o número de opções variar
                conforme o contexto.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<MenuCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              <>
                Evite usar diretamente o{" "}
                <strong className="font-semibold">
                  Radio Button ou Checkbox
                </strong>{" "}
                para listas longas.
              </>,
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
