import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  RowLabel,
  TermList,
} from "../layout/doc"

import {
  DatePickerFieldAnatomyExample,
  DatePickerPanelAnatomyExample,
} from "../examples/date-picker-anatomy"
import {
  DisabledDoExample,
  DisabledDontExample,
  MonthYearDoExample,
  MonthYearDontExample,
  OpenDoExample,
  OpenDontExample,
  PositionDoExample,
  PositionDontExample,
  RangeCautionExample,
  RangeDoExample,
  RangeDontExample,
  TriggerDoExample,
  TriggerDontExample,
} from "../examples/date-picker-guidelines"
import {
  DatePickerDayStatesExample,
  DatePickerFieldStatesExample,
  DatePickerMobileExample,
  DatePickerTypesExample,
} from "../examples/date-picker-variants"
import { DatePickerAccessibility } from "./date-picker-accessibility"

// Fonte: Figma "Documentações DS IB (Rascunho)", seção Date Picker (node
// 74:20712), board da BMP adaptado aos componentes e às medidas do DS.
// Diferenças do board:
// - Intro: a página "Intro" do board não vira tópico; a frase dela é a
//   descrição da página.
// - Anatomia do painel: o Footer não tem "Hoje" (o componente só tem
//   Cancelar e Aplicar; no mobile, Limpar, Voltar e Aplicar). Texto aprovado.
// - Anatomia do Input Date: entrou o Icon (prop `icon`), como item 1, e os
//   outros foram renumerados. Texto aprovado.
// - Estados do Input Date: numerados de 1 a 6 (o board repete o "5.").
// - Footer: só no intervalo de datas. A data única é aplicada e fecha ao
//   selecionar (decisão da pessoa, a mesma regra do Bottom Sheet), e a
//   Anatomia passou a mostrar um intervalo.
// - Mobile: tópico novo (prop `mobile`, o Bottom Sheet). Texto aprovado.
// - "Comportamento" virou "Abertura e seleção", título que diz o que a
//   regra decide. O calendário abre pelo botão do calendário, não pelo
//   input, que recebe a digitação: texto reescrito pelo componente e
//   aprovado ("O calendário abre ao clicar no input ou ícone").
// - Seleção de mês e ano: no componente, a seleção de um mês volta para a
//   visualização de dia e a de um ano volta para a de mês (o board dizia
//   que o mês leva ao ano e o ano ao dia). Texto reescrito e aprovado.
// - Intervalo de datas: o menu abre pelo botão do calendário de qualquer um
//   dos campos (aprovado). "Reiniciar seleção ao clicar novamente fora do
//   intervalo" não é o que o componente faz: com o intervalo completo, um
//   clique antes do início muda a data inicial, e depois do início, a data
//   final. O texto segue o componente. "Reorganize" ganhou a vírgula.
// - Intervalo de datas: entrou a regra dos calendários lado a lado (um só
//   quando falta espaço), que foi levada ao componente. Texto aprovado.
// - Intervalo de datas (Cuidado) e Gatilho: o campo único e o Chip como
//   trigger viraram props do componente (`singleField` e `trigger`), e os
//   exemplos usam o Date Picker real.
// - Posicionamento: offset de 12px, como no board (o componente passou de
//   4px para 12px a pedido da pessoa).
// - "menu" no board é o painel do Date Picker; ficou "menu" no texto, como
//   palavra comum, e "Chips" / "Input Date" com maiúscula.
// - Textos depois dos dois-pontos com maiúscula e pontos finais.
// - Sem documento de acessibilidade: a aba fica em construção.

