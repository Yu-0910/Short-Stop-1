import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TeamBadge } from "@/components/players/team-badge"
import { formatStatValue } from "@/lib/utils/format"
import { getPlayerById } from "@/lib/data/players"
import type { RankingEntry } from "@/lib/data/rankings"
import type { CategoryKey } from "@/lib/constants/categories"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"

interface RankingTableProps {
  rankings: RankingEntry[]
  category: CategoryKey
}

export function RankingTable({ rankings, category }: RankingTableProps) {
  const config = RANKING_CATEGORIES[category]

  if (rankings.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">該当するデータがありません</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[60px] text-center">順位</TableHead>
            <TableHead>選手名</TableHead>
            <TableHead className="w-[100px]">チーム</TableHead>
            <TableHead className="text-right">{config.label}</TableHead>
            <TableHead className="text-right">試合</TableHead>
            <TableHead className="text-right">打席</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rankings.map((entry) => {
            const player = getPlayerById(entry.playerId)
            const statValue = entry[config.key as keyof RankingEntry]

            return (
              <TableRow key={`${entry.playerId}-${entry.year}`}>
                <TableCell className="text-center font-bold">{entry.rank}</TableCell>
                <TableCell>
                  <Link
                    href={`/players/${entry.playerId}`}
                    className="font-medium hover:text-primary transition-colors"
                  >
                    {player?.name || entry.playerId}
                  </Link>
                </TableCell>
                <TableCell>
                  <TeamBadge teamId={entry.teamId} />
                </TableCell>
                <TableCell className="text-right font-mono font-bold">
                  {formatStatValue(Number(statValue), config.format)}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{entry.G}</TableCell>
                <TableCell className="text-right text-muted-foreground">{entry.PA}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
