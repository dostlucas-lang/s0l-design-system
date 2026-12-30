import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { AnnotationLabel, AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"
import { DemoTabs, sections } from "./tabs-content"

// Estados e Nível das Tabs. Figma: Documentações DS IB (Rascunho), nodes
// 427:46869 e 427:46956. O board do APP tem só três estados no exemplo
// (Default, Focus e Disabled), com cinco no texto. Os títulos das colunas, que os
// boards não têm, são um pedido da pessoa.

const states = [
  { status: "Default" },
  { status: "Hover", props: { "data-force-hover": "" } },
  { status: "Active", active: true },
  { status: "Focus", props: { "data-force-focus": "" } },
  { status: "Disabled", props: { disabled: true } },
]

export function TabsStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados da aba Arquivos, nas colunas Primary, à esquerda, e Secondary, à direita: 1. Default, texto cinza; 2. Hover, com fundo; 3. Active, texto na cor de destaque, com uma linha embaixo no Primary e um fundo claro no Secondary; 4. Focus, com um contorno; 5. Disabled, texto apagado">
      <div className="inline-grid grid-cols-[14px_auto_auto] items-center gap-6">
        <span />
        <AnnotationLabel>Primary</AnnotationLabel>
        <AnnotationLabel>Secondary</AnnotationLabel>
        {states.map(({ status, active, props }, i) => (
          <div key={status} className="contents">
            <AnnotationNumber number={i + 1} />
            {(["primary", "secondary"] as const).map((level) => (
              <Tabs key={level} value={active ? "tab" : null}>
                <TabsList level={level}>
                  <TabsTrigger value="tab" {...props}>
                    Arquivos
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            ))}
          </div>
        ))}
      </div>
    </Example>
  )
}

export function TabsLevelExample() {
  return (
    <Example label="Níveis das Tabs, com as abas Resumo, ativa, Arquivos e Atividade: 1. Primary, com uma linha embaixo das abas e outra, mais grossa, na ativa; 2. Secondary, abas menores, sem linha, com um fundo claro na ativa">
      <div className="flex flex-col gap-10">
        {(["primary", "secondary"] as const).map((level, i) => (
          <div key={level} className="flex flex-col gap-6">
            <AnnotationNumber number={i + 1} />
            <DemoTabs tabs={sections} level={level} />
          </div>
        ))}
      </div>
    </Example>
  )
}
