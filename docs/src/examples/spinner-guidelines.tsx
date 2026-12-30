import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Tag } from "@/components/ui/tag"

import { Example, Scenario } from "../layout/doc"
import { SpinnerProgressDemo } from "./spinner-progress-demo"

// Regras de uso do Spinner. Figma: Documentações DS IB (Rascunho), node
// 486:387, e Documentações DS APP (Rascunho), node 2218:20888. As comparações
// com o Skeleton e a Progress Bar usam os exemplos das páginas deles.

// Carregamento indeterminado (nodes 502:18057 e 2219:29947) -------------------
// Os boards desenham os quadros da animação lado a lado; aqui é um Spinner só,
// animado pelo próprio componente.

export function IndeterminateDoExample() {
  return (
    <Example kind="do" label="Um Spinner animado, sem texto nem porcentagem">
      <Spinner size={40} />
    </Example>
  )
}

export function IndeterminateDontExample() {
  return (
    <Example
      kind="dont"
      label="Um Spinner animado com uma porcentagem embaixo, que avança de 25% a 100%"
    >
      <SpinnerProgressDemo />
    </Example>
  )
}

// Uso em componentes (node 502:18087) ----------------------------------------
// O board mostra só o Button; a Tag, que o texto também cita, foi acrescentada.
// No Fazer, o Button já põe o Spinner na cor do ícone (`loading`); na Tag, que
// não tem Loading, o Spinner vai no `icon` e segue a cor dela (`text-current`).
// No Não fazer, os dois ficam com a cor padrão do Spinner (Icon/Primary): na
// Tag, basta não ajustar; no Button, que ajusta sozinho, ela volta por classe.

export function InComponentsDoExample() {
  return (
    <Example
      kind="do"
      label="Spinner dentro de componentes de fundo forte, na mesma cor clara do texto. Button: Carregando. Tag: Processando"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Button">
          <Button loading className="self-start">
            Carregando…
          </Button>
        </Scenario>
        <Scenario title="Tag">
          <Tag
            color="accent"
            emphasis="strong"
            icon={<Spinner size={16} className="text-current" />}
          >
            Processando
          </Tag>
        </Scenario>
      </div>
    </Example>
  )
}

export function InComponentsDontExample() {
  return (
    <Example
      kind="dont"
      label="Spinner escuro, com pouco contraste, dentro de componentes de fundo forte com texto claro. Button: Carregando. Tag: Processando"
    >
      <div className="flex flex-col gap-10">
        <Scenario title="Button">
          <Button loading className="self-start [&_svg]:text-icon-primary">
            Carregando…
          </Button>
        </Scenario>
        <Scenario title="Tag">
          <Tag color="accent" emphasis="strong" icon={<Spinner size={16} />}>
            Processando
          </Tag>
        </Scenario>
      </div>
    </Example>
  )
}
