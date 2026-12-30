import { AnatomyCallouts, type Callout } from "../layout/anatomy-callouts"
import { bySelector } from "../layout/anatomy-pointer"
import { Example } from "../layout/doc"
import { StaticTooltip } from "../layout/schematic"
import { InfoTrigger } from "./tooltip-content"

// Figma: Anatomia do Tooltip (IB node 428:54134, APP 2181:1042). Montada como
// no APP: no IB, o 3 (Pointer) aponta para o texto ao lado do ícone.

const callouts: Callout[] = [
  { number: 1, kind: "top", target: bySelector("[data-part=tooltip]") },
  { number: 2, kind: "start", target: bySelector("[data-part=label]") },
  {
    number: 3,
    kind: "start",
    target: bySelector("[data-part=tooltip-pointer]"),
  },
  { number: 4, kind: "start", target: bySelector("[data-part=trigger]") },
]

export function TooltipAnatomyExample() {
  return (
    <Example label="Anatomia do Tooltip: 1. Container, a caixa escura; 2. Label, o texto dentro dela; 3. Pointer, o triângulo que sai da borda de baixo; 4. Trigger, o ícone de informação logo abaixo">
      <AnatomyCallouts
        callouts={callouts}
        startColumn
        className="w-max pt-13 pl-12"
      >
        <div className="flex w-60 justify-center pt-20">
          <StaticTooltip
            label={
              <span data-part="label">
                Uma cópia dos seus arquivos é salva todos os dias e fica
                disponível por 30 dias.
              </span>
            }
          >
            <InfoTrigger />
          </StaticTooltip>
        </div>
      </AnatomyCallouts>
    </Example>
  )
}
