import type { ReactNode } from "react"
import {
  Copy01Icon,
  Download04Icon,
  FilterIcon,
  MoreHorizontalIcon,
  Share08Icon,
  Sorting05Icon,
} from "@hugeicons/core-free-icons"

import {
  BottomSheetBody,
  BottomSheetFooter,
} from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"
import {
  DropdownCheckboxItem,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
} from "@/components/ui/dropdown"
import { HugeiconsIcon } from "@/components/ui/icon"

import { AnnotationLabel, Example } from "../layout/doc"
import { Cursor } from "./button-guidelines"
import {
  ActionsBody,
  PhoneScreen,
  SheetFooter,
  SheetHeader,
  SingleBody,
  GenericBody,
  customTitle,
  StaticSheet,
  VerticalMeasure,
  singleOptions,
} from "./bottom-sheet-static"

// Regras de uso do Bottom Sheet, a partir das imagens de referência (sem
// board do Figma). Os exemplos são cópias paradas do componente (ver
// `bottom-sheet-static.tsx`); as telas de celular têm 360px, a largura dos Bottom Sheets
// com o overlay do componente. Diferenças das imagens: a altura máxima é
// 85%, a do componente (nas imagens, 80%), e o conteúdo é genérico.

/** O Bottom Sheet Custom: Header, o conteúdo genérico (um formulário) e o Footer. */
function CustomSheet({
  className,
  children,
}: {
  className?: string
  children?: ReactNode
}) {
  return (
    <StaticSheet className={className}>
      <SheetHeader title={customTitle} />
      <GenericBody />
      <SheetFooter />
      {children}
    </StaticSheet>
  )
}

/** Uma tela de 360 × 400px com um Bottom Sheet de 85% da altura. */
const SCREEN = "h-[400px]"
const SHEET_FULL = "h-[85%] w-full"

// Quando usar ------------------------------------------------------------

export function WhenDoExample() {
  return (
    <Example
      kind="do"
      label="Em uma tela de celular, sob o overlay, um Bottom Sheet de ações preso à base: Compartilhar, Baixar PDF e Copiar link"
    >
      <PhoneScreen className="pt-16">
        <StaticSheet>
          <ActionsBody />
        </StaticSheet>
      </PhoneScreen>
    </Example>
  )
}

const menuActions = [
  { icon: Share08Icon, label: "Compartilhar" },
  { icon: Download04Icon, label: "Baixar PDF" },
  { icon: Copy01Icon, label: "Copiar link" },
]

/**
 * Um menu flutuante aberto, com as medidas do Dropdown de desktop
 * (components/ui/dropdown.tsx): o real abre num portal, fora da moldura.
 */
function FloatingMenu() {
  return (
    <div className="absolute top-17 right-6 flex w-60 flex-col gap-2 rounded-md border border-border-secondary bg-background-primary p-2 shadow-md">
      {menuActions.map(({ icon, label }) => (
        <span
          key={label}
          className="flex items-center gap-3 rounded-md px-3 py-2 text-body-medium text-text-primary"
        >
          <HugeiconsIcon icon={icon} className="size-5 text-icon-secondary" />
          {label}
        </span>
      ))}
    </div>
  )
}

export function WhenDontExample() {
  return (
    <Example
      kind="dont"
      label="Em uma tela de celular, o botão de mais ações abre um menu flutuante, logo abaixo dele, com Compartilhar, Baixar PDF e Copiar link"
    >
      <PhoneScreen page className="h-64">
        <Button
          variant="ghost"
          size="md"
          iconOnly
          aria-label="Mais ações"
          className="absolute top-4 right-4"
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </Button>
        <FloatingMenu />
      </PhoneScreen>
    </Example>
  )
}

// Animação ---------------------------------------------------------------

/**
 * O botão que abre o Bottom Sheet nas animações, no centro da tela. Hover e
 * pressed do Button só aparecem com o mouse real: aqui são camadas com as
 * cores do componente (Background/Hover e Background/Pressed, o `after` do
 * Button), mostradas pelas classes <animation>-hover e <animation>-pressed
 * enquanto o ponteiro está sobre o botão e no clique.
 */
