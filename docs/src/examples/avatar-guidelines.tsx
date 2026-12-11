import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { AnnotationLabel, Example } from "../layout/doc"
import { avatarPhoto } from "./avatar-photo"

// Exemplos de "Fazer" / "Não fazer" do Avatar, com o componente real. Sem
// board de documentação do Avatar no Figma ainda: medidas do componente.

// Proporções da foto ------------------------------------------------------

/** Um avatar com a legenda roxa em cima. */
function LabeledAvatar({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <AnnotationLabel>{label}</AnnotationLabel>
      {children}
    </div>
  )
}

export function PhotoProportionDoExample() {
  return (
    <Example
      kind="do"
      label="Avatar X-Large com a foto de um homem, recortada no círculo sem distorção, com o rosto centralizado"
    >
      <Avatar size="xl">
        <AvatarImage src={avatarPhoto} alt="" />
      </Avatar>
    </Example>
  )
}

export function PhotoProportionDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois avatares X-Large com a mesma foto. Distorcida: a foto esticada na horizontal para preencher o círculo. Cortada incorretamente: a foto ampliada, mostrando só o queixo e a camiseta"
    >
      <div className="flex items-end gap-10">
        <LabeledAvatar label="Distorcida">
          {/* A foto é renderizada 50% mais larga que o círculo e esticada
              (object-fill), como uma foto deformada para caber. */}
          <Avatar size="xl" className="overflow-hidden">
            <AvatarImage
              src={avatarPhoto}
              alt=""
              className="relative -left-1/4 w-[150%] max-w-none shrink-0 rounded-none object-fill"
            />
          </Avatar>
        </LabeledAvatar>
        <LabeledAvatar label="Cortada incorretamente">
          <Avatar size="xl" className="overflow-hidden">
            <AvatarImage
              src={avatarPhoto}
              alt=""
              className="origin-bottom scale-[2.2] rounded-none"
            />
          </Avatar>
        </LabeledAvatar>
      </div>
    </Example>
  )
}

// Iniciais ----------------------------------------------------------------

/** Uma pessoa numa lista: o avatar e o nome completo ao lado. */
function Person({ name, avatar }: { name: string; avatar: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      {avatar}
      <p className="text-body-medium text-text-primary">{name}</p>
    </div>
  )
}

export function InitialsDoExample() {
  return (
    <Example
      kind="do"
      label="Duas pessoas sem foto, com o avatar e o nome ao lado: RC, de Rafael Almeida Costa, e AS, de Ana Beatriz Souza, com as iniciais do nome e do último sobrenome"
    >
      <div className="flex w-60 flex-col gap-4">
        <Person
          name="Rafael Almeida Costa"
          avatar={
            <Avatar>
              <AvatarFallback>RC</AvatarFallback>
            </Avatar>
          }
        />
        <Person
          name="Ana Beatriz Souza"
          avatar={
            <Avatar color="blue">
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
          }
        />
      </div>
    </Example>
  )
}

export function InitialsDontExample() {
  return (
    <Example
      kind="dont"
      label="As mesmas duas pessoas sem foto: Rafael Almeida Costa com o avatar vazio, só o círculo colorido, e Ana Beatriz Souza com as iniciais AB, do nome e do segundo nome"
    >
      <div className="flex w-60 flex-col gap-4">
        <Person
          name="Rafael Almeida Costa"
          avatar={
            <Avatar>
              <AvatarFallback />
            </Avatar>
          }
        />
        <Person
          name="Ana Beatriz Souza"
          avatar={
            <Avatar color="blue">
              <AvatarFallback>AB</AvatarFallback>
            </Avatar>
          }
        />
      </div>
    </Example>
  )
}
