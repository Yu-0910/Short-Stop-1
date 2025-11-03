import { Card, CardContent } from "@/components/ui/card"
import type { Player } from "@/lib/data/schemas"

interface PlayerProfileProps {
  player: Player
}

export function PlayerProfile({ player }: PlayerProfileProps) {
  const infoItems = [
    { label: "生年月日", value: player.birth },
    { label: "出身地", value: player.born },
    { label: "プロ入り", value: player.draft },
    { label: "経歴", value: player.career },
    { label: "生涯年俸", value: player.lifetimeSalary },
    { label: "チーム成績", value: player.teamAchievements },
    { label: "FA取得（推定）", value: player.freeAgent },
  ]

  return (
    <Card className="player-profile-card">
      <CardContent className="pt-6">
        <div className="space-y-3">
          {infoItems.map(
            (item) =>
              item.value && (
                <div key={item.label} className="flex border-b border-border pb-2">
                  <div className="w-32 font-bold text-sm bg-yellow-400 text-black px-3 py-2 -ml-6">{item.label}</div>
                  <div className="flex-1 px-3 py-2 text-sm">{item.value}</div>
                </div>
              ),
          )}
        </div>
      </CardContent>
    </Card>
  )
}
