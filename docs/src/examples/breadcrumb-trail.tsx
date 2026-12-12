import { Fragment, type ReactNode } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// Peças comuns aos exemplos do Breadcrumb. O conteúdo é genérico: no board
// do Figma (Documentações DS IB (Rascunho)), a trilha é "Cobrança >
// Pagadores de beneficiários > Ver detalhes", de um negócio específico.

/** A trilha usada em quase todos os exemplos. */
export const trail = ["Configurações", "Usuários"]
export const currentPage = "Editar perfil"

/**
 * O Breadcrumb real montado a partir dos rótulos: `links` são os níveis
 * acima e `page` é a página atual. As classes vão para a lista, os links e
 * a página, para os exemplos de transbordo.
 */
export function Trail({
  links = trail,
  page = currentPage,
  className,
  listClassName,
  linkClassName,
  pageClassName,
}: {
  links?: string[]
  page?: ReactNode
  className?: string
  listClassName?: string
  linkClassName?: string
  pageClassName?: string
}) {
  return (
    <Breadcrumb className={className}>
      <BreadcrumbList className={listClassName}>
        {links.map((link) => (
          <Fragment key={link}>
            <BreadcrumbItem>
              <BreadcrumbLink href="#" className={linkClassName}>
                <span className="truncate">{link}</span>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        {/* min-w-0: só a página encolhe, no Não fazer do Transbordo. */}
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className={pageClassName}>{page}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/**
 * Uma tela de celular em miniatura (360px), com o fundo da página e as
 * margens de 24px, como no board da Responsividade.
 */
export function SmallScreen({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-90 shrink-0 flex-col items-start gap-3 bg-background-primary p-6">
      {children}
    </div>
  )
}

/** O título da página (Heading/Medium, 24px, como o do board). */
export function PageTitle({ children }: { children: ReactNode }) {
  return <p className="text-heading-medium text-text-primary">{children}</p>
}
