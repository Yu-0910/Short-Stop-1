import { notFound } from "next/navigation"
import { PlayerProfile } from "@/components/players/player-profile"
import { CareerHighs } from "@/components/players/career-highs"
import { PlayerStatsTable } from "@/components/players/player-stats-table"
import { TeamBadge } from "@/components/players/team-badge"
import { getPlayerById, getSeasonStats, getCareerStats } from "@/lib/data/players"

export const dynamic = "force-dynamic"
export const revalidate = 0

interface PageProps {
  params: { playerId: string }
}

export default async function PlayerPage({ params }: PageProps) {
  const { playerId } = params
  const player = getPlayerById(playerId)

  if (!player) {
    notFound()
  }

  const seasonStats = getSeasonStats(playerId)
  const careerStats = getCareerStats(playerId)

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="space-y-4">
        <div className="flex items-start gap-3 flex-wrap">
          <h1 className="text-3xl md:text-4xl font-black border-l-4 border-red-500 pl-3">{player.name}</h1>
          {player.nameRoman && (
            <span className="text-sm text-muted-foreground mt-2">（{player.nameRoman}）</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <TeamBadge teamId={player.teamId} />
          {player.number && <span className="text-sm text-muted-foreground">#{player.number}</span>}
        </div>
      </div>

      <PlayerProfile player={player} />

      <CareerHighs stats={seasonStats} />

      <PlayerStatsTable seasonStats={seasonStats} careerStats={careerStats} />
    </div>
  )
}

