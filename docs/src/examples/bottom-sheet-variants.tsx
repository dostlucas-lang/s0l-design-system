import { AnnotationNumber, Example } from "../layout/doc"
import {
  ActionsBody,
  DatePickerBody,
  MultipleBody,
  SheetFooter,
  SheetHeader,
  SingleBody,
  GenericBody,
  customTitle,
  StaticSheet,
} from "./bottom-sheet-static"

// Tipos do Bottom Sheet, como na imagem de referência: um embaixo do outro,
// com o número em cima de cada um, na ordem da lista do texto. Actions e
// Selection são o Dropdown mobile; Date Picker, o Calendar do Date Picker
// mobile; Custom, o Header, um formulário genérico (Nome e Categoria) e o Footer.

const types = [
  <StaticSheet key="actions">
    <ActionsBody />
  </StaticSheet>,
  <StaticSheet key="single">
    <SingleBody />
  </StaticSheet>,
  <StaticSheet key="multiple">
    <MultipleBody />
    <SheetFooter />
  </StaticSheet>,
  <StaticSheet key="date">
    <DatePickerBody />
    <SheetFooter reset="Hoje" />
  </StaticSheet>,
  <StaticSheet key="custom">
    <SheetHeader title={customTitle} />
    <GenericBody />
    <SheetFooter />
  </StaticSheet>,
]

export function BottomSheetTypesExample() {
  return (
    <Example label="Tipos do Bottom Sheet, um embaixo do outro: 1. Actions, com Compartilhar, Baixar PDF e Copiar link; 2. Selection Single, com Mais recentes marcado; 3. Selection Multiple, com Concluídas e Pendentes marcadas e as ações Limpar, Voltar e Aplicar; 4. Date Picker, com o calendário de janeiro de 2026 e as ações Hoje, Voltar e Aplicar; 5. Custom, com o título Nova lista, um formulário com os campos Nome e Categoria e as ações Limpar, Voltar e Aplicar">
      <div className="flex flex-col gap-10">
        {types.map((sheet, i) => (
          <div key={i} className="flex flex-col gap-4">
            <AnnotationNumber number={i + 1} />
            {sheet}
          </div>
        ))}
      </div>
    </Example>
  )
}
