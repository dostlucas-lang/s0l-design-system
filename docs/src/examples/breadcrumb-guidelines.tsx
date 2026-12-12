import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"

import { HugeiconsIcon } from "@/components/ui/icon"
import { Link } from "@/components/ui/link"

import { Cursor } from "../layout/cursor"
import { Example } from "../layout/doc"
import { StaticTooltip, WidthMeasurement } from "../layout/schematic"

import { PageTitle, SmallScreen, Trail, currentPage } from "./breadcrumb-trail"

// Exemplos de "Fazer" / "Não fazer" do Breadcrumb. Figma: Documentações DS
// IB (Rascunho), seção Doc. Breadcrumb (node 61:45587). Breadcrumb real, com
// a trilha genérica de breadcrumb-trail.tsx no lugar da do board.
//
// O componente não limita a largura dos itens nem trunca o texto: os
// exemplos de transbordo aplicam a regra (200px e reticências) por classes,
// como quem usa o componente faria.

// Label -------------------------------------------------------------------

// Figma: nodes 450:2818 e 450:2821. A trilha e, 12px abaixo, o título da
// página. No board, "Ver detalhes" e "Ver detalhes dos pagadores".

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Breadcrumb Configurações, Usuários, Editar perfil e, abaixo, o título da página: Editar perfil, igual à página atual da trilha"
    >
      <div className="flex w-90 flex-col gap-3">
        <Trail />
        <PageTitle>{currentPage}</PageTitle>
      </div>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Breadcrumb Configurações, Usuários, Editar perfil e, abaixo, o título da página: Editar perfil do usuário, diferente da página atual da trilha"
    >
      <div className="flex w-90 flex-col gap-3">
        <Trail />
        <PageTitle>Editar perfil do usuário</PageTitle>
      </div>
    </Example>
  )
}

// Transbordo --------------------------------------------------------------

// Figma: nodes 450:2879 e 450:2882. No board, a página atual é
// "Acompanhamento de Operações de Crédito".
const longPage = "Preferências de notificações e privacidade"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Breadcrumb Configurações e a página atual Preferências de notificações e privacidade truncada com reticências em 200px, anotados com uma cota de 200 px embaixo. O ponteiro está sobre a página atual e um Tooltip acima mostra o texto completo"
    >
      {/* pt-[66px]: o Tooltip de duas linhas (50px) e os 16px até o item.
          w-max e a lista sem quebra: a trilha fica numa linha só e, sem
          espaço, o Example a reduz na proporção. */}
      <div className="w-max pt-[66px]">
        <Trail
          links={["Configurações"]}
          listClassName="flex-nowrap"
          pageClassName="max-w-50"
          page={
            <StaticTooltip label={longPage} className="min-w-0">
              <span className="relative flex min-w-0">
                <span className="truncate">{longPage}</span>
                <WidthMeasurement
                  label="200 px"
                  labelBelow
                  className="absolute top-full left-0 mt-1 w-50"
                />
                {/* A ponta do dedo sobre o texto, como no Figma. */}
                <Cursor className="absolute top-[5px] left-[94px]" />
              </span>
            </StaticTooltip>
          }
        />
        {/* O espaço da cota abaixo do item. */}
        <div className="h-10" />
      </div>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Breadcrumb Configurações e a página atual Preferências de notificações e privacidade quebrando em duas linhas, numa largura de 256px"
    >
      {/* Sem quebra da lista e com a altura livre, para o texto quebrar
          dentro do item, como no board. */}
      <Trail
        links={["Configurações"]}
        page={longPage}
        className="w-64"
        listClassName="flex-nowrap"
        pageClassName="h-auto"
      />
    </Example>
  )
}

// Hierarquia --------------------------------------------------------------

// Figma: nodes 450:2901 e 450:2904. No Não fazer, a trilha mostra as telas
// por onde a pessoa passou, não os níveis acima da página. No board,
// "Cobrança > Ver detalhes de pagadores > Ver detalhes de beneficiários".

export function HierarchyDoExample() {
  return (
    <Example
      kind="do"
      label="Breadcrumb com os níveis da página: Configurações, Usuários e a página atual Editar perfil"
    >
      <div className="w-90">
        <Trail />
      </div>
    </Example>
  )
}

export function HierarchyDontExample() {
  return (
    <Example
      kind="dont"
      label="Breadcrumb com o caminho percorrido pela pessoa: Início, Busca, Resultados e a página atual Editar perfil"
    >
      <div className="w-90">
        <Trail links={["Início", "Busca", "Resultados"]} />
      </div>
    </Example>
  )
}

// Responsividade ----------------------------------------------------------

// Figma: nodes 450:2919 e 450:2922. Telas de 360px com o fundo da página.
// No board, os títulos são "Contrato de prestação de serviços" e "Ver
// detalhes dos pagadores", e o Não fazer corta a trilha na borda da tela;
// aqui a trilha inteira cabe com truncagens excessivas, que é a segunda
// regra do bloco.

export function ResponsiveDoExample() {
  return (
    <Example
      kind="do"
      label="Tela de celular com o Link Voltar, com uma seta para a esquerda, e, abaixo, o título da página Editar perfil"
    >
      <SmallScreen>
        <Link href="#" iconLeft={<HugeiconsIcon icon={ArrowLeft02Icon} />}>
          Voltar
        </Link>
        <PageTitle>{currentPage}</PageTitle>
      </SmallScreen>
    </Example>
  )
}

export function ResponsiveDontExample() {
  return (
    <Example
      kind="dont"
      label="Tela de celular com o Breadcrumb completo, Início, Configurações, Usuários e Editar perfil, com os itens truncados em poucas letras, e, abaixo, o título da página Editar perfil"
    >
      <SmallScreen>
        <Trail
          links={["Início", "Configurações", "Usuários"]}
          listClassName="flex-nowrap"
          linkClassName="max-w-13"
          pageClassName="max-w-13"
          page={<span className="truncate">{currentPage}</span>}
        />
        <PageTitle>{currentPage}</PageTitle>
      </SmallScreen>
    </Example>
  )
}
