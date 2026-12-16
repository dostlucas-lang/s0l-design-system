import { FileItem, InputFile } from "@/components/ui/input-file"

import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { byText, type AnatomyTarget } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"

// Figma: Documentações DS IB (Rascunho), Anatomia do Input File (node
// 431:10088). O Input File real com 320px (no board, 360px: com os números, não
// caberia no box sem reduzir), e conteúdo
// genérico. Os números da esquerda ficam numa coluna; Obrigatório e Icon
// Help são apontados por cima, Title e Description pela direita, e a File
// List é a área contornada à direita (no board, uma cota de altura).
//
// A Upload Area (4) é apontada pelo canto de cima: o marcador mira o
// `<input>` escondido do componente, que fica no começo do conteúdo da área.
// Apontar a área inteira poria a linha na altura do Icon (5).

const noop = () => {}

const by =
  (selector: string): AnatomyTarget =>
  (root) =>
    root.querySelector(selector)

const callouts: Callout[] = [
  { number: 1, kind: "start", target: byText("[data-slot=label] label") },
  { number: 2, kind: "top", target: byText("[data-slot=label-requirement]") },
  { number: 3, kind: "top", target: by("[data-slot=label] button") },
  { number: 4, kind: "start", target: by("[data-slot=input-file-input]") },
  { number: 5, kind: "start", target: by("[data-slot=icon-colors]") },
  {
    number: 6,
    kind: "end",
    target: byText("[data-slot=input-file-area] .text-label-medium"),
  },
  {
    number: 7,
    kind: "end",
    target: byText("[data-slot=input-file-area] .text-body-small"),
  },
  { number: 8, kind: "start", target: byText("[data-slot=input-help]") },
  { number: 9, kind: "area-end", target: by("[data-slot=input-file-list]") },
  {
    number: 10,
    kind: "start",
    target: (root) =>
      [...root.querySelectorAll("[data-slot=file-item]")].at(-1) ?? null,
  },
]

export function InputFileAnatomyExample() {
  return (
    <Example label="Anatomia do Input File: 1. Label; 2. Obrigatório e 3. Icon Help, apontados por cima; 4. Upload Area, a área tracejada; 5. Icon de upload; 6. Title e 7. Description, apontados pela direita; 8. Text Help; 9. File List, a lista de três arquivos, contornada; 10. File Item, o último arquivo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-14 pr-11 pl-9"
      >
        <InputFile
          label="Label"
          requirement="(obrigatório)"
          info="Info"
          description="Description"
          helpText="Text Help"
          multiple
          className="w-80"
        >
          <FileItem
            state="loading"
            fileName="File_name.pdf"
            description="25% - Enviando arquivo..."
          />
          <FileItem
            fileName="File_name.pdf"
            description="PDF - 32 MB"
            onDownload={noop}
            onRemove={noop}
          />
          <FileItem
            fileName="File_name_1.pdf"
            description="PDF - 32 MB"
            onDownload={noop}
            onRemove={noop}
          />
        </InputFile>
      </AnatomyCallouts>
    </Example>
  )
}
