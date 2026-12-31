import { CalendarAnatomyExample } from "../examples/calendar-anatomy"
import {
  DisabledDoExample,
  DisabledDontExample,
  MonthYearDoExample,
  MonthYearDontExample,
  PickerDoExample,
  PickerDontExample,
  RangeDoExample,
  RangeDontExample,
} from "../examples/calendar-guidelines"
import {
  CalendarMobileExample,
  CalendarOutsideDaysExample,
  CalendarTypesExample,
} from "../examples/calendar-variants"
import { DatePickerDayStatesExample } from "../examples/date-picker-variants"
import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { CalendarAccessibility } from "./calendar-accessibility"

// O Calendar não tem board de documentação no Figma. Os textos partem dos já
// aprovados na página do Date Picker, do componente e de boas práticas de
// mercado, e foram aprovados pela pessoa.
// - Estados, Tipos e Seleção de mês e ano: os mesmos textos do Date Picker.
//   O exemplo dos Estados é o mesmo.
// - Abertura e seleção, Gatilho e Posicionamento são só do Date Picker.
// - Intervalo de datas: sem as regras dos campos e do footer.
// - Sem documento de acessibilidade: a aba fica em construção.

export function CalendarPage() {
  return (
    <DocPage
      title="Calendar"
      description="Serve para consultar e selecionar datas num calendário sempre visível na página."
      storyTitle="Components/Calendar"
      accessibility={<CalendarAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<CalendarAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description:
                  "Estrutura que envolve o Calendar, sem fundo, borda nem sombra.",
              },
              {
                term: "Header",
                description:
                  "Área superior que exibe o período atual (mês, ano ou conjunto de anos).",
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
                term: "Weekdays Label",
                description:
                  "Indica os dias da semana correspondentes às colunas.",
              },
              {
                term: "Calendar Button",
                description: "Dia, mês ou ano disponível para seleção.",
              },
              {
                term: "Today's Indicator",
                description: "Destaca o dia atual para referência visual.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<DatePickerDayStatesExample />}>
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
      </DocTopic>

      <DocTopic title="Tipos">
        <DocRow example={<CalendarTypesExample />}>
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

      <DocTopic title="Dias de outros meses">
        <DocRow example={<CalendarOutsideDaysExample />}>
          <TermList
            items={[
              {
                term: "Visíveis",
                description:
                  "Completam a primeira e a última semana, desabilitados. Padrão.",
              },
              {
                term: "Ocultos",
                description: "Só os dias do mês atual aparecem.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Mobile">
        <DocRow example={<CalendarMobileExample />}>
          <TermList
            items={[
              {
                term: "Desktop",
                description: "Largura fixa, conforme o tipo.",
              },
              {
                term: "Mobile",
                description:
                  "Ocupa a largura do contêiner e mostra um mês por vez.",
              },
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
              "A seleção ocorre em dois cliques (início → fim).",
              "Mostre os dois meses sempre lado a lado. Quando não houver espaço para os dois, mostre apenas um.",
              "Permita selecionar o mesmo dia (intervalo de 1 dia).",
              "Se o segundo clique for anterior ao primeiro, reorganize automaticamente (início ← menor data).",
            ]}
          />
        </DocRow>
        <DocRow example={<RangeDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use dois Calendars separados para selecionar a data inicial e a final.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Datas desabilitadas">
        <DocRow example={<DisabledDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Desabilite as datas que não podem ser selecionadas, como dias passados ou sem disponibilidade.",
              "Explique o critério perto do Calendar quando ele não for óbvio.",
            ]}
          />
        </DocRow>
        <DocRow example={<DisabledDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não permita selecionar uma data inválida para só depois mostrar um erro.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Calendar ou Date Picker?">
        <DocRow example={<PickerDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use Calendar quando a data for o foco da tela e a pessoa precisar ver os dias disponíveis (ex.: agendamento).",
              "Use Date Picker quando a data for um campo de formulário ou o espaço for limitado.",
              "Prefira Date Picker para datas conhecidas ou distantes (ex.: data de nascimento), que são mais rápidas de digitar.",
            ]}
          />
        </DocRow>
        <DocRow example={<PickerDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use Calendar como campo no meio de um formulário.",
              "Não use Date Picker quando for preciso comparar a disponibilidade dos dias.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