function DemoTrigger({
  animation,
  variant = "primary",
  children,
}: {
  animation: "sheet-demo" | "overlap" | "footer-multi" | "footer-single"
  variant?: "primary" | "secondary"
  children: ReactNode
}) {
  return (
    <Button
      variant={variant}
      className="absolute top-1/2 left-1/2 -translate-1/2"
    >
      <span
        className={`${animation}-hover pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-hover`}
      />
      <span
        className={`${animation}-pressed pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-pressed`}
      />
      {children}
    </Button>
  )
}

/**
 * Animação em loop numa tela de celular (classes sheet-demo-* em
 * index.css): o ponteiro clica em Trigger, no centro; o overlay aparece e o
 * Bottom Sheet abre; o ponteiro clica no X; o Bottom Sheet fecha e o overlay
 * some. O ponteiro é o das animações do Button.
 * - `slide` (Fazer): entra subindo da base e sai descendo, com a curva e a
 *   duração do componente.
 * - `pop` (Não fazer): o mesmo ciclo, mas o Bottom Sheet surge no lugar,
 *   aparecendo e crescendo, e some do mesmo jeito: sem o movimento vertical.
 * Com movimento reduzido: o Bottom Sheet aberto, sem ponteiro.
 */
function OpenCloseDemo({ motion }: { motion: "slide" | "pop" }) {
  return (
    <PhoneScreen page className={SCREEN}>
      <DemoTrigger animation="sheet-demo">Trigger</DemoTrigger>
      <span className="sheet-demo-overlay absolute inset-0 bg-background-overlay" />
      <CustomSheet
        className={`sheet-demo-${motion} absolute inset-x-0 bottom-0 ${SHEET_FULL}`}
      />
      <Cursor className="sheet-demo-cursor absolute top-0 left-0 z-50" />
    </PhoneScreen>
  )
}

export function AnimationDoExample() {
  return (
    <Example
      kind="do"
      label="Animação em loop, numa tela de celular: o ponteiro clica no botão Trigger, no centro da tela, e o Bottom Sheet entra subindo a partir da base da tela, sobre o overlay. Depois o ponteiro clica no botão de fechar e o Bottom Sheet sai descendo"
    >
      <OpenCloseDemo motion="slide" />
    </Example>
  )
}

export function AnimationDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop, numa tela de celular: o ponteiro clica no botão Trigger e o Bottom Sheet surge já no lugar, aparecendo e crescendo, sem subir da base da tela. Depois o ponteiro clica no botão de fechar e o Bottom Sheet some do mesmo jeito, sem descer"
    >
      <OpenCloseDemo motion="pop" />
    </Example>
  )
}

// Sobreposição -----------------------------------------------------------

const sheetBottom = "absolute inset-x-0 bottom-0 w-full"

/**
 * Classes das opções de ordenação nas animações: Mais recentes (que fica
 * sob o ponteiro depois do clique em Ordenar) e Mais antigos. Com Ordenar
 * (`overlap-ordenar`), mostram o hover e o pressed do item do Dropdown
 * (Background/Hover e Background/Pressed) quando o ponteiro passa e clica.
 */
const overlapItems = (kind: "do" | "dont") => (index: number) =>
  [`overlap-${kind}-recentes`, "overlap-antigos"][index]

/** O conteúdo de ações (Dropdown mobile): Ordenar tem subitens. */
function MoreContent() {
  return (
    <>
      <SheetHeader title="Ações" />
      <BottomSheetBody role="menu" aria-label="Ações" className="gap-2">
        <DropdownItem
          icon={<HugeiconsIcon icon={Sorting05Icon} />}
          className="overlap-ordenar"
        >
          Ordenar
        </DropdownItem>
        <DropdownItem icon={<HugeiconsIcon icon={FilterIcon} />}>
          Filtrar
        </DropdownItem>
        <DropdownItem icon={<HugeiconsIcon icon={Share08Icon} />}>
          Compartilhar
        </DropdownItem>
      </BottomSheetBody>
    </>
  )
}

