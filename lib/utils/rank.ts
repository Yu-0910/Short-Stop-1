import type { SeasonStats } from "@/lib/data/schemas"

export function calculateRankings(
  stats: SeasonStats[],
  statKey: keyof SeasonStats,
  descending = true,
): Array<SeasonStats & { rank: number }> {
  // Filter out invalid values
  const validStats = stats.filter((s) => {
    const value = s[statKey]
    return value !== null && value !== undefined && !isNaN(Number(value))
  })

  // Sort
  const sorted = [...validStats].sort((a, b) => {
    const aVal = Number(a[statKey])
    const bVal = Number(b[statKey])
    return descending ? bVal - aVal : aVal - bVal
  })

  // Assign ranks with tie handling (1, 1, 3...)
  const ranked: Array<SeasonStats & { rank: number }> = []
  let currentRank = 1

  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i][statKey] !== sorted[i - 1][statKey]) {
      currentRank = i + 1
    }
    ranked.push({ ...sorted[i], rank: currentRank })
  }

  return ranked
}

export function isQualified(pa: number, games = 143): boolean {
  return pa >= 3.1 * games
}
