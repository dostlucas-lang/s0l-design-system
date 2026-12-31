import {
  InputPassword,
  type InputPasswordProps,
} from "@/components/ui/input-password"
import { cn } from "@/lib/utils"

// Conteúdo comum dos exemplos do Input Password. A label, o valor e a regra da
// senha vieram dos exemplos de senha da página do Input Text (board da BMP).

export const LABEL = "Senha"
export const VALUE = "senhasegura123"
export const PLACEHOLDER = "Digite sua senha"
export const RULE =
  "A senha deve ter pelo menos 8 caracteres, incluindo uma letra maiúscula e um número."

/** O Input Password "Senha", preenchido, com 280px. */
export function Field({ className, ...props }: InputPasswordProps) {
  return (
    <InputPassword
      label={LABEL}
      placeholder={PLACEHOLDER}
      defaultValue={VALUE}
      className={cn("w-70", className)}
      {...props}
    />
  )
}
