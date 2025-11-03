import { notFound } from "next/navigation"
import playersData from "@/data/json/players.json"
import statsSeasonData from "@/data/json/stats_season.json"
import { PlayerDetailClient } from "@/components/player/player-detail-client"

export async function generateStaticParams() {
  return playersData.map((player) => ({
    name: player.name,
  }))
}

export default function PlayerPage({ params }: { params: { name: string } }) {
  const decodedName = decodeURIComponent(params.name)
  const player = playersData.find((p) => p.name === decodedName)

  if (!player) {
    notFound()
  }

  const playerStats = statsSeasonData.filter((stat) => stat.playerId === player.id)

  return <PlayerDetailClient player={player} stats={playerStats} />
}
