import type { ReactNode, Ref } from "react"

import {
  Dropdown,
  dropdownBodyClassName,
  dropdownPopupClassName,
} from "@/components/ui/dropdown"
import { cn } from "@/lib/utils"

// A cópia parada do Dropdown aberto, para os exemplos. O Dropdown real abre
// num portal, fora da moldura, e muda de lado perto das bordas. Esta cópia
// fica no lugar e usa as peças do componente:
// - a superfície (`dropdownPopupClassName`) e as seções
//   (`dropdownBodyClassName`), exportadas pelo componente;
// - o Header e o Footer com as classes do `DropdownContent` (o componente
//   não as exporta);
// - os itens reais (`DropdownItem`, `DropdownRadioItem`,
//   `DropdownCheckboxItem`, `DropdownGroup`, `DropdownSeparator`), dentro de
//   um `<Dropdown mobile open={false}>`: o contexto existe e nada abre.
//
// Fora do portal, as variáveis do Base UI (`--anchor-width`,
// `--available-height`) não existem: a largura é 268px (`w-67`), ou a que
// vier em `className`, e não há altura máxima.
//
// Usada pelo Chip (o Menu no Dropdown, `MenuDropdown`) e pelo Dropdown.

export function StaticDropdown({
  header,
  footer,
  label,
  className,
  bodyClassName,
  bodyRef,
  children,
}: {
  /** O Header (`header` do `DropdownContent`): a busca ou outro conteúdo. */
  header?: ReactNode
  /** O Footer (`footer` do `DropdownContent`): as ações. */
  footer?: ReactNode
  /** O nome do menu (o trigger, no componente real). */
  label: string
  className?: string
  bodyClassName?: string
  /** As seções, a área que rola. */
  bodyRef?: Ref<HTMLDivElement>
  children: ReactNode
}) {
  return (
    <Dropdown mobile open={false}>
      <div
        data-slot="dropdown-content"
        className={cn(dropdownPopupClassName, "w-67", className)}
      >
        {header && (
          <div
            data-slot="dropdown-header"
            className="shrink-0 border-b border-border-primary px-4 py-3"
          >
            {header}
          </div>
        )}
        <div
          ref={bodyRef}
          data-slot="dropdown-body"
          role="menu"
          aria-label={label}
          className={cn(dropdownBodyClassName, bodyClassName)}
        >
          {children}
        </div>
        {footer && (
          <div
            data-slot="dropdown-footer"
            className="flex shrink-0 items-center justify-end gap-4 border-t border-border-primary px-4 py-3"
          >
            {footer}
          </div>
        )}
      </div>
    </Dropdown>
  )
}