/**
 * Fazer (classes overlap-do-* em index.css): um Bottom Sheet só. O botão
 * Mais ações no centro abre o de ações; o clique em Ordenar, que tem
 * subitens, recarrega o conteúdo no mesmo Bottom Sheet (as ações saem para a
 * esquerda e as opções de ordenação entram pela direita, com a mesma
 * altura); o clique em Mais antigos aplica e fecha. Com movimento reduzido:
 * o Bottom Sheet aberto com as opções de ordenação, sem ponteiro.
 */
function OverlapDoDemo() {
  return (
    <PhoneScreen page className={SCREEN}>
      <DemoTrigger animation="overlap" variant="secondary">
        Mais ações
      </DemoTrigger>
      <span className="overlap-do-overlay absolute inset-0 bg-background-overlay" />
      <StaticSheet className={`overlap-do-sheet ${sheetBottom}`}>
        {/* Os dois conteúdos na mesma célula: um sai, o outro entra. */}
        <div className="grid">
          <div className="overlap-do-main col-start-1 row-start-1 flex flex-col">
            <MoreContent />
          </div>
          <div className="overlap-do-sub col-start-1 row-start-1 flex flex-col">
            <SheetHeader title="Ordenar por" />
            <SingleBody itemClassName={overlapItems("do")} />
          </div>
        </div>
      </StaticSheet>
      <Cursor className="overlap-do-cursor absolute top-0 left-0 z-50" />
    </PhoneScreen>
  )
}

/**
 * Não fazer (classes overlap-dont-* em index.css): o clique em Ordenar abre
 * um segundo Bottom Sheet por cima do de ações, que fica aberto atrás de um
 * segundo overlay; depois de aplicar, ainda é preciso clicar fora para
 * fechar o de ações. O de ações tem o Header e fica mais alto, então aparece
 * atrás. Com movimento reduzido: os dois empilhados, sem ponteiro.
 */
function OverlapDontDemo() {
  return (
    <PhoneScreen page className={SCREEN}>
      <DemoTrigger animation="overlap" variant="secondary">
        Mais ações
      </DemoTrigger>
      <span className="overlap-dont-overlay absolute inset-0 bg-background-overlay" />
      <StaticSheet className={`overlap-dont-a ${sheetBottom}`}>
        <MoreContent />
      </StaticSheet>
      {/* z-50, como a superfície do Bottom Sheet: a ordem decide. */}
      <span className="overlap-dont-overlay2 absolute inset-0 z-50 bg-background-overlay" />
      <StaticSheet className={`overlap-dont-b ${sheetBottom}`}>
        <SingleBody itemClassName={overlapItems("dont")} />
      </StaticSheet>
      <Cursor className="overlap-dont-cursor absolute top-0 left-0 z-50" />
    </PhoneScreen>
  )
}

export function OverlapDoExample() {
  return (
    <Example
      kind="do"
      label="Animação em loop, numa tela de celular: o ponteiro clica em Mais ações e abre um Bottom Sheet de ações. O clique em Ordenar, que tem subitens, troca o conteúdo dentro do mesmo Bottom Sheet: as ações saem e entram as opções de ordenação. O clique em Mais antigos aplica a ordenação e fecha o Bottom Sheet"
    >
      <OverlapDoDemo />
    </Example>
  )
}

export function OverlapDontExample() {
  return (
    <Example
      kind="dont"
      label="Animação em loop, numa tela de celular: o ponteiro clica em Mais ações e abre um Bottom Sheet de ações. O clique em Ordenar abre o Bottom Sheet de ordenação por cima, com o de ações ainda aberto e escurecido atrás de outro overlay. Depois de aplicar a ordenação, ainda é preciso clicar fora para fechar o de ações"
    >
      <OverlapDontDemo />
    </Example>
  )
}

// Altura -----------------------------------------------------------------

function HeightScreen({ sheet, label }: { sheet: string; label: string }) {
  return (
    <div className="flex">
      <PhoneScreen className={SCREEN}>
        <CustomSheet className={sheet} />
      </PhoneScreen>
      {/* A cota mede o Bottom Sheet: 340px (85%) ou 384px (96%) de 400. */}
      <VerticalMeasure
        label={label}
        className={
          sheet === SHEET_FULL
            ? "ml-4 h-[340px] self-end"
            : "ml-4 h-[384px] self-end"
        }
      />
    </div>
  )
}

