import type { StatsProps } from "@/components/ui/stats"

// Conteúdo comum dos exemplos do Stats. O componente não tem board de
// documentação no Figma: os cenários foram criados para esta página, com
// métricas genéricas de um produto. "Arquivos enviados" é a mesma métrica de
// "Data Item ou Stats?".

/** As métricas do grupo, da mais para a menos importante. */
export const metrics = [
  {
    label: "Arquivos enviados",
    value: "1.248",
    trend: "positive",
    trendValue: "12%",
    description: "vs. mês anterior",
  },
  {
    label: "Usuários ativos",
    value: "356",
    trend: "positive",
    trendValue: "8%",
    description: "vs. mês anterior",
  },
  {
    label: "Tarefas concluídas",
    value: "94%",
    trend: "negative",
    trendValue: "3%",
    description: "vs. mês anterior",
  },
  {
    label: "Tempo de resposta",
    value: "8 min",
    trend: "negative",
    trendColor: "success",
    trendValue: "12%",
    description: "vs. mês anterior",
  },
  {
    label: "Comentários",
    value: "482",
    trend: "positive",
    trendValue: "5%",
    description: "vs. mês anterior",
  },
  {
    label: "Convites aceitos",
    value: "67",
    trend: "positive",
    trendValue: "2%",
    description: "vs. mês anterior",
  },
] satisfies StatsProps[]

/** Arquivos enviados por mês. De maio para junho, a alta é de 12%. */
export const monthly = [
  { month: "Jan/26", value: 720 },
  { month: "Fev/26", value: 860 },
  { month: "Mar/26", value: 810 },
  { month: "Abr/26", value: 1040 },
  { month: "Mai/26", value: 1114 },
  { month: "Jun/26", value: 1248 },
]

export const count = (value: number) => value.toLocaleString("pt-BR")
