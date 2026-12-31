import type { ReactNode } from "react"

import { Avatar, AvatarImage } from "@/components/ui/avatar"

import { AnnotationNumber, Example } from "../layout/doc"
import { StaticToast } from "../layout/static-toast"
import { avatarPhoto } from "./avatar-photo"

// Cor (`type`) e Decoração (`data.avatar`, `data.image`) do Toast: no board,
// um tópico só, "Estilo" (node 427:51092, IB). Os Toasts são largos, então os
// números ficam em cima. Accent e Loading não estão nos boards.

/** A imagem das stories (public/storybook), com o caminho base do site. */
const image = `${import.meta.env.BASE_URL}storybook/table-image.jpg`

function Numbered({
  number,
  children,
}: {
  number: number
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6">
      <AnnotationNumber number={number} />
      {children}
    </div>
  )
}

export function ToastColorExample() {
  return (
    <Example label="Cores do Toast: 1. Neutral, sem faixa e com o ícone branco: O envio do documento está demorando mais do que o esperado; 2. Accent: Os relatórios agora têm modo de apresentação; 3. Info: O envio do documento pode demorar alguns minutos; 4. Success: Documento enviado com sucesso; 5. Warning: Alguns anexos estavam corrompidos e não foram salvos; 6. Danger: Ocorreu um erro ao enviar o documento, com a ação Tentar novamente; 7. Loading, com um Spinner no lugar do ícone: Enviando o documento">
      <div className="flex flex-col gap-10">
        <Numbered number={1}>
          <StaticToast>
            O envio do documento está demorando mais do que o esperado.
          </StaticToast>
        </Numbered>
        <Numbered number={2}>
          <StaticToast color="accent">
            Os relatórios agora têm modo de apresentação.
          </StaticToast>
        </Numbered>
        <Numbered number={3}>
          <StaticToast color="info">
            O envio do documento pode demorar alguns minutos.
          </StaticToast>
        </Numbered>
        <Numbered number={4}>
          <StaticToast color="success">
            Documento enviado com sucesso.
          </StaticToast>
        </Numbered>
        <Numbered number={5}>
          <StaticToast color="warning">
            Alguns anexos estavam corrompidos e não foram salvos.
          </StaticToast>
        </Numbered>
        <Numbered number={6}>
          <StaticToast color="danger" actions={["Tentar novamente"]}>
            Ocorreu um erro ao enviar o documento.
          </StaticToast>
        </Numbered>
        <Numbered number={7}>
          <StaticToast color="loading">Enviando o documento…</StaticToast>
        </Numbered>
      </div>
    </Example>
  )
}

export function ToastDecorationExample() {
  return (
    <Example label="Decorações do Toast: 1. Icon: Documento enviado com sucesso, com o ícone de sucesso; 2. Avatar: Tiago Oliveira solicitou sua assinatura em um documento, com a foto da pessoa; 3. Image: Nova foto adicionada ao álbum, com a foto na lateral esquerda e a ação Ver foto">
      <div className="flex flex-col gap-10">
        <Numbered number={1}>
          <StaticToast color="success">
            Documento enviado com sucesso.
          </StaticToast>
        </Numbered>
        <Numbered number={2}>
          <StaticToast
            avatar={
              <Avatar size="sm">
                <AvatarImage src={avatarPhoto} alt="" />
              </Avatar>
            }
          >
            Tiago Oliveira solicitou sua assinatura em um documento.
          </StaticToast>
        </Numbered>
        <Numbered number={3}>
          {/* "Update disponível", com "Atualizar", no board: aqui, o texto
              combina com a foto. */}
          <StaticToast image={image} actions={["Ver foto"]}>
            Nova foto adicionada ao álbum.
          </StaticToast>
        </Numbered>
      </div>
    </Example>
  )
}
