import type { MetadataRoute } from "next"
import { getAvailableYears } from "@/lib/data/players"
import { RANKING_CATEGORIES } from "@/lib/constants/categories"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://npb-stats.vercel.app"
  const years = getAvailableYears()
  const latestYear = years[0] || 2025

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ]

  // Add ranking pages for latest year
  Object.keys(RANKING_CATEGORIES).forEach((category) => {
    routes.push({
      url: `${baseUrl}/ranking/${category}?year=${latestYear}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    })
  })

  return routes
}
