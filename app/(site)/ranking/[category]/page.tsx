import { notFound } from "next/navigation"
import { RankingTable } from "@/components/ranking/ranking-table"
import { RankingFilters } from "@/components/ranking/ranking-filters"
import { getRankings } from "@/lib/data/rankings"
import { getAvailableYears } from "@/lib/data/players"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"
import type { CategoryKey } from "@/lib/constants/categories"
import type { LeagueKey } from "@/lib/constants/leagues"

export const revalidate = 3600

interface PageProps {
  params: Promise<{ category: string }>
  searchParams: Promise<{ year?: string; league?: string; qualified?: string }>
}

export default async function RankingPage({ params, searchParams }: PageProps) {
  const { category } = await params
  const { year: yearParam, league: leagueParam, qualified: qualifiedParam } = await searchParams

  if (!(category in RANKING_CATEGORIES)) {
    notFound()
  }

  const categoryKey = category as CategoryKey
  const config = RANKING_CATEGORIES[categoryKey]
  const availableYears = getAvailableYears()
  const year = yearParam ? Number.parseInt(yearParam) : availableYears[0] || 2025
  const league = (leagueParam as LeagueKey) || "all"
  const qualified = qualifiedParam === "true"

  const rankings = getRankings(categoryKey, year, league, qualified)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-black mb-2">{config.label} ランキング</h1>
        <p className="text-muted-foreground">{year}年シーズンのトップ20選手</p>
      </div>

      <RankingFilters availableYears={availableYears} category={category} />

      <RankingTable rankings={rankings} category={categoryKey} />
    </div>
  )
}
