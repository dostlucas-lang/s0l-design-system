import type { ComponentProps } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { AnnotationNumber, Example } from "../layout/doc"
import { useForcedStates } from "../layout/forced-states"

// Estados do Accordion: Default e Hover numerados (como no texto). Cada
// estado mostra o item recolhido (Collapsed) e, logo abaixo, o mesmo item
// expandido (Expanded). Accordion real no estilo padrão (Divider), com uma
// pergunta de uma central de ajuda.

const value = "entrega"

/** Um Accordion de um item só. `open` começa expandido. */
function DeliveryAccordion({
  open = false,
  ...itemProps
}: { open?: boolean } & Omit<
  ComponentProps<typeof AccordionItem>,
  "value" | "children"
>) {
  return (
    <Accordion defaultValue={open ? [value] : []} className="w-full">
      <AccordionItem value={value} {...itemProps}>
        <AccordionTrigger>Prazos de entrega</AccordionTrigger>
        <AccordionContent>
          Pedidos chegam em até 5 dias úteis nas capitais e em até 10 dias úteis
          nas demais cidades.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

/**
 * Um estado numerado: o item recolhido e, logo abaixo, o expandido.
 * `collapsedOnly` mostra só o recolhido.
 */
function StateGroup({
  number,
  collapsedOnly = false,
  ...itemProps
}: { number: number; collapsedOnly?: boolean } & Omit<
  ComponentProps<typeof AccordionItem>,
  "value" | "children"
>) {
  return (
    <>
      {/* mt-5: o número no meio do header recolhido (64px). */}
      <AnnotationNumber number={number} className="mt-5 self-start" />
      <div className="flex flex-col gap-4">
        <DeliveryAccordion {...itemProps} />
        {!collapsedOnly && <DeliveryAccordion open {...itemProps} />}
      </div>
    </>
  )
}

export function AccordionStatesExample() {
  useForcedStates()
  return (
    <Example label="Estados do Accordion, com o item Prazos de entrega recolhido e, logo abaixo, expandido com o texto do prazo: 1. Default; 2. Hover, com o fundo do item destacado; 3. Disabled, só recolhido, com o item apagado">
      <div className="grid w-80 grid-cols-[14px_1fr] gap-x-5 gap-y-10">
        <StateGroup number={1} />
        <StateGroup number={2} data-force-hover="" />
        {/* Só recolhido: o componente apaga apenas o header, e o corpo
            expandido ficaria com a opacidade normal. */}
        <StateGroup number={3} disabled collapsedOnly />
      </div>
    </Example>
  )
}

// Estilo ------------------------------------------------------------------

const questions = [
  "Prazos de entrega",
  "Trocas e devoluções",
  "Formas de pagamento",
]

/** As mesmas perguntas, recolhidas, no estilo da variante. */
function QuestionsAccordion({
  variant,
}: {
  variant: ComponentProps<typeof Accordion>["variant"]
}) {
  return (
    <Accordion variant={variant} className="w-full">
      {questions.map((question) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent />
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function AccordionStyleExample() {
  return (
    <Example label="Estilos do Accordion, com as perguntas Prazos de entrega, Trocas e devoluções e Formas de pagamento: 1. Divider, itens separados por linhas; 2. Container, cada item numa caixa com borda e uma faixa colorida à esquerda">
      <div className="grid w-80 grid-cols-[14px_1fr] gap-x-5 gap-y-10">
        {/* mt-5: o número no meio do header do primeiro item (64px). */}
        <AnnotationNumber number={1} className="mt-5 self-start" />
        <QuestionsAccordion variant="divider" />
        <AnnotationNumber number={2} className="mt-5 self-start" />
        <QuestionsAccordion variant="container" />
      </div>
    </Example>
  )
}