export function HeightDoExample() {
  return (
    <Example
      kind="do"
      label="Em uma tela de celular, o Bottom Sheet com 85% da altura da tela, com o Header e o Footer fixos; a cota ao lado diz máx: 85%"
    >
      <HeightScreen sheet={SHEET_FULL} label="máx: 85%" />
    </Example>
  )
}

export function HeightDontExample() {
  return (
    <Example
      kind="dont"
      label="Em uma tela de celular, o Bottom Sheet quase da altura da tela, deixando só uma faixa do overlay em cima; a cota ao lado diz mais que 85%"
    >
      <HeightScreen sheet="h-[96%] w-full" label="> 85%" />
    </Example>
  )
}

// Transbordo -------------------------------------------------------------

const longTitle = "Preencha os dados para criar uma nova lista de tarefas"

export function OverflowDoExample() {
  return (
    <Example
      kind="do"
      label="Bottom Sheet com o título longo quebrando em duas linhas e as ações empilhadas em largura total: Aplicar, Voltar e Limpar"
    >
      <StaticSheet>
        <SheetHeader title={longTitle} />
        <GenericBody />
        <SheetFooter stacked />
      </StaticSheet>
    </Example>
  )
}

export function OverflowDontExample() {
  return (
    <Example
      kind="dont"
      label="Bottom Sheet com o título longo cortado com reticências em uma linha"
    >
      <StaticSheet>
        <SheetHeader title={longTitle} titleClassName="truncate" />
        <GenericBody />
        <SheetFooter />
      </StaticSheet>
    </Example>
  )
}

// Rodapé -----------------------------------------------------------------

/** Camadas de hover e pressed de um Button nas animações (ver DemoTrigger). */
function ButtonStateLayers({ name }: { name: string }) {
  return (
    <>
      <span
        className={`${name}-hover pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-hover`}
      />
      <span
        className={`${name}-pressed pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-background-pressed`}
      />
    </>
  )
}

/**
 * Uma opção animada: o item desmarcado e, por cima, o mesmo item marcado,
 * que aparece no clique (classe <name>-check). O hover e o pressed ficam na
 * célula (classe <name>, com as cores do item do Dropdown), para as duas
 * camadas não somarem o fundo.
 */
function AnimatedOption({
  name,
  unchecked,
  checked,
}: {
  name: string
  unchecked: ReactNode
  checked: ReactNode
}) {
  return (
    <div className={`${name} grid rounded-md`}>
      <div className="col-start-1 row-start-1">{unchecked}</div>
      <div className={`${name}-check col-start-1 row-start-1 opacity-0`}>
        {checked}
      </div>
    </div>
  )
}

const multipleLabels = ["Concluídas", "Pendentes", "Canceladas"]

/**
 * Rodapé, Fazer 1 (classes footer-multi-* em index.css, ciclo de 12s):
 * Selection Multiple com Footer. O ponteiro clica em Filtrar, no centro, e o
 * Bottom Sheet sobe; marca a primeira opção, marca a
 * segunda, clica em Aplicar e o Bottom Sheet desce. Com movimento reduzido:
 * o Bottom Sheet aberto com as duas opções marcadas, sem ponteiro.
 */
