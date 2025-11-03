export const LEAGUES = {
  all: { label: "全体", value: "all" },
  cl: { label: "セ・リーグ", value: "cl" },
  pl: { label: "パ・リーグ", value: "pl" },
} as const

export type LeagueKey = keyof typeof LEAGUES
