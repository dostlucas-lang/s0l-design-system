import type { ReactNode } from "react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

import { AnnotationNumber, Example } from "../layout/doc"
import {
  CommandKey,
  HoveredTooltip,
  NamedKeys,
  ShiftKey,
  TooltipKeys,
} from "./kbd-content"

// Conteúdo e Cor: itens pequenos, um por linha, com o número à esquerda.

function Items({ items }: { items: ReactNode[] }) {
  return (
    <div className="flex w-max flex-col gap-6">
      {items.map((item, i) => (
        // O número na altura da primeira linha (24px): a tecla ou a caixa do
        // Tooltip, com o Trigger embaixo.
        <div key={i} className="flex items-start gap-6">
          <AnnotationNumber number={i + 1} />
          <div className="flex min-h-6 items-center gap-3">{item}</div>
        </div>
      ))}
    </div>
  )
}

export function KbdContentExample() {
  return (
    <Example label="Conteúdos do Kbd: 1. Texto, as teclas Esc e K; 2. Icon Only, os símbolos de Command e Shift; 3. Kbd Group, Ctrl + K com o sinal de + entre as teclas e, ao lado, Ctrl e K sem o sinal">
      <Items
        items={[
          <>
            <Kbd>Esc</Kbd>
            <Kbd>K</Kbd>
          </>,
          <>
            <CommandKey />
            <ShiftKey />
          </>,
          <>
            <NamedKeys keys={["Ctrl", "K"]} />
            <KbdGroup showPlus={false}>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </>,
        ]}
      />
    </Example>
  )
}

/** O Inverse aparece no contexto mais comum dele, o Tooltip, que o aplica. */
export function KbdColorExample() {
  return (
    <Example label="Cores do Kbd: 1. Default, a tecla Esc com fundo cinza-claro, borda sutil e texto escuro; 2. Inverse, a tecla Esc com fundo escuro, borda sutil e texto claro, dentro do Tooltip Fechar, aberto sobre um botão com o ícone de X em hover, com a mão em cima">
      <Items
        items={[
          <Kbd>Esc</Kbd>,
          // -mt-1: a caixa do Tooltip (32px) centrada no número (24px).
          <span className="-mt-1 flex">
            <HoveredTooltip
              icon={Cancel01Icon}
              label="Fechar"
              tip={
                <TooltipKeys label="Fechar">
                  <Kbd>Esc</Kbd>
                </TooltipKeys>
              }
            />
          </span>,
        ]}
      />
    </Example>
  )
}
