import { ChartLine } from "@/components/ui/chart-line"
import { Skeleton } from "@/components/ui/skeleton"
import { Stats } from "@/components/ui/stats"

import { Example, Scenario } from "../layout/doc"
import { FitWidth } from "../layout/fit-width"
import { PartTip } from "../layout/schematic"
import { count, metrics, monthly } from "./stats-content"

// Exemplos das regras de uso do Stats. O componente não tem board de
// documentação no Figma: as regras seguem as práticas de painéis de
// indicadores e as convenções das outras páginas, e foram aprovadas pela
// pessoa. "Stats ou Data Item?" usa os exemplos da página do Data Item.

const [files, users, tasks, response] = metrics

// Label e Description ---------------------------------------------------------
// O Tooltip é uma cópia parada, medida sobre o ícone de ajuda.

export function LabelDoExample() {
  return (
    <Example
      kind="do"
      label="Stats Arquivos enviados, 1.248, Últimos 30 dias. O ícone de ajuda mostra o Tooltip “Soma dos envios de todos os usuários”"
    >
      <PartTip
        selector="[data-slot=stats-info]"
        tip="Soma dos envios de todos os usuários"
        className="w-80 pt-16"
      >
        <Stats
          size="md"
          label={files.label}
          info="Soma dos envios de todos os usuários"
          value={files.value}
          description="Últimos 30 dias"
        />
      </PartTip>
    </Example>
  )
}

export function LabelDontExample() {
  return (
    <Example
      kind="dont"
      label="Três cenários. Label genérica: Total, 1.248, Últimos 30 dias. Sem label: 1.248, Últimos 30 dias. Label repetida: Arquivos enviados, 1.248, Quantidade de arquivos enviados"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Label genérica">
          <Stats
            size="md"
            label="Total"
            value={files.value}
            description="Últimos 30 dias"
          />
        </Scenario>
        <Scenario title="Sem label">
          {/* A label é obrigatória no componente: aqui, a linha dela sai por
              classe. */}
          <Stats
            size="md"
            label={files.label}
            value={files.value}
            description="Últimos 30 dias"
            className="[&>div:first-child]:hidden"
          />
        </Scenario>
        <Scenario title="Label repetida na Description">
          <Stats
            size="md"
            label={files.label}
            value={files.value}
            description="Quantidade de arquivos enviados"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Formato do valor ------------------------------------------------------------
// Os Stats têm 160px, a largura em que o valor completo quebra linha, direto no
// fundo do box, sem Card (pedido da pessoa). O espaço entre o número e a
// unidade não quebra.

export function FormatDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários, em pouco espaço. Número abreviado: Vendas, R$ 1,2 mi, Este ano. Casas decimais necessárias: Tarefas concluídas, 94%, Este ano"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Número abreviado">
          <div className="w-40">
            <Stats
              size="md"
              label="Vendas"
              value={"R$\u00a01,2\u00a0mi"}
              description="Este ano"
            />
          </div>
        </Scenario>
        <Scenario title="Casas decimais necessárias">
          <div className="w-40">
            <Stats
              size="md"
              label={tasks.label}
              value={tasks.value}
              description="Este ano"
            />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

export function FormatDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários, em pouco espaço. Valor em duas linhas: Vendas, R$ numa linha e 1.248.930,45 na outra, Este ano. Casas decimais em excesso: Tarefas concluídas, 94,3728%, Este ano"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Valor em duas linhas">
          <div className="w-40">
            <Stats
              size="md"
              label="Vendas"
              value="R$ 1.248.930,45"
              description="Este ano"
            />
          </div>
        </Scenario>
        <Scenario title="Casas decimais em excesso">
          <div className="w-40">
            <Stats
              size="md"
              label={tasks.label}
              value="94,3728%"
              description="Este ano"
            />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Variação --------------------------------------------------------------------
// O Tempo de resposta usa `trendColor="success"`: a queda é boa, e fica verde.

export function TrendDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários. Subir é bom: Arquivos enviados, 1.248, seta para cima e 12% em verde, vs. mês anterior. Cair é bom: Tempo de resposta, 8 min, seta para baixo e 12% em verde, vs. mês anterior"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Subir é bom">
          <Stats size="md" {...files} />
        </Scenario>
        <Scenario title="Cair é bom">
          <Stats size="md" {...response} />
        </Scenario>
      </div>
    </Example>
  )
}

export function TrendDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Sem base de comparação: Arquivos enviados, 1.248, seta para cima e 12% em verde, sem dizer em relação a quê. Só com a cor: Arquivos enviados, 1.248, 12% em verde, sem a seta, vs. mês anterior"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Sem base de comparação">
          <Stats size="md" {...files} description={undefined} />
        </Scenario>
        <Scenario title="Só com a cor">
          {/* O componente mostra sempre a seta: aqui, ela sai por classe. */}
          <Stats
            size="md"
            {...files}
            className="[&_[data-slot=stats-trend-icon]]:hidden"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Valores ausentes ------------------------------------------------------------

