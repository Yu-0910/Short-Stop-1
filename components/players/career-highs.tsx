import { Card } from "@/components/ui/card"
import { formatStatValue, formatAvg } from "@/lib/utils/format"
import type { SeasonStats } from "@/lib/data/schemas"

interface CareerHighsProps {
  stats: SeasonStats[]
}

export function CareerHighs({ stats }: CareerHighsProps) {
  if (stats.length === 0) return null

  // Find career highs
  const careerHighOPS = Math.max(...stats.map((s) => s.OPS))
  const careerHighAVG = Math.max(...stats.map((s) => s.AVG))
  const careerHighHR = Math.max(...stats.map((s) => s.HR))
  const careerHighRBI = Math.max(...stats.map((s) => s.RBI))
  const careerHighOBP = Math.max(...stats.map((s) => s.OBP))
  const careerHighSLG = Math.max(...stats.map((s) => s.SLG))

  const careerHighYear = stats.find((s) => s.OPS === careerHighOPS)?.year

  const highlights = [
    { title: "OPS", value: careerHighOPS, format: "avg" },
    { title: "打率", value: careerHighAVG, format: "avg" },
    { title: "本塁打", value: careerHighHR, format: "integer" },
    { title: "打点", value: careerHighRBI, format: "integer" },
    { title: "出塁率", value: careerHighOBP, format: "avg" },
    { title: "長打率", value: careerHighSLG, format: "avg" },
  ]

  return (
    <div>
      <h2 className="text-xl font-black mb-4 border-l-4 border-red-500 pl-3">
        キャリアハイの打撃成績（{careerHighYear}年）
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 stats-grid">
        {highlights.map((stat) => (
          <Card key={stat.title} className="stat-card border-2 border-gray-700 bg-black">
            <div className="flex flex-col h-full">
              <div className="stat-title">
                <div className="text-sm font-black">{stat.title}</div>
              </div>
              <div className="stat-body">
                <div className="stat-value">
                  {stat.format === "avg"
                    ? formatAvg(stat.value)
                    : formatStatValue(stat.value, stat.format)}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
