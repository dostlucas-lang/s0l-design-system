import { AnnotationNumber, Example } from "../layout/doc"

// Exemplos das regras de uso de Tipografia.

export function TypographyFamiliesExample() {
  const families = [
    { name: "Barlow", className: "font-primary" },
    { name: "Inter", className: "font-secondary" },
  ]
  return (
    <Example label="As duas famílias: 1. Barlow e 2. Inter, cada uma com o alfabeto e os números">
      <div className="flex w-80 flex-col gap-8">
        {families.map(({ name, className }, index) => (
          <div key={name} className="flex gap-2">
            <AnnotationNumber number={index + 1} />
            <div className={`${className} flex flex-col gap-1`}>
              <span className="text-heading-x-large">{name}</span>
              <span className="text-body-medium text-text-secondary">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz
                <br />
                0123456789
              </span>
            </div>
          </div>
        ))}
      </div>
    </Example>
  )
}

export function TypographyGroupsExample() {
  return (
    <Example label="Um painel de projeto: 1. o título em Heading, 2. a descrição em Body e 3. os nomes dos dados em Label">
      <div className="flex w-90 flex-col gap-4 rounded-md border border-border-secondary bg-background-primary p-6">
        <div className="flex gap-2">
          <AnnotationNumber number={1} className="leading-6" />
          <span className="text-heading-small">Site institucional</span>
        </div>
        <div className="flex gap-2">
          <AnnotationNumber number={2} />
          <p className="text-body-medium text-text-secondary">
            Nova versão do site, com foco em quem acessa pelo celular.
          </p>
        </div>
        <div className="flex gap-2 border-t border-border-secondary pt-4">
          <AnnotationNumber number={3} className="text-body-small" />
          <div className="flex gap-10">
            {[
              ["Responsável", "Marketing"],
              ["Prazo", "12 de março"],
            ].map(([label, value]) => (
              <span key={label} className="flex flex-col">
                <span className="text-label-small">{label}</span>
                <span className="text-body-small text-text-secondary">
                  {value}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Example>
  )
}

function Article({
  title,
  section,
  text,
}: {
  title: string
  section: string
  text: string
}) {
  return (
    <div className="flex w-80 flex-col gap-4 rounded-md border border-border-secondary bg-background-primary p-6">
      <span className={title}>Configurações</span>
      <div className="flex flex-col gap-1">
        <span className={section}>Notificações</span>
        <p className={text}>
          Escolha quais avisos chegam por e-mail e quais aparecem só no
          aplicativo.
        </p>
      </div>
    </div>
  )
}

export function TypographyHierarchyDoExample() {
  return (
    <Example
      kind="do"
      label="Título da página em Heading Large, título da seção em Heading Small e texto em Body Medium"
    >
      <Article
        title="text-heading-large"
        section="text-heading-small"
        text="text-body-medium text-text-secondary"
      />
    </Example>
  )
}

export function TypographyHierarchyDontExample() {
  return (
    <Example
      kind="dont"
      label="Título da seção maior que o título da página, que fica sem destaque"
    >
      <Article
        title="text-heading-small"
        section="text-heading-large"
        text="text-body-medium text-text-secondary"
      />
    </Example>
  )
}

export function TypographyBodyDoExample() {
  return (
    <Example
      kind="do"
      label="Parágrafo em Body Medium, com o nome do campo acima em Label Small"
    >
      <div className="flex w-80 flex-col gap-1">
        <span className="text-label-small">Descrição</span>
        <p className="text-body-medium text-text-secondary">
          O relatório reúne os resultados do trimestre e compara cada equipe com
          o período anterior.
        </p>
      </div>
    </Example>
  )
}

export function TypographyBodyDontExample() {
  return (
    <Example
      kind="dont"
      label="Parágrafo inteiro em Label Medium, com o mesmo peso do nome do campo"
    >
      <div className="flex w-80 flex-col gap-1">
        <span className="text-label-medium">Descrição</span>
        <p className="text-label-medium">
          O relatório reúne os resultados do trimestre e compara cada equipe com
          o período anterior.
        </p>
      </div>
    </Example>
  )
}
