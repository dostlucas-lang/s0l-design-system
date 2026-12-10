import { useState } from "react"
import { Menu01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { HugeiconsIcon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

import { defaultPath, nav } from "../nav"

// Menu lateral da documentação.
// - Telas largas (lg, 1024px+): coluna fixa à esquerda.
// - Telas menores: barra no topo com o logo e o botão de menu, que abre a
//   mesma lista no Drawer do DS, pela esquerda. Escolher uma página fecha o
//   Drawer.

/** O logo, que leva para a página inicial. Só o logo: o alt é o nome do link. */
function Logo({
  className,
  onClick,
}: {
  className?: string
  onClick?: () => void
}) {
  return (
    <a
      href={`#${defaultPath}`}
      onClick={onClick}
      className="flex shrink-0 rounded-sm outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid"
    >
      <img
        src={`${import.meta.env.BASE_URL}brand/s0l-logo-secondary.svg`}
        alt="S0L Design System"
        className={cn("w-auto", className)}
      />
    </a>
  )
}

/** Os grupos (Foundations, Components) e seus itens. */
function NavList({
  currentPath,
  onNavigate,
}: {
  currentPath: string
  /** Chamado ao escolher um item (o Drawer usa para fechar). */
  onNavigate?: () => void
}) {
  return (
    <div className="flex flex-col gap-6">
      {nav.map((group) => (
        <div key={group.slug} className="flex flex-col gap-1">
          <h2 className="px-3 pb-1 text-label-small tracking-wide text-text-secondary uppercase">
            {group.label}
          </h2>
          <ul className="flex flex-col">
            {group.items.map((item) => {
              const path = `/${group.slug}/${item.slug}`
              const active = path === currentPath
              return (
                <li key={item.slug}>
                  <a
                    href={`#${path}`}
                    aria-current={active ? "page" : undefined}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center justify-between rounded-md px-3 py-1.5 text-body-medium text-text-primary transition-colors outline-none hover:bg-background-hover focus-visible:ring-2 focus-visible:ring-border-accent-strong",
                      active &&
                        "bg-background-accent-soft text-label-medium text-text-accent-standard hover:bg-background-accent-soft",
                      !item.page && !active && "text-text-secondary"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Coluna fixa, só em telas largas. */
export function Sidebar({ currentPath }: { currentPath: string }) {
  return (
    <nav
      aria-label="Documentação"
      className="hidden h-full flex-col overflow-y-auto border-r border-border-secondary bg-background-surface lg:flex"
    >
      <div className="px-6 py-6">
        <Logo className="h-23" />
      </div>
      <div className="px-3 pb-8">
        <NavList currentPath={currentPath} />
      </div>
    </nav>
  )
}

/** Barra do topo com o menu no Drawer, só em telas menores. */
export function MobileNav({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="flex items-center justify-between border-b border-border-secondary bg-background-surface px-4 py-3 lg:hidden">
      <Logo className="h-9" />
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger
          render={<Button variant="ghost" iconOnly aria-label="Abrir menu" />}
        >
          <HugeiconsIcon icon={Menu01Icon} />
        </DrawerTrigger>
        <DrawerContent side="left" className="w-[min(320px,85%)]">
          <DrawerHeader closeLabel="Fechar menu">
            <Logo className="h-9" onClick={close} />
            <DrawerTitle className="sr-only">Menu da documentação</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="px-3">
            <nav aria-label="Documentação">
              <NavList currentPath={currentPath} onNavigate={close} />
            </nav>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </header>
  )
}
