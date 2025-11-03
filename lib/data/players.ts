import playersData from "@/data/json/players.json"
import statsSeasonData from "@/data/json/stats_season.json"
import statsCareerData from "@/data/json/stats_career.json"
import teamsData from "@/data/json/teams.json"
import type { Player, SeasonStats, CareerStats, Team } from "./schemas"

export function getAllPlayers(): Player[] {
  return playersData as Player[]
}

export function getPlayerById(id: string): Player | undefined {
  return playersData.find((p) => p.id === id) as Player | undefined
}

export function getSeasonStats(playerId?: string, year?: number): SeasonStats[] {
  let stats = statsSeasonData as SeasonStats[]

  if (playerId) {
    stats = stats.filter((s) => s.playerId === playerId)
  }

  if (year) {
    stats = stats.filter((s) => s.year === year)
  }

  return stats
}

export function getCareerStats(playerId: string): CareerStats | undefined {
  return statsCareerData.find((s) => s.playerId === playerId) as CareerStats | undefined
}

export function getAllTeams(): Team[] {
  return teamsData as Team[]
}

export function getTeamById(id: string): Team | undefined {
  return teamsData.find((t) => t.id === id) as Team | undefined
}

export function getAvailableYears(): number[] {
  const years = new Set<number>()
  statsSeasonData.forEach((s) => years.add(s.year))
  return Array.from(years).sort((a, b) => b - a)
}
