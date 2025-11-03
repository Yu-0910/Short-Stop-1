import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CategoryKey } from "@/lib/constants/categories"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"

interface RankingCardProps {
  category: CategoryKey
  year?: number
}

export function RankingCard({ category, year = 2025 }: RankingCardProps) {
  const config = RANKING_CATEGORIES[category]

  return (
    <Link href={`/ranking/${category}?year=${year}`}>
      <Card className="hover:border-primary transition-colors cursor-pointer h-full">
        <CardHeader>
          <CardTitle className="text-2xl font-black">{config.label}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{year}年シーズンのランキング</p>
        </CardContent>
      </Card>
    </Link>
  )
}
