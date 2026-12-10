import { useEffect, useSyncExternalStore } from "react"

import { MobileNav, Sidebar } from "./layout/sidebar"
import { HomePage } from "./pages/home"
import { defaultPath, findPage } from "./nav"

// Rotas por hash (#/components/button): o site funciona como arquivo estático,
// sem configuração de servidor.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

function getPath() {
  return window.location.hash.replace(/^#/, "") || defaultPath
}

function useHashPath() {
  return useSyncExternalStore(subscribe, getPath)
}

export function App() {
  const path = useHashPath()
  const isHome = path === defaultPath
  const match = findPage(path)
  const Page = isHome ? HomePage : match?.item.page

  useEffect(() => {
    document.title = match
      ? `${match.item.label} · S0L Design System`
      : "S0L Design System"
    document.getElementById("main")?.scrollTo({ top: 0 })
  }, [match])

  return (
    // Telas menores: barra do topo e o conteúdo embaixo. Telas largas: o menu
    // em coluna à esquerda (a barra do topo some).
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] bg-background-primary text-text-primary lg:grid-cols-[260px_minmax(0,1fr)] lg:grid-rows-1">
      <MobileNav currentPath={path} />
      <Sidebar currentPath={path} />
      {/* relative: os elementos absolutos do conteúdo (como os textos
          sr-only) ficam presos à área que rola, e não à página, que senão
          ganha uma segunda barra de rolagem. */}
      <main id="main" className="relative min-h-0 overflow-y-auto">
        {Page ? (
          <Page />
        ) : (
          <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-6 py-12 md:px-12">
            <h1 className="text-heading-x-large text-text-primary">
              {match?.item.label ?? "Página não encontrada"}
            </h1>
            <p className="text-body-large text-text-secondary">
              {match
                ? "Documentação em construção."
                : "Escolha um item no menu ao lado."}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