function FooterMultipleDemo() {
  return (
    <PhoneScreen page className={SCREEN}>
      <DemoTrigger animation="footer-multi" variant="secondary">
        Filtrar
      </DemoTrigger>
      <span className="footer-multi-overlay absolute inset-0 bg-background-overlay" />
      <StaticSheet
        className={`footer-multi-sheet absolute inset-x-0 bottom-0 w-full`}
      >
        <SheetHeader title="Status" />
        <BottomSheetBody role="menu" aria-label="Status" className="gap-2">
          {multipleLabels.map((label, index) => (
            <AnimatedOption
              key={label}
              name={`footer-multi-${index + 1}`}
              unchecked={
                <DropdownCheckboxItem checked={false}>
                  {label}
                </DropdownCheckboxItem>
              }
              checked={
                <DropdownCheckboxItem checked>{label}</DropdownCheckboxItem>
              }
            />
          ))}
        </BottomSheetBody>
        <BottomSheetFooter>
          <Button variant="ghost" size="sm" className="mr-auto">
            Limpar
          </Button>
          <Button variant="secondary" size="sm">
            Voltar
          </Button>
          <Button size="sm" className="footer-multi-apply">
            <ButtonStateLayers name="footer-multi-apply" />
            Aplicar
          </Button>
        </BottomSheetFooter>
      </StaticSheet>
      <Cursor className="footer-multi-cursor absolute top-0 left-0 z-50" />
    </PhoneScreen>
  )
}

/**
 * Rodapé, Fazer 2 (classes footer-single-* em index.css, ciclo de 9s):
 * Selection Single sem Footer. O ponteiro clica em Ordenar, no centro, e o
 * Bottom Sheet sobe; marca a primeira opção e o Bottom
 * Sheet desce. Com movimento reduzido: o Bottom Sheet aberto com a
 * primeira opção marcada, sem ponteiro.
 */
function FooterSingleDemo() {
  return (
    <PhoneScreen page className={SCREEN}>
      <DemoTrigger animation="footer-single" variant="secondary">
        Ordenar
      </DemoTrigger>
      <span className="footer-single-overlay absolute inset-0 bg-background-overlay" />
      <StaticSheet
        className={`footer-single-sheet absolute inset-x-0 bottom-0 w-full`}
      >
        <SheetHeader title="Ordenar por" />
        <BottomSheetBody role="menu" aria-label="Ordenar por" className="gap-2">
          {singleOptions.map((option, index) =>
            index === 0 ? (
              <AnimatedOption
                key={option}
                name="footer-single-1"
                unchecked={
                  <DropdownRadioGroup value="">
                    <DropdownRadioItem value={option}>
                      {option}
                    </DropdownRadioItem>
                  </DropdownRadioGroup>
                }
                checked={
                  <DropdownRadioGroup value={option}>
                    <DropdownRadioItem value={option}>
                      {option}
                    </DropdownRadioItem>
                  </DropdownRadioGroup>
                }
              />
            ) : (
              <DropdownRadioGroup key={option} value="">
                <DropdownRadioItem value={option}>{option}</DropdownRadioItem>
              </DropdownRadioGroup>
            )
          )}
        </BottomSheetBody>
      </StaticSheet>
      <Cursor className="footer-single-cursor absolute top-0 left-0 z-50" />
    </PhoneScreen>
  )
}

export function FooterDoExample() {
  return (
    <Example
      kind="do"
      label="Duas animações em loop, numa tela de celular. Na primeira, Com rodapé, o ponteiro clica em Filtrar e abre um Bottom Sheet de seleção múltipla com Footer: marca Concluídas, marca Pendentes e clica em Aplicar; o Bottom Sheet fecha. Na segunda, Sem rodapé, o ponteiro clica em Ordenar e abre um Bottom Sheet de seleção única sem Footer: marca Mais recentes e o Bottom Sheet fecha"
    >
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationLabel>Com rodapé</AnnotationLabel>
          <FooterMultipleDemo />
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationLabel>Sem rodapé</AnnotationLabel>
          <FooterSingleDemo />
        </div>
      </div>
    </Example>
  )
}

export function FooterDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois exemplos. Seleção única com rodapé: Selection Single com Footer de confirmação, com Limpar, Voltar e Aplicar. Ações com rodapé: um Bottom Sheet de ações com o mesmo Footer"
    >
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <AnnotationLabel>Seleção única com rodapé</AnnotationLabel>
          <StaticSheet>
            <SingleBody />
            <SheetFooter />
          </StaticSheet>
        </div>
        <div className="flex flex-col gap-6">
          <AnnotationLabel>Ações com rodapé</AnnotationLabel>
          <StaticSheet>
            <ActionsBody />
            <SheetFooter />
          </StaticSheet>
        </div>
      </div>
    </Example>
  )
}