export function MissingDoExample() {
  return (
    <Example
      kind="do"
      label="Três cenários de Arquivos enviados, Últimos 30 dias. Sem dados: um traço no lugar do valor. Resultado zero: 0. Carregando: um Skeleton no lugar do valor"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Sem dados">
          <Stats
            size="md"
            label={files.label}
            value="–"
            description="Últimos 30 dias"
          />
        </Scenario>
        <Scenario title="Resultado zero">
          <Stats
            size="md"
            label={files.label}
            value="0"
            description="Últimos 30 dias"
          />
        </Scenario>
        <Scenario title="Carregando">
          {/* O Skeleton tem a altura da linha do valor Medium (35px). */}
          <Stats
            size="md"
            label={files.label}
            value={<Skeleton className="h-8.75 w-20" />}
            description="Últimos 30 dias"
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function MissingDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários de Arquivos enviados. Valor em branco: um espaço vazio entre a label e Últimos 30 dias. Zero durante o carregamento: 0, com a Description Carregando"
    >
      <div className="flex w-80 flex-col gap-10">
        <Scenario title="Valor em branco">
          <Stats
            size="md"
            label={files.label}
            value={"\u00a0"}
            description="Últimos 30 dias"
          />
        </Scenario>
        <Scenario title="Zero durante o carregamento">
          <Stats
            size="md"
            label={files.label}
            value="0"
            description="Carregando…"
          />
        </Scenario>
      </div>
    </Example>
  )
}

// Agrupamento -----------------------------------------------------------------
// A tela pequena tem 360px. A grande é reduzida sozinha, e os títulos ficam no
// tamanho real. Os grupos ficam direto no fundo do box, sem Card (pedido da
// pessoa).

const group = metrics.slice(0, 4)

export function GroupDoExample() {
  return (
    <Example
      kind="do"
      label="O mesmo grupo de quatro Stats, no mesmo tamanho: Arquivos enviados, Usuários ativos, Tarefas concluídas e Tempo de resposta. Tela grande: os quatro numa linha. Tela pequena: duas colunas e duas linhas"
    >
      <div className="flex w-full max-w-90 flex-col gap-10">
        <Scenario title="Tela grande">
          <FitWidth>
            <div className="grid w-140 grid-cols-4 gap-6">
              {group.map((metric) => (
                <Stats key={metric.label} size="md" {...metric} />
              ))}
            </div>
          </FitWidth>
        </Scenario>
        <Scenario title="Tela pequena">
          <FitWidth>
            <div className="grid w-90 grid-cols-2 gap-6">
              {group.map((metric) => (
                <Stats key={metric.label} size="md" {...metric} />
              ))}
            </div>
          </FitWidth>
        </Scenario>
      </div>
    </Example>
  )
}

export function GroupCautionExample() {
  return (
    <Example
      kind="caution"
      label="Um grupo com seis Stats, em duas colunas: Arquivos enviados, Usuários ativos, Tarefas concluídas, Tempo de resposta, Comentários e Convites aceitos"
    >
      <div className="grid w-90 grid-cols-2 gap-6">
        {metrics.map((metric) => (
          <Stats key={metric.label} size="md" {...metric} />
        ))}
      </div>
    </Example>
  )
}

const mixedSizes = ["lg", "sm", "sm", "md"] as const

export function GroupDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários. Tamanhos misturados: um grupo de quatro Stats, com números de três tamanhos. Todas as métricas em destaque: um grupo com oito Stats Large"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Tamanhos misturados">
          <div className="grid grid-cols-2 gap-6">
            {group.map((metric, index) => (
              <Stats key={metric.label} size={mixedSizes[index]} {...metric} />
            ))}
          </div>
        </Scenario>
        <Scenario title="Todas as métricas em destaque">
          <div className="grid grid-cols-2 gap-6">
            <Stats size="lg" label={files.label} value={files.value} />
            <Stats size="lg" label={users.label} value={users.value} />
            <Stats size="lg" label={tasks.label} value={tasks.value} />
            <Stats size="lg" label={response.label} value={response.value} />
            <Stats size="lg" label="Comentários" value="482" />
            <Stats size="lg" label="Convites aceitos" value="67" />
            <Stats size="lg" label="Pastas criadas" value="31" />
            <Stats size="lg" label="Links copiados" value="214" />
          </div>
        </Scenario>
      </div>
    </Example>
  )
}

// Stats ou Chart Line? --------------------------------------------------------
// A mesma métrica nos dois; o último mês do gráfico é o valor do Stats.

export function StatsOrLineDoExample() {
  return (
    <Example
      kind="do"
      label="Dois cenários com Arquivos enviados. Stats: 1.248, seta para cima e 12% em verde, vs. mês anterior. Chart Line: a linha de janeiro a junho, que sobe de 720 para 1.248"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Stats">
          <Stats size="md" {...files} />
        </Scenario>
        <Scenario title="Chart Line">
          <ChartLine
            lines={[
              { label: files.label, values: monthly.map(({ value }) => value) },
            ]}
            xLabels={monthly.map(({ month }) => month)}
            formatValue={count}
          />
        </Scenario>
      </div>
    </Example>
  )
}

export function StatsOrLineDontExample() {
  return (
    <Example
      kind="dont"
      label="Dois cenários com Arquivos enviados. Stats mês a mês: seis Stats, de janeiro, 720, a junho, 1.248. Chart Line com um único valor: só um ponto, em junho"
    >
      <div className="flex w-90 flex-col gap-10">
        <Scenario title="Stats mês a mês">
          <div className="grid grid-cols-3 gap-6">
            {monthly.map(({ month, value }) => (
              <Stats key={month} size="md" label={month} value={count(value)} />
            ))}
          </div>
        </Scenario>
        <Scenario title="Chart Line com um único valor">
          <ChartLine
            lines={[{ label: files.label, values: [1248] }]}
            xLabels={["Jun/26"]}
            formatValue={count}
          />
        </Scenario>
      </div>
    </Example>
  )
}
