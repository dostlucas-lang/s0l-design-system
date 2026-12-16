import { useLayoutEffect, useRef, type ReactNode } from "react"

import {
  FileItem,
  InputFile,
  type FileItemProps,
  type InputFileProps,
} from "@/components/ui/input-file"
import { cn } from "@/lib/utils"

import { useForcedStates } from "../layout/forced-states"

// Conteúdo comum dos exemplos do Input File. O board (Documentações DS IB
// (Rascunho), seção Input file, node 74:20682) importa um arquivo CNAB 400,
// de um negócio bancário; aqui o campo anexa documentos, e o arquivo é um
// relatório. A largura dos exemplos é a do board (360px).

export const LABEL = "Anexar documentos"
export const DESCRIPTION =
  "Carregue até 10 arquivos PDF ou DOCX (tamanho máx. 10MB)"
export const FILE = "Relatório anual.pdf"
export const LONG_FILE =
  "Relatório anual de atividades da equipe de projetos.pdf"
export const SIZE = "PDF - 32 MB"
export const FIELD_ERROR =
  "Ocorreu uma falha na importação. Tente adicionar o arquivo novamente."

const noop = () => {}

/** O Input File com a Description do board e 360px. */
export function Upload({ className, ...props }: InputFileProps) {
  return (
    <InputFile
      description={DESCRIPTION}
      multiple
      className={cn("w-90", className)}
      {...props}
    />
  )
}

type ItemProps = Partial<FileItemProps>

/** Os quatro estados do File Item, com o mesmo arquivo. */
export const items = {
  loading: (props?: ItemProps) => (
    <FileItem
      state="loading"
      fileName={FILE}
      description="25% - Enviando arquivo..."
      {...props}
    />
  ),
  uploaded: (props?: ItemProps) => (
    <FileItem
      state="uploaded"
      fileName={FILE}
      description={SIZE}
      onDownload={noop}
      onRemove={noop}
      {...props}
    />
  ),
  error: (props?: ItemProps) => (
    <FileItem
      state="error"
      fileName={FILE}
      description="Falha na importação"
      {...props}
    />
  ),
  disabled: (props?: ItemProps) => (
    <FileItem state="disabled" fileName={FILE} description={SIZE} {...props} />
  ),
}

/**
 * Um estado fixo na Upload Area: o hover (`data-force-hover`), o arraste
 * (`data-dragging`, o atributo do próprio componente) ou o Focus
 * (`data-force-focus` no input, que a área mostra pelo `:has()`).
 */
export function ForcedArea({
  state,
  children,
}: {
  state: "hover" | "drag" | "focus"
  children: ReactNode
}) {
  useForcedStates()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const area = ref.current?.querySelector("[data-slot=input-file-area]")
    const target =
      state === "focus" ? area?.querySelector("input") : (area ?? undefined)
    const attribute = {
      hover: "data-force-hover",
      drag: "data-dragging",
      focus: "data-force-focus",
    }[state]
    target?.setAttribute(attribute, "")
    return () => target?.removeAttribute(attribute)
  }, [state])
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
