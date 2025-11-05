import standingsData from "@/data/json/standings_2025.json"

export type League = "cl" | "pl"

export interface StandingRow {
  pos: number; name: string; abbr: string; w: number; l: number; pct: number;
  runs: number; ops: string; avg: string; hr: number; obp: string; slg: string;
  isod: string; isop: string; bb_rate_hit: string; k_rate_hit: string; bb_k_diff_hit: string;
  runs_allowed: number; era: string; cg: number; bb_rate_pitch: string; k_rate_pitch: string; k_bb_diff_pitch: string;
}

export function getStandings(year: number, league: League): StandingRow[] {
  if (year !== 2025) return []
  const s = standingsData as { cl: StandingRow[]; pl: StandingRow[] }
  return league === "cl" ? s.cl : s.pl
}

