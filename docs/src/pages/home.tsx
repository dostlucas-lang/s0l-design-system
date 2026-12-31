import type { ReactNode } from "react"
import {
  ArrowRight02Icon,
  BookOpen01Icon,
  DashboardSquare01Icon,
  ExternalLinkIcon,
  PaintBoardIcon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon, type IconSvgElement } from "@/components/ui/icon"
import { ProgressBar } from "@/components/ui/progress-bar"
import { Tag } from "@/components/ui/tag"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

import { nav } from "../nav"
import { STORYBOOK_URL } from "../storybook"

// Página inicial: boas-vindas, sem conteúdo de documentação. Um destaque com
// os gradientes da marca e uma prévia feita com componentes reais do DS, e
// atalhos para as seções.

const componentCount =
  nav.find((group) => group.slug === "components")?.items.length ?? 0

// Gradientes da marca (Brand Primary e Secondary) ao fundo do destaque.
const heroBackground = [
  "radial-gradient(circle at 85% 15%, var(--s0l-brand-primary-alpha-250), transparent 45%)",
  "radial-gradient(circle at 65% 95%, var(--s0l-brand-secondary-alpha-250), transparent 40%)",
  "radial-gradient(circle at 0% 100%, var(--s0l-brand-primary-alpha-100), transparent 35%)",
].join(", ")

/**
 * Uma "tela" de produto montada com componentes reais: só ilustração, fora
 * do foco e da leitura de tela.
 */
function Preview() {
  return (
    <div aria-hidden inert className="relative mx-auto w-full max-w-sm">
      {/* Card de trás, inclinado, para dar profundidade. */}
      <div className="absolute inset-x-6 -top-5 h-full rotate-3 rounded-xl border border-border-secondary bg-background-primary/70 shadow-md" />

      <div className="relative flex flex-col gap-6 rounded-xl border border-border-secondary bg-background-primary p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>SZ</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-label-medium text-text-primary">
              Projeto Compass
            </span>
            <span className="text-body-small text-text-secondary">
              Atualizado agora
            </span>
          </div>
          <Tag color="success">Ativo</Tag>
        </div>

        {/* w-full: sem ela, a barra fica com os 240px do Figma. */}
        <ProgressBar
          value={72}
          labelLeft="Progresso"
          labelRight="72%"
          className="w-full"
        />

        <div className="flex flex-col gap-4 border-t border-border-secondary pt-5">
          <ToggleSwitch label="Notificações" defaultChecked />
          <ToggleSwitch label="Modo compacto" />
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" size="sm">
            Cancelar
          </Button>
          <Button size="sm">Salvar</Button>
        </div>
      </div>
    </div>
  )
}

/** Atalho para uma seção: o card inteiro é o link. */
function Shortcut({
  href,
  icon,
  title,
  description,
  external = false,
}: {
  href: string
  icon: IconSvgElement
  title: string
  description: ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className="flex flex-col gap-5 rounded-xl border border-border-secondary bg-background-primary p-6 transition-colors outline-none hover:border-border-accent-soft hover:bg-background-accent-soft/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-border-accent-strong focus-visible:outline-solid"
    >
      <span className="flex size-11 items-center justify-center rounded-lg bg-background-accent-soft text-icon-accent-standard">
        <HugeiconsIcon icon={icon} size={24} aria-hidden />
      </span>
      <span className="flex flex-col gap-1">
        <span className="flex items-center gap-2 text-heading-small text-text-primary">
          {title}
          {external && (
            <HugeiconsIcon
              icon={ExternalLinkIcon}
              size={20}
              aria-hidden
              className="text-icon-secondary"
            />
          )}
        </span>
        <span className="text-body-medium text-text-secondary">
          {description}
        </span>
      </span>
      {external && <span className="sr-only">(abre em uma nova aba)</span>}
    </a>
  )
}

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* O fundo ocupa toda a largura; o conteúdo segue a largura das outras
          páginas, alinhado aos atalhos. */}
      <section
        aria-labelledby="home-title"
        className="relative overflow-hidden bg-background-secondary"
        style={{ backgroundImage: heroBackground }}
      >
        <div className="mx-auto grid w-full max-w-[1120px] items-center gap-14 px-6 py-14 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="flex flex-col items-start gap-6">
            <img
              src={`${import.meta.env.BASE_URL}brand/s0l-logo-secondary.svg`}
              alt="Station Zero Lab"
              className="h-20 w-auto"
            />
            <h1
              id="home-title"
              className="text-heading-x-large text-text-primary md:text-[3.25rem] md:leading-[1.1]"
            >
              Boas-vindas ao S0L Design System
            </h1>
            <p className="max-w-[520px] text-body-large text-text-secondary">
              Fundamentos, componentes e diretrizes para construir interfaces
              consistentes e acessíveis, do Figma ao código.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                nativeButton={false}
                render={<a href="#/components/button" />}
              >
                Explorar componentes
                <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
              </Button>
              <Button
                variant="secondary"
                nativeButton={false}
                render={<a href="#/foundations/color" />}
              >
                Ver fundamentos
              </Button>
            </div>
          </div>
          <Preview />
        </div>
      </section>

      <section
        aria-label="Comece por aqui"
        className="mx-auto grid w-full max-w-[1120px] gap-6 px-6 py-12 md:grid-cols-3 md:px-12"
      >
        <Shortcut
          href="#/foundations/color"
          icon={PaintBoardIcon}
          title="Foundations"
          description="Cores, tipografia, espaçamento, bordas, sombras e breakpoints: a base visual de tudo."
        />
        <Shortcut
          href="#/components/button"
          icon={DashboardSquare01Icon}
          title="Components"
          description={`${componentCount} componentes com regras de uso e acessibilidade.`}
        />
        <Shortcut
          href={STORYBOOK_URL}
          icon={BookOpen01Icon}
          title="Storybook"
          description="Todos os componentes em funcionamento, com props e código."
          external
        />
      </section>
    </div>
  )
}
