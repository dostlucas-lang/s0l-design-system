import { Alert, AlertAction } from "@/components/ui/alert"

import { AnnotationNumber, Example } from "../layout/doc"

// Estilo (prop `color`) e Direção (prop `direction`) do Alert, com o
// componente real em 320px e mensagens plausíveis de um sistema de gestão.

// Estilo ------------------------------------------------------------------

export function AlertStyleExample() {
  return (
    <Example label="Cores do Alert: 1. Brand, Novidade: relatórios em PDF; 2. Info, os dados são atualizados a cada 15 minutos; 3. Success, pagamento confirmado; 4. Warning, seu plano vence em 3 dias; 5. Danger, não foi possível salvar as alterações">
      <div className="grid w-[354px] grid-cols-[14px_1fr] items-center gap-x-5 gap-y-6">
        <AnnotationNumber number={1} />
        <Alert color="brand" title="Novidade">
          Relatórios em PDF.
        </Alert>
        <AnnotationNumber number={2} />
        <Alert color="info">Os dados são atualizados a cada 15 minutos.</Alert>
        <AnnotationNumber number={3} />
        <Alert color="success">Pagamento confirmado.</Alert>
        <AnnotationNumber number={4} />
        <Alert color="warning">Seu plano vence em 3 dias.</Alert>
        <AnnotationNumber number={5} />
        <Alert color="danger">Não foi possível salvar as alterações.</Alert>
      </div>
    </Example>
  )
}

// Direção -----------------------------------------------------------------

function RenewAlert({ direction }: { direction: "inline" | "stacked" }) {
  return (
    <Alert
      color="warning"
      direction={direction}
      actions={<AlertAction>Renovar</AlertAction>}
      dismissible
    >
      Plano vence amanhã.
    </Alert>
  )
}

export function AlertDirectionExample() {
  return (
    <Example label="Direções do Alert, com o aviso Plano vence amanhã, a ação Renovar e o botão Fechar: 1. Inline, com o texto e a ação na mesma linha; 2. Stacked, com a ação abaixo do texto">
      <div className="grid w-[354px] grid-cols-[14px_1fr] items-center gap-x-5 gap-y-10">
        <AnnotationNumber number={1} />
        <RenewAlert direction="inline" />
        <AnnotationNumber number={2} />
        <RenewAlert direction="stacked" />
      </div>
    </Example>
  )
}
