import { getSeasonStats, getAllTeams } from "./players"
import { calculateRankings, isQualified } from "@/lib/utils/rank"
import type { SeasonStats } from "./schemas"
import type { CategoryKey } from "@/lib/constants/categories"
import type { LeagueKey } from "@/lib/constants/leagues"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"

export interface RankingEntry extends SeasonStats {
  rank: number
}

export function getRankings(
  category: CategoryKey,
  year: number,
  league: LeagueKey = "all",
  qualifiedOnly = false,
): RankingEntry[] {
  const categoryConfig = RANKING_CATEGORIES[category]
  const statKey = categoryConfig.key as keyof SeasonStats

  let stats = getSeasonStats(undefined, year)

  // Filter by league
  if (league !== "all") {
    const teams = getAllTeams()
    const teamIds = teams.filter((t) => t.league === league).map((t) => t.id)
    stats = stats.filter((s) => teamIds.includes(s.teamId))
  }

  // Filter by qualification
  if (qualifiedOnly) {
    stats = stats.filter((s) => isQualified(s.PA))
  }

  // Calculate rankings
  const ranked = calculateRankings(stats, statKey, true)

  // Return top 20
  return ranked.slice(0, 20)
}
