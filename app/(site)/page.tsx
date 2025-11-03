import { RankingCard } from "@/components/ranking/ranking-card"
import { getAvailableYears } from "@/lib/data/players"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"
import type { CategoryKey } from "@/lib/constants/categories"

export const revalidate = 3600

export default function HomePage() {
  const years = getAvailableYears()
  const currentYear = years[0] || 2025

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight">NPB 統計ダッシュボード</h1>
        <p className="text-lg text-muted-foreground">NPBの選手・チームの主要指標を手軽にブラウズできます。</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-black">ランキングカテゴリ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.keys(RANKING_CATEGORIES).map((category) => (
            <RankingCard key={category} category={category as CategoryKey} year={currentYear} />
          ))}
        </div>
      </div>
    </div>
  )
}

