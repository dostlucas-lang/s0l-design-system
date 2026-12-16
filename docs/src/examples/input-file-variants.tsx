import { Fragment, type ReactNode } from "react"

import { AnnotationNumber, Example } from "../layout/doc"
import { FIELD_ERROR, ForcedArea, items, Upload } from "./input-file-content"

// Estados (board node 430:9867): os do Input File e os do File Item, num
// exemplo cada, como no board. A numeração do board pulava o 4; aqui ela é
// contínua, com o Focus do componente (texto proposto e aprovado). O Drag
// tem o mesmo visual do Hover no componente (no board, uma borda mais
// grossa).

function Numbered({ children }: { children: ReactNode[] }) {
  return (
    <div className="grid grid-cols-[14px_auto] items-center gap-x-5 gap-y-6">
      {children.map((child, i) => (
        <Fragment key={i}>
          <AnnotationNumber number={i + 1} />
          {child}
        </Fragment>
      ))}
    </div>
  )
}

export function InputFileStatesExample() {
  return (
    <Example label="Os seis estados da Upload Area do Input File, de cima para baixo: 1. Default; 2. Hover, com a borda e o fundo destacados; 3. Drag, igual ao Hover; 4. Focus, com o contorno de foco; 5. Error, com a mensagem Ocorreu uma falha na importação; 6. Disabled, apagado">
      <Numbered>
        {[
          <Upload />,
          <ForcedArea state="hover">
            <Upload />
          </ForcedArea>,
          <ForcedArea state="drag">
            <Upload />
          </ForcedArea>,
          <ForcedArea state="focus">
            <Upload />
          </ForcedArea>,
          <Upload error={FIELD_ERROR} />,
          <Upload disabled />,
        ]}
      </Numbered>
    </Example>
  )
}

export function FileItemStatesExample() {
  return (
    <Example label="Os quatro estados do File Item Relatório anual.pdf: 1. Loading, 25% - Enviando arquivo; 2. Uploaded, PDF - 32 MB, com os botões de baixar e remover; 3. Error, Falha na importação, em vermelho; 4. Disabled, apagado">
      <Numbered>
        {[
          items.loading({ className: "w-90" }),
          items.uploaded({ className: "w-90" }),
          items.error({ className: "w-90" }),
          items.disabled({ className: "w-90" }),
        ]}
      </Numbered>
    </Example>
  )
}
