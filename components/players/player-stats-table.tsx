"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatAvg } from "@/lib/utils/format"
import type { SeasonStats, CareerStats } from "@/lib/data/schemas"

interface PlayerStatsTableProps {
  seasonStats: SeasonStats[]
  careerStats?: CareerStats
}

export function PlayerStatsTable({ seasonStats }: PlayerStatsTableProps) {
  const [view] = useState<"season" | "career">("season")

  if (seasonStats.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">データがありません</div>
    )
  }

  return (
    <div>
      <h2 className="text-xl font-black mb-4 border-l-4 border-red-500 pl-3">
        通算 打撃成績
      </h2>
      <Table className="stats-table" containerClassName="table-scroll">
        <TableHeader>
          <TableRow>
            <TableHead className="year-header sticky left-0 bg-yellow-400 text-black font-black z-10">
              年度
            </TableHead>
            <TableHead className="age-header sticky left-[70px] bg-yellow-400 text-black font-black z-10">
              年齢
            </TableHead>
            <TableHead className="bg-yellow-400 text-black font-black vertical-header">
              OPS
            </TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">打率</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">安打</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">本塁打</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">打点</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">試合</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">打席</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">打数</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">出塁率</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">長打率</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">得点</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">二塁打</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">三塁打</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">盗塁</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">四球</TableHead>
            <TableHead className="bg-yellow-400 text-black font-black">三振</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {seasonStats.map((stat) => (
            <TableRow key={`${stat.playerId}-${stat.year}`}>
              <TableCell className="year-column sticky left-0 bg-yellow-400 text-black font-black z-10">
                {stat.year}
              </TableCell>
              <TableCell className="age-column sticky left-[70px] bg-background z-10">
                {stat.age}
              </TableCell>
              <TableCell className="num num-avg">{formatAvg(stat.OPS)}</TableCell>
              <TableCell className="num num-avg">{formatAvg(stat.AVG)}</TableCell>
              <TableCell className="num">{stat.H}</TableCell>
              <TableCell className="num">{stat.HR}</TableCell>
              <TableCell className="num">{stat.RBI}</TableCell>
              <TableCell className="num">{stat.G}</TableCell>
              <TableCell className="num">{stat.PA}</TableCell>
              <TableCell className="num">{stat.AB}</TableCell>
              <TableCell className="num num-avg">{formatAvg(stat.OBP)}</TableCell>
              <TableCell className="num num-avg">{formatAvg(stat.SLG)}</TableCell>
              <TableCell className="num">{stat.R}</TableCell>
              <TableCell className="num">{stat["2B"]}</TableCell>
              <TableCell className="num">{stat["3B"]}</TableCell>
              <TableCell className="num">{stat.SB}</TableCell>
              <TableCell className="num">{stat.BB}</TableCell>
              <TableCell className="num">{stat.SO}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

