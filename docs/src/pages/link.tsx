import {
  BulletList,
  DocPage,
  DocRow,
  DocTopic,
  GuidanceLabel,
  TermList,
} from "../layout/doc"
import { LinkAnatomyExample } from "../examples/link-anatomy"
import {
  CompareCautionExample,
  CompareDoExample,
  ContentDoExample,
  ContentDontExample,
  IconsDoExample,
  IconsDontExample,
  OverflowDoExample,
  OverflowDontExample,
} from "../examples/link-guidelines"
import {
  LinkSizesExample,
  LinkStatesExample,
  LinkStyleExample,
} from "../examples/link-variants"
import { LinkAccessibility } from "./link-accessibility"

// Textos de dois boards da BMP: "Documentações DS IB (Rascunho)", seção Doc.
// Link (node 74:35932), a fonte principal, e "Documentações DS APP
// (Rascunho)" (mesmo node), sintetizados e aprovados. Diferenças da fonte:
// - Intro: o Alert "Use o painel de variações deste card…" saiu (é uma
//   instrução do Figma). Ponto final na descrição.
// - Estados: o Hover é do IB e do componente (o APP não tem).
// - "Estilos" virou Estilo, como no Button. "Brand" é a cor Accent (o nome
//   da prop). O Inverse vem do APP.
// - Transbordo: o componente nunca quebrava linha; a quebra foi levada ao
//   componente (aprovado). "tooltip" virou Tooltip. O Não fazer ganhou a
//   regra do ícone com quebra de linha, enviada pela pessoa.
// - Conteúdo e escrita: o Não fazer no imperativo ("Não usar" → "Não use").
// - Em todo o texto: maiúscula depois dos dois-pontos, ponto final e "ex.:".

export function LinkPage() {
  return (
    <DocPage
      title="Link"
      description="Serve para navegar para outra página, acessar recursos ou desencadear ações."
      storyTitle="Components/Link"
      accessibility={<LinkAccessibility />}
    >
      <DocTopic title="Anatomia">
        <DocRow example={<LinkAnatomyExample />}>
          <TermList
            items={[
              {
                term: "Label",
                description: "Texto clicável que descreve o destino ou ação.",
              },
              {
                term: "Icon Left (opcional)",
                description:
                  "Ícone antes do texto, usado para reforço semântico.",
              },
              {
                term: "Icon Right (opcional)",
                description:
                  "Ícone após o texto, geralmente usado para indicar direção ou tipo de ação (ex.: abrir, navegar, externo).",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estados">
        <DocRow example={<LinkStatesExample />}>
          <TermList
            items={[
              {
                term: "Default",
                description: "Estado padrão, disponível para interação.",
              },
              {
                term: "Hover",
                description: "Indica interatividade ao passar o cursor.",
              },
              {
                term: "Focus",
                description: "Indica foco para navegação por teclado.",
              },
              { term: "Disabled", description: "Indisponível para interação." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Estilo">
        <DocRow example={<LinkStyleExample />}>
          <TermList
            items={[
              {
                term: "Neutral",
                description: "Links secundários ou de baixo destaque.",
              },
              {
                term: "Accent",
                description: "Ação principal de navegação dentro do contexto.",
              },
              {
                term: "Danger",
                description:
                  "Inicia uma ação destrutiva, que só acontece depois de confirmada em um Modal.",
              },
              {
                term: "Inverse",
                description: "Use sobre fundo escuro ou colorido.",
              },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Tamanhos">
        <DocRow example={<LinkSizesExample />}>
          <TermList
            items={[
              { term: "Small", description: "Interfaces densas ou listas." },
              { term: "Medium", description: "Padrão (recomendado)." },
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Uso de ícones">
        <DocRow example={<IconsDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use ícones para reforçar significado (ex.: seta → navegação).",
              "Use ícone à direita para indicar direção ou ação externa.",
              "Use ícone à esquerda para contexto (ex.: arquivo, download).",
            ]}
          />
        </DocRow>
        <DocRow example={<IconsDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use ícones decorativos sem função.",
              "Não use ícones que conflitam com o significado do link.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Transbordo">
        <DocRow example={<OverflowDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Permita quebra de linha quando necessário.",
              "Use truncagem apenas em layouts restritos (com Tooltip).",
            ]}
          />
        </DocRow>
        <DocRow example={<OverflowDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não corte o texto sem alternativa de leitura.",
              "Não force o link a ocupar uma única linha quando comprometer legibilidade.",
              // Regra enviada pela pessoa (não está nos boards).
              "Não use ícone quando o link apresentar quebra de linha.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Conteúdo e escrita">
        <DocRow example={<ContentDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              "Use textos claros e objetivos.",
              "Indique o destino ou ação (ex.: “Ver detalhes”, “Baixar contrato”).",
              "Prefira verbos no infinitivo.",
            ]}
          />
        </DocRow>
        <DocRow example={<ContentDontExample />}>
          <GuidanceLabel kind="dont" />
          <BulletList
            items={[
              "Não use “clique aqui” ou textos genéricos.",
              "Não use labels ambíguas.",
              "Não use textos muito longos.",
            ]}
          />
        </DocRow>
      </DocTopic>

      <DocTopic title="Link ou Button?">
        <DocRow example={<CompareDoExample />}>
          <GuidanceLabel kind="do" />
          <BulletList
            items={[
              <>
                Use <strong>Button</strong> quando a ação tem maior impacto na
                interface ou envolve mudança de estado (ex.: salvar, enviar,
                confirmar).
              </>,
              <>
                Use <strong>Link</strong> para ações de navegação entre páginas
                ou contextos, ações de baixa prioridade e/ou que estão inseridas
                em conteúdo textual.
              </>,
            ]}
          />
        </DocRow>
        <DocRow example={<CompareCautionExample />}>
          <GuidanceLabel kind="caution" />
          <BulletList
            items={[
              "Em caráter de exceção, você pode usar o Link para ações que não envolvem navegação, apenas quando a ação for leve, reversível e de baixo impacto.",
            ]}
          />
        </DocRow>
      </DocTopic>
    </DocPage>
  )
}
