// Conteúdo comum dos exemplos do Toggle Switch. Conteúdo genérico, no lugar
// dos termos bancários dos boards:
// - "Tarifa XPTO" (o valor bloqueado até o protesto) → "Backup automático"
//   (nos Estados e na Posição da label, "Modo escuro", mais curto);
// - "Tipo de boleto" (Código de barras, QR Code) → "Notificações" (Novas
//   mensagens, Atualizações);
// - "Criar Pix recorrente" / "Pagar no vencimento" → "Receber notificações".
// As "Mensagem via…" são as dos boards.

export const messages = [
  "Mensagem via e-mail",
  "Mensagem via SMS",
  "Mensagem via WhatsApp",
]

export const backup = {
  label: "Backup automático",
  description:
    "Uma cópia dos seus arquivos será salva todos os dias e ficará disponível para recuperação por 30 dias.",
}

/** Label curta: a grade de Estados cabe no box sem redução. */
export const SHORT_LABEL = "Modo escuro"

export const NOTIFICATIONS = "Notificações"
export const notifications = ["Novas mensagens", "Atualizações"]
