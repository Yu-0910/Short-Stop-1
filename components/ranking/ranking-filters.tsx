"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { LEAGUES } from "@/lib/constants/leagues"

interface RankingFiltersProps {
  availableYears: number[]
  category: string
}

export function RankingFilters({ availableYears, category }: RankingFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentYear = searchParams.get("year") || availableYears[0]?.toString()
  const currentLeague = searchParams.get("league") || "all"
  const currentQualified = searchParams.get("qualified") === "true"

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set(key, value)
    router.push(`/ranking/${category}?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap gap-4 items-end">
      <div className="space-y-2">
        <Label htmlFor="year">年度</Label>
        <Select value={currentYear} onValueChange={(v) => updateParams("year", v)}>
          <SelectTrigger id="year" className="w-[120px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {availableYears.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}年
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="league">リーグ</Label>
        <Select value={currentLeague} onValueChange={(v) => updateParams("league", v)}>
          <SelectTrigger id="league" className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(LEAGUES).map(([key, { label }]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="qualified"
          checked={currentQualified}
          onCheckedChange={(checked) => updateParams("qualified", checked ? "true" : "false")}
        />
        <Label htmlFor="qualified" className="cursor-pointer">
          規定打席以上
        </Label>
      </div>
    </div>
  )
}
