import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { KbdAnatomyExample } from "../examples/kbd-anatomy"
import {
  CombinationDoExample,
  CombinationDontExample,
  ContextDoExample,
  ContextDontExample,
  KbdOrTagDoExample,
  KbdOrTagDontExample,
  KeyNameDoExample,
  KeyNameDontExample,
} from "../examples/kbd-guidelines"
import { KbdColorExample, KbdContentExample } from "../examples/kbd-variants"
import { KbdAccessibility } from "./kbd-accessibility"

// Página sem board de referência no Figma: os textos foram escritos do zero,
// por boas práticas de mercado e pelas convenções das outras páginas, e
// aprovados pela pessoa. A descrição é a da story, e a Anatomia, o Conteúdo e
// a Cor seguem o componente e o Kbd do Figma. O Plus, o "com ou sem o sinal de
// +" do Kbd Group e o Default (antes Neutral) entraram com a revisão do Kbd no
// Figma (Show Plus e Inverse).

export function KbdPage() {
  return (
    <DocPage
      title="Kbd"
      description="Serve para representar teclas ou atalhos de teclado, facilitando a identificação dos comandos disponíveis na interface."
      storyTitle="Components/Kbd"
      accessibility={<KbdAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<KbdAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Container",
                description: "Área que representa a tecla.",
              },
              { term: "Label", description: "Nome da tecla." },
              {
                term: "Icon",
                description: "Símbolo da tecla, no lugar da Label.",
              },
              {
                term: "Plus (opcional)",
                description: "Sinal de + entre as teclas de uma combinação.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Conteúdo">
        <DocRow example={<KbdContentExample />}>
          <TermList
            items={[
              {
                term: "Texto",
                description: "Nome ou caractere da tecla, como Esc ou K.",
              },
              {
                term: "Icon Only",
                description: "Símbolo da tecla, como ⌘ ou ⇧.",
              },
              {
                term: "Kbd Group",
                description:
                  "Teclas de uma mesma combinação, com ou sem o sinal de + entre elas.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Cor">
        <DocRow example={<KbdColorExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Cor padrão, para fundos claros.",
              },
              {
                term: "Inverse",
                description:
                  "Para fundos escuros. Aplicada automaticamente dentro do Tooltip.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Nome das teclas">
        <DocRow example={<KeyNameDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use o nome ou o símbolo que aparece no teclado.",
              "Mantenha o mesmo formato para a mesma tecla em toda a interface.",
            ]}
          />
        </DocRow>
        <DocRow example={<KeyNameDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não escreva a ação no lugar da tecla.",
              "Não misture nome e símbolo para a mesma tecla.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Combinação de teclas">
        <DocRow example={<CombinationDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use um Kbd para cada tecla da combinação.",
              "Apresente as teclas na ordem em que são pressionadas, com as modificadoras primeiro (ex.: Ctrl + K).",
            ]}
          />
        </DocRow>
        <DocRow example={<CombinationDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não coloque a combinação inteira num Kbd só.",
              "Não comece pela tecla de caractere.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Contexto de uso">
        <DocRow example={<ContextDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Apresente o atalho junto da ação que ele executa, como no Tooltip ou no Dropdown.",
            ]}
          />
        </DocRow>
        <DocRow example={<ContextDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não apresente o atalho sem dizer qual ação ele executa.",
              "Não use o Kbd como botão: ele não é clicável.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Kbd ou Tag?">
        <DocRow example={<KbdOrTagDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                <strong>Kbd:</strong> Use para teclas e atalhos de teclado.
              </>,
              <>
                <strong>Tag:</strong> Use para status, categorias e
                classificações.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<KbdOrTagDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use o Kbd para status ou categorias.",
              "Não use a Tag para representar teclas.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
