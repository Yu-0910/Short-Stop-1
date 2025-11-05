export const RANKING_CATEGORIES = {
  ops: { label: "OPS", key: "OPS", format: "decimal3" },
  avg: { label: "打率", key: "AVG", format: "decimal3" },
  hr: { label: "本塁打", key: "HR", format: "integer" },
  rbi: { label: "打点", key: "RBI", format: "integer" },
  h: { label: "安打", key: "H", format: "integer" },
  sb: { label: "盗塁", key: "SB", format: "integer" },
  obp: { label: "出塁率", key: "OBP", format: "decimal3" },
  slg: { label: "長打率", key: "SLG", format: "decimal3" },
  r: { label: "得点", key: "R", format: "integer" },
  so: { label: "三振", key: "SO", format: "integer" },
} as const

export type CategoryKey = keyof typeof RANKING_CATEGORIES