export function DatePickerPage() {
  return (
    <DocPage
      title="Date Picker"
      description="Serve para selecionar uma data ou intervalo de datas."
      storyTitle="Components/Date Picker"
      accessibility={<DatePickerAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<DatePickerPanelAnatomyExample />}>
          <RowLabel>Date Picker</RowLabel>
          <TermList
            items={[
              {
                term: "Trigger",
                description: "Elemento que abre o Date Picker.",
              },
              {
                term: "Container",
                description: "Estrutura flutuante que envolve o Date Picker.",
              },
              {
                term: "Header",
                description:
                  "Área superior que exibe o período atual (mês, ano ou intervalo).",
              },
              {
                term: "Previous / Next Buttons",
                description:
                  "Permitem navegar entre meses, anos ou conjuntos de anos.",
              },
              {
                term: "Header Button",
                description:
                  "Permite alternar entre as visualizações de dias, meses e anos.",
              },
              {
                term: "Calendar",
                description:
                  "Área principal que contém a grade de seleção (dias, meses ou anos).",
              },
              {
                term: "Weekdays Label",
                description:
                  "Indica os dias da semana correspondentes às colunas.",
              },
              {
                term: "Today's Indicator",
                description: "Destaca o dia atual para referência visual.",
              },
              {
                term: "Footer (opcional)",
                description:
                  "Área com Cancelar e Aplicar. Só no intervalo de datas.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<DatePickerFieldAnatomyExample />}>
          <RowLabel>Input Date</RowLabel>
          <TermList
            items={[
              {
                term: "Icon (opcional)",
                description: "Ícone de calendário no início do campo.",
              },
              { term: "Label (opcional)", description: "Identifica o campo." },
              {
                term: "Value",
                description: "Data selecionada ou placeholder (DD/MM/AAAA).",
              },
              {
                term: "Clear Button (opcional)",
                description:
                  "Permite limpar o campo rapidamente, removendo a(s) opção(ões) selecionada(s).",
              },
              {
                term: "Menu Button",
                description: "Abre o menu para seleção.",
              },
              {
                term: "Text Help/Text Error (opcional)",
                description: "Texto de apoio. Obrigatório em caso de erro.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<DatePickerDayStatesExample />}>
          <RowLabel>Calendar Button</RowLabel>
          <TermList
            items={[
              { term: "Default", description: "Disponível para seleção." },
              {
                term: "Hover",
                description:
                  "Indica que o item é interativo ao passar o cursor.",
              },
              {
                term: "Focus",
                description:
                  "Indica foco para navegação por teclado, destacando o item ativo.",
              },
              {
                term: "Active",
                description:
                  "Item selecionado (data única ou início/fim do intervalo).",
              },
              {
                term: "Range",
                description:
                  "Indica visualmente o intervalo entre duas datas selecionadas.",
              },
              {
                term: "Disabled",
                description: "Indisponível para seleção, não interativo.",
              },
            ]}
          />
        </DocRow>
        <DocRow example={<DatePickerFieldStatesExample />}>
          <RowLabel>Input Date</RowLabel>
          <TermList
            items={[
              { term: "Default", description: "Pronto para interação." },
              { term: "Hover", description: "Indica interatividade." },
              { term: "Active / Focus", description: "Campo em edição." },
              {
                term: "Read only",
                description:
                  "Quando o input precisa ser legível, mas não modificável.",
              },
              { term: "Disabled", description: "Indisponível." },
              {
                term: "Error",
                description: "Data inválida ou obrigatória não preenchida.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<DatePickerTypesExample />}>
          <TermList
            items={[
              { term: "Day", description: "Seleção de um dia específico." },
              { term: "Month", description: "Seleção de mês." },
              { term: "Year", description: "Seleção de ano." },
              { term: "Range", description: "Seleção de intervalo de datas." },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* Não está no board: texto escrito a partir do componente e aprovado. */}
      <DocTopic title="Mobile">
        <DocRow example={<DatePickerMobileExample />}>
          <TermList
            items={[
              {
                term: "Desktop",
                description:
                  "O Date Picker abre num menu flutuante abaixo do campo.",
              },
              {
                term: "Mobile",
                description:
                  "O Date Picker abre num Bottom Sheet. No intervalo de datas, o footer tem Limpar, Voltar e Aplicar.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      {/* "Comportamento" no board. */}
      <DocTopic title="Abertura e seleção">
        <DocRow example={<OpenDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "O calendário abre ao clicar no botão do calendário, no fim do input.",
              "Permita entrada manual + seleção via calendário.",
              "Feche o calendário ao selecionar uma data única, sem footer, ou ao aplicar um intervalo.",
            ]}
          />
        </DocRow>
        <DocRow example={<OpenDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não exija apenas digitação manual.",
              "Não exija apenas seleção pelo menu.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Seleção de mês e ano">
        <DocRow example={<MonthYearDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Para selecionar um mês ou ano específicos, basta clicar no header button.",
              "Um clique alterna para a visualização de seleção de mês.",
              "Um segundo clique alterna para a visualização de seleção de ano.",
              "Um terceiro clique retorna para a visualização de seleção de dia.",
              "A seleção de um ano volta para a visualização de mês, e a seleção de um mês volta para a de dia.",
            ]}
          />
        </DocRow>
        <DocRow example={<MonthYearDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não obrigue a pessoa usuária a clicar várias vezes nos botões de navegação para selecionar um mês ou ano distantes.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Intervalo de datas">
        <DocRow example={<RangeDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Por padrão, ofereça um input correspondente à data inicial e outro input correspondente à data final.",
              "O menu abre ao clicar no botão do calendário de qualquer um dos inputs.",
              "A seleção ocorre em dois cliques (início → fim).",
              // Regra do componente (`fitScreen` do Calendar), texto aprovado.
              "Mostre os dois calendários sempre lado a lado. Quando não houver espaço para os dois, mostre apenas um.",
              'Use o footer com o botão "Aplicar".',
              "Ao aplicar a seleção, cada data (inicial e final) preenche o input correspondente.",
              "Permita selecionar o mesmo dia (intervalo de 1 dia). Com o intervalo completo, um clique antes do início muda a data inicial, e um clique depois do início muda a data final.",
              "Se o segundo clique for anterior ao primeiro, reorganize automaticamente (início ← menor data).",
            ]}
          />
        </DocRow>
        <DocRow example={<RangeCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Quando não for possível usar a recomendação padrão, você pode usar apenas um input para as duas datas.",
            ]}
          />
        </DocRow>
        <DocRow example={<RangeDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use menus separados para seleção de intervalos de datas.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Gatilho">
        <DocRow example={<TriggerDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Além do Input Date, outros componentes podem ser usados como trigger de um Date Picker, como Chips.",
              "Nesse caso, indique a data selecionada na label do componente.",
            ]}
          />
        </DocRow>
        <DocRow example={<TriggerDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não deixe de sinalizar quando uma data foi selecionada e qual o valor.",
            ]}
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

      <DocTopic title="Datas desabilitadas">
        <DocRow example={<DisabledDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Bloqueie datas inválidas: mês passado, mês seguinte e fora do intervalo permitido.",
            ]}
          />
        </DocRow>
        <DocRow example={<DisabledDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList items={["Não permita seleção de datas inválidas."]} />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
