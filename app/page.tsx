"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import playersData from "@/data/json/players.json"
import statsSeasonData from "@/data/json/stats_season.json"

type Rank = 1 | 2 | 3
type LeaderRow = { rank: Rank; name: string; team: string; teamName: string; value: string | number }
type LeadersConfig = {
  top3Metrics: string[]
  miniMetrics: string[]
  leaders: Record<string, LeaderRow[]>
}
type StandingRow = {
  pos: number
  name: string
  abbr: string
  runs: number
  ops: string
  avg: string
  hr: number
  obp: string
  slg: string
  isod: string
  isop: string
  bb_rate_hit: string
  k_rate_hit: string
  bb_k_diff_hit: string
  runs_allowed: number
  era: string
  cg: number
  bb_rate_pitch: string
  k_rate_pitch: string
  k_bb_diff_pitch: string
}

function generateRankings() {
  // Get latest season stats for each player
  const latestStats = statsSeasonData.reduce(
    (acc, stat) => {
      if (!acc[stat.playerId] || stat.year > acc[stat.playerId].year) {
        acc[stat.playerId] = stat
      }
      return acc
    },
    {} as Record<string, (typeof statsSeasonData)[0]>,
  )

  // Create leader rows
  const leaders: LeaderRow[] = Object.values(latestStats).map((stat) => {
    const player = playersData.find((p) => p.id === stat.playerId)
    return {
      name: player?.name || "不明",
      team: player?.teamId || "?",
      teamName: getTeamName(player?.teamId || ""),
      ops: stat.OPS,
      avg: stat.AVG,
      hr: stat.HR,
      rbi: stat.RBI,
      h: stat.H,
      sb: stat.SB,
      obp: stat.OBP,
      slg: stat.SLG,
    }
  })

  // Sort and create rankings for each metric
  const createRanking = (metric: keyof (typeof leaders)[0], format: (v: any) => string | number) => {
    return leaders
      .sort((a, b) => Number(b[metric]) - Number(a[metric]))
      .slice(0, 3)
      .map((leader, index) => ({
        rank: (index + 1) as Rank,
        name: leader.name,
        team: leader.team,
        teamName: leader.teamName,
        value: format(leader[metric]),
      }))
  }

  return {
    OPS: createRanking("ops", (v) => Number(v).toFixed(3)),
    打率: createRanking("avg", (v) => Number(v).toFixed(3)),
    本塁打: createRanking("hr", (v) => v),
    出塁率: createRanking("obp", (v) => Number(v).toFixed(3)),
    長打率: createRanking("slg", (v) => Number(v).toFixed(3)),
    打点: createRanking("rbi", (v) => v),
    安打: createRanking("h", (v) => v),
    盗塁: createRanking("sb", (v) => v),
  }
}

function getTeamName(teamId: string): string {
  const teamNames: Record<string, string> = {
    T: "阪神",
    G: "巨人",
    DB: "DeNA",
    C: "広島",
    D: "中日",
    S: "ヤクルト",
    Bs: "オリックス",
    M: "ロッテ",
    F: "日本ハム",
    E: "楽天",
    L: "西武",
    Hs: "ソフトバンク",
  }
  return teamNames[teamId] || teamId
}

const realLeaders = generateRankings()

const data = {
  battersCL: {
    top3Metrics: ["OPS", "打率", "本塁打"],
    miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
    leaders: realLeaders,
  },
  pitchersCL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "与四球", "K-BB%", "WHIP", "被打率"],
    leaders: {
      最多勝: [
        { rank: 1 as Rank, name: "投手A", team: "T", teamName: "阪神", value: 15 },
        { rank: 2 as Rank, name: "投手B", team: "G", teamName: "巨人", value: 14 },
        { rank: 3 as Rank, name: "投手C", team: "C", teamName: "広島", value: 13 },
      ],
      防御率: [
        { rank: 1 as Rank, name: "投手D", team: "DB", teamName: "DeNA", value: "1.98" },
        { rank: 2 as Rank, name: "投手E", team: "S", teamName: "ヤクルト", value: "2.12" },
        { rank: 3 as Rank, name: "投手F", team: "D", teamName: "中日", value: "2.25" },
      ],
      セーブ: [
        { rank: 1 as Rank, name: "投手G", team: "C", teamName: "広島", value: 38 },
        { rank: 2 as Rank, name: "投手H", team: "T", teamName: "阪神", value: 36 },
        { rank: 3 as Rank, name: "投手I", team: "G", teamName: "巨人", value: 34 },
      ],
      奪三振: [{ rank: 1 as Rank, name: "投手J", team: "T", teamName: "阪神", value: 201 }],
      与四球: [{ rank: 1 as Rank, name: "投手K", team: "D", teamName: "中日", value: 28 }],
      "K-BB%": [{ rank: 1 as Rank, name: "投手L", team: "G", teamName: "巨人", value: "18.5%" }],
      WHIP: [{ rank: 1 as Rank, name: "投手M", team: "DB", teamName: "DeNA", value: "0.98" }],
      被打率: [{ rank: 1 as Rank, name: "投手N", team: "S", teamName: "ヤクルト", value: ".201" }],
    },
  },
  battersPL: {
    top3Metrics: ["OPS", "打率", "本塁打"],
    miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
    leaders: realLeaders,
  },
  pitchersPL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "与四球", "K-BB%", "WHIP", "被打率"],
    leaders: {
      最多勝: [
        { rank: 1 as Rank, name: "投手P1", team: "Bs", teamName: "オリックス", value: 16 },
        { rank: 2 as Rank, name: "投手P2", team: "L", teamName: "西武", value: 14 },
        { rank: 3 as Rank, name: "投手P3", team: "E", teamName: "楽天", value: 13 },
      ],
      防御率: [
        { rank: 1 as Rank, name: "投手P4", team: "Hs", teamName: "ソフトバンク", value: "1.85" },
        { rank: 2 as Rank, name: "投手P5", team: "M", teamName: "ロッテ", value: "2.05" },
        { rank: 3 as Rank, name: "投手P6", team: "F", teamName: "日本ハム", value: "2.18" },
      ],
      セーブ: [
        { rank: 1 as Rank, name: "投手P7", team: "Bs", teamName: "オリックス", value: 40 },
        { rank: 2 as Rank, name: "投手P8", team: "L", teamName: "西武", value: 37 },
        { rank: 3 as Rank, name: "投手P9", team: "E", teamName: "楽天", value: 35 },
      ],
      奪三振: [{ rank: 1 as Rank, name: "投手P10", team: "Hs", teamName: "ソフトバンク", value: 215 }],
      与四球: [{ rank: 1 as Rank, name: "投手P11", team: "M", teamName: "ロッテ", value: 25 }],
      "K-BB%": [{ rank: 1 as Rank, name: "投手P12", team: "Bs", teamName: "オリックス", value: "19.2%" }],
      WHIP: [{ rank: 1 as Rank, name: "投手P13", team: "F", teamName: "日本ハム", value: "0.95" }],
      被打率: [{ rank: 1 as Rank, name: "投手P14", team: "L", teamName: "西武", value: ".198" }],
    },
  },
  standings: {
    cl: [
      {
        pos: 1,
        name: "阪神",
        abbr: "T",
        runs: 640,
        ops: ".730",
        avg: ".257",
        hr: 121,
        obp: ".326",
        slg: ".404",
        isod: ".069",
        isop: ".147",
        bb_rate_hit: "9.1%",
        k_rate_hit: "19.8%",
        bb_k_diff_hit: "-10.7pt",
        runs_allowed: 520,
        era: "2.89",
        cg: 5,
        bb_rate_pitch: "7.4%",
        k_rate_pitch: "22.5%",
        k_bb_diff_pitch: "+15.1pt",
      },
      {
        pos: 2,
        name: "広島",
        abbr: "C",
        runs: 612,
        ops: ".718",
        avg: ".254",
        hr: 118,
        obp: ".321",
        slg: ".397",
        isod: ".067",
        isop: ".143",
        bb_rate_hit: "8.5%",
        k_rate_hit: "20.3%",
        bb_k_diff_hit: "-11.8pt",
        runs_allowed: 535,
        era: "3.01",
        cg: 6,
        bb_rate_pitch: "7.1%",
        k_rate_pitch: "23.0%",
        k_bb_diff_pitch: "+15.9pt",
      },
      {
        pos: 3,
        name: "巨人",
        abbr: "G",
        runs: 598,
        ops: ".710",
        avg: ".251",
        hr: 115,
        obp: ".318",
        slg: ".392",
        isod: ".067",
        isop: ".141",
        bb_rate_hit: "8.3%",
        k_rate_hit: "20.8%",
        bb_k_diff_hit: "-12.5pt",
        runs_allowed: 548,
        era: "3.12",
        cg: 4,
        bb_rate_pitch: "7.5%",
        k_rate_pitch: "22.1%",
        k_bb_diff_pitch: "+14.6pt",
      },
      {
        pos: 4,
        name: "DeNA",
        abbr: "DB",
        runs: 585,
        ops: ".705",
        avg: ".249",
        hr: 110,
        obp: ".315",
        slg: ".390",
        isod: ".066",
        isop: ".141",
        bb_rate_hit: "8.1%",
        k_rate_hit: "21.2%",
        bb_k_diff_hit: "-13.1pt",
        runs_allowed: 560,
        era: "3.25",
        cg: 3,
        bb_rate_pitch: "7.8%",
        k_rate_pitch: "21.5%",
        k_bb_diff_pitch: "+13.7pt",
      },
      {
        pos: 5,
        name: "ヤクルト",
        abbr: "S",
        runs: 572,
        ops: ".698",
        avg: ".246",
        hr: 105,
        obp: ".312",
        slg: ".386",
        isod: ".066",
        isop: ".140",
        bb_rate_hit: "7.9%",
        k_rate_hit: "21.8%",
        bb_k_diff_hit: "-13.9pt",
        runs_allowed: 575,
        era: "3.38",
        cg: 2,
        bb_rate_pitch: "8.1%",
        k_rate_pitch: "20.9%",
        k_bb_diff_pitch: "+12.8pt",
      },
      {
        pos: 6,
        name: "中日",
        abbr: "D",
        runs: 545,
        ops: ".685",
        avg: ".242",
        hr: 98,
        obp: ".308",
        slg: ".377",
        isod: ".066",
        isop: ".135",
        bb_rate_hit: "7.6%",
        k_rate_hit: "22.5%",
        bb_k_diff_hit: "-14.9pt",
        runs_allowed: 595,
        era: "3.52",
        cg: 1,
        bb_rate_pitch: "8.5%",
        k_rate_pitch: "20.2%",
        k_bb_diff_pitch: "+11.7pt",
      },
    ],
    pl: [
      {
        pos: 1,
        name: "オリックス",
        abbr: "Bs",
        runs: 650,
        ops: ".742",
        avg: ".261",
        hr: 135,
        obp: ".332",
        slg: ".410",
        isod: ".071",
        isop: ".149",
        bb_rate_hit: "9.4%",
        k_rate_hit: "20.0%",
        bb_k_diff_hit: "-10.6pt",
        runs_allowed: 510,
        era: "2.78",
        cg: 7,
        bb_rate_pitch: "7.0%",
        k_rate_pitch: "24.1%",
        k_bb_diff_pitch: "+17.1pt",
      },
      {
        pos: 2,
        name: "ソフトバンク",
        abbr: "Hs",
        runs: 635,
        ops: ".735",
        avg: ".258",
        hr: 130,
        obp: ".329",
        slg: ".406",
        isod: ".071",
        isop: ".148",
        bb_rate_hit: "9.2%",
        k_rate_hit: "20.3%",
        bb_k_diff_hit: "-11.1pt",
        runs_allowed: 525,
        era: "2.85",
        cg: 6,
        bb_rate_pitch: "7.2%",
        k_rate_pitch: "23.8%",
        k_bb_diff_pitch: "+16.6pt",
      },
      {
        pos: 3,
        name: "ロッテ",
        abbr: "M",
        runs: 618,
        ops: ".725",
        avg: ".255",
        hr: 125,
        obp: ".325",
        slg: ".400",
        isod: ".070",
        isop: ".145",
        bb_rate_hit: "8.9%",
        k_rate_hit: "20.8%",
        bb_k_diff_hit: "-11.9pt",
        runs_allowed: 540,
        era: "2.95",
        cg: 5,
        bb_rate_pitch: "7.5%",
        k_rate_pitch: "23.2%",
        k_bb_diff_pitch: "+15.7pt",
      },
      {
        pos: 4,
        name: "楽天",
        abbr: "E",
        runs: 605,
        ops: ".718",
        avg: ".252",
        hr: 120,
        obp: ".322",
        slg: ".396",
        isod: ".070",
        isop: ".144",
        bb_rate_hit: "8.7%",
        k_rate_hit: "21.2%",
        bb_k_diff_hit: "-12.5pt",
        runs_allowed: 555,
        era: "3.08",
        cg: 4,
        bb_rate_pitch: "7.8%",
        k_rate_pitch: "22.5%",
        k_bb_diff_pitch: "+14.7pt",
      },
      {
        pos: 5,
        name: "西武",
        abbr: "L",
        runs: 590,
        ops: ".710",
        avg: ".249",
        hr: 115,
        obp: ".318",
        slg: ".392",
        isod: ".069",
        isop: ".143",
        bb_rate_hit: "8.4%",
        k_rate_hit: "21.8%",
        bb_k_diff_hit: "-13.4pt",
        runs_allowed: 570,
        era: "3.22",
        cg: 3,
        bb_rate_pitch: "8.1%",
        k_rate_pitch: "21.8%",
        k_bb_diff_pitch: "+13.7pt",
      },
      {
        pos: 6,
        name: "日本ハム",
        abbr: "F",
        runs: 565,
        ops: ".695",
        avg: ".245",
        hr: 108,
        obp: ".313",
        slg: ".382",
        isod: ".068",
        isop: ".137",
        bb_rate_hit: "8.0%",
        k_rate_hit: "22.5%",
        bb_k_diff_hit: "-14.5pt",
        runs_allowed: 590,
        era: "3.45",
        cg: 2,
        bb_rate_pitch: "8.5%",
        k_rate_pitch: "20.8%",
        k_bb_diff_pitch: "+12.3pt",
      },
    ],
  },
}

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [forceMobile, setForceMobile] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)

  const tabs = [
    { id: "bat-cl", label: "セ打撃成績" },
    { id: "pit-cl", label: "セ投球成績" },
    { id: "bat-pl", label: "パ打撃成績" },
    { id: "pit-pl", label: "パ投球成績" },
    { id: "stand-cl", label: "セ順位表" },
    { id: "stand-pl", label: "パ順位表" },
  ]

  const handleTabClick = (index: number) => {
    setCurrentIndex(index)
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowLeft" && index > 0) {
      setCurrentIndex(index - 1)
    } else if (e.key === "ArrowRight" && index < tabs.length - 1) {
      setCurrentIndex(index + 1)
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const dx = touchEndX - touchStartX.current
    const dy = touchEndY - touchStartY.current

    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1)
      } else if (dx < 0 && currentIndex < tabs.length - 1) {
        setCurrentIndex(currentIndex + 1)
      }
    }
  }

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(calc(-${currentIndex} * 100%))`
    }
  }, [currentIndex])

  return (
    <div
      id="app-root"
      className={`min-h-screen bg-gradient-to-br from-black to-neutral-900 text-white ${forceMobile ? "force-mobile" : ""}`}
    >
      <div
        id="top-tabs"
        className="sticky top-0 z-40 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 p-2 bg-black/60 backdrop-blur border-b border-neutral-800"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={currentIndex === index}
            aria-controls={`panel-${tab.id}`}
            onClick={() => handleTabClick(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`px-3 py-2 text-sm font-bold tracking-wide uppercase border transition-colors ${
              currentIndex === index
                ? "bg-[#ffff44] text-black border-[#ffff44]"
                : "text-white border-neutral-700 hover:bg-[#ffff44]/10"
            }`}
            style={{ borderRadius: 0 }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div
          id="slider"
          ref={sliderRef}
          className="flex transition-transform duration-300 will-change-transform"
          style={{ width: `${tabs.length * 100}%` }}
        >
          {/* Panel 1: セ打撃成績 */}
          <section
            id="panel-bat-cl"
            role="tabpanel"
            aria-labelledby="tab-bat-cl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <LeadersPanel config={data.battersCL} />
          </section>

          {/* Panel 2: セ投球成績 */}
          <section
            id="panel-pit-cl"
            role="tabpanel"
            aria-labelledby="tab-pit-cl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <LeadersPanel config={data.pitchersCL} />
          </section>

          {/* Panel 3: パ打撃成績 */}
          <section
            id="panel-bat-pl"
            role="tabpanel"
            aria-labelledby="tab-bat-pl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <LeadersPanel config={data.battersPL} />
          </section>

          {/* Panel 4: パ投球成績 */}
          <section
            id="panel-pit-pl"
            role="tabpanel"
            aria-labelledby="tab-pit-pl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <LeadersPanel config={data.pitchersPL} />
          </section>

          {/* Panel 5: セ順位表 */}
          <section
            id="panel-stand-cl"
            role="tabpanel"
            aria-labelledby="tab-stand-cl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <StandingsTable standings={data.standings.cl} />
          </section>

          {/* Panel 6: パ順位表 */}
          <section
            id="panel-stand-pl"
            role="tabpanel"
            aria-labelledby="tab-stand-pl"
            className="w-full shrink-0 px-4 md:px-6 lg:px-8 py-6 md:py-8"
          >
            <StandingsTable standings={data.standings.pl} />
          </section>
        </div>
      </div>

      <button
        id="mobile-toggle"
        onClick={() => setForceMobile(!forceMobile)}
        className="fixed bottom-4 right-4 z-50 px-4 py-2 bg-[#ffff44] text-black font-bold text-sm border-2 border-black hover:bg-[#ffff44]/90 transition-colors"
        style={{ borderRadius: 0 }}
      >
        {forceMobile ? "デスクトップ表示" : "スマホ表示"}
      </button>

      <style jsx global>{`
        .force-mobile {
          max-width: 390px;
          margin: 0 auto;
        }
        .team-T {
          background-color: #ffde00;
        }
        .team-G {
          background-color: #ff6600;
        }
        .team-DB {
          background-color: #0067c0;
        }
        .team-C {
          background-color: #d60718;
        }
        .team-D {
          background-color: #004ea2;
        }
        .team-S {
          background-color: #2bbb3f;
        }
        .team-Bs {
          background-color: #b79e51;
        }
        .team-M {
          background-color: #222222;
        }
        .team-F {
          background-color: #0077c8;
        }
        .team-E {
          background-color: #7a0019;
        }
        .team-L {
          background-color: #004098;
        }
        .team-Hs {
          background-color: #ffdb00;
        }
      `}</style>
    </div>
  )
}

function LeadersPanel({ config }: { config: LeadersConfig }) {
  return (
    <div className="space-y-8">
      {/* TOP3 Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {config.top3Metrics.map((metric) => (
          <Top3Card key={metric} metric={metric} leaders={config.leaders[metric] || []} />
        ))}
      </div>

      {/* Mini Cards */}
      <div className="grid gap-3 lg:grid-cols-4 md:grid-cols-2 grid-cols-1">
        {config.miniMetrics.map((metric) => (
          <MiniCard key={metric} metric={metric} leader={config.leaders[metric]?.[0]} />
        ))}
      </div>
    </div>
  )
}

function Top3Card({ metric, leaders }: { metric: string; leaders: LeaderRow[] }) {
  return (
    <div className="border border-neutral-700 p-0" style={{ borderRadius: 0 }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-neutral-900 border-b border-neutral-700">
        <div className="w-1.5 h-6 bg-[#ffff44]" />
        <span className="text-base font-black font-bebas tracking-wider">TOP3</span>
        <span className="text-[#ffff44] font-bold">{metric}</span>
      </div>

      {/* List */}
      <div>
        {leaders.map((leader) => (
          <div
            key={leader.rank}
            className="flex items-center gap-3 px-4 py-3 border-t border-neutral-800 first:border-t-0"
          >
            <div
              className="min-w-[2.25rem] text-center font-black font-bebas bg-[#ffff44] text-black py-1"
              style={{ borderRadius: 0 }}
            >
              {leader.rank}
            </div>
            <div className={`w-1.5 self-stretch team-${leader.team}`} />
            <Link
              href={`/player/${encodeURIComponent(leader.name)}`}
              className="font-bold hover:text-[#ffff44] transition-colors"
            >
              {leader.name}
            </Link>
            <span className="ml-auto text-xl md:text-2xl font-bebas" style={{ fontVariantNumeric: "tabular-nums" }}>
              {leader.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MiniCard({ metric, leader }: { metric: string; leader?: LeaderRow }) {
  if (!leader) return null

  return (
    <div className="border border-neutral-700 p-0" style={{ borderRadius: 0 }}>
      {/* Header */}
      <div className="px-3 py-2 bg-neutral-900 border-b border-neutral-700 flex items-center gap-2">
        <span className="font-bold text-sm">{metric}</span>
        <span className="ml-auto text-xs font-black font-bebas bg-[#ffff44] text-black px-2 py-0.5">1位</span>
      </div>

      {/* Content */}
      <div className="flex items-center gap-3 px-3 py-2">
        <div className={`w-1.5 h-8 team-${leader.team}`} />
        <Link
          href={`/player/${encodeURIComponent(leader.name)}`}
          className="font-bold text-sm hover:text-[#ffff44] transition-colors"
        >
          {leader.name}
        </Link>
        <span className="ml-auto text-lg font-bebas" style={{ fontVariantNumeric: "tabular-nums" }}>
          {leader.value}
        </span>
      </div>
    </div>
  )
}

function StandingsTable({ standings }: { standings: StandingRow[] }) {
  return (
    <div className="overflow-auto border border-neutral-700" style={{ borderRadius: 0 }}>
      <table className="min-w-[1900px] text-sm w-full" style={{ fontVariantNumeric: "tabular-nums" }}>
        <thead>
          <tr className="bg-[#ffff44] text-black">
            <th className="sticky left-0 bg-[#ffff44] px-3 py-2 font-extrabold text-left z-10">順位</th>
            <th className="sticky left-[60px] bg-[#ffff44] px-3 py-2 font-extrabold text-left z-10">チーム</th>
            <th className="px-3 py-2 font-extrabold">得点</th>
            <th className="px-3 py-2 font-extrabold">OPS</th>
            <th className="px-3 py-2 font-extrabold">打率</th>
            <th className="px-3 py-2 font-extrabold">本塁打</th>
            <th className="px-3 py-2 font-extrabold">出塁率</th>
            <th className="px-3 py-2 font-extrabold">長打率</th>
            <th className="px-3 py-2 font-extrabold">IsoD</th>
            <th className="px-3 py-2 font-extrabold">IsoP</th>
            <th className="px-3 py-2 font-extrabold">BB%</th>
            <th className="px-3 py-2 font-extrabold">K%</th>
            <th className="px-3 py-2 font-extrabold">BB-K%</th>
            <th className="px-3 py-2 font-extrabold">失点</th>
            <th className="px-3 py-2 font-extrabold">防御率</th>
            <th className="px-3 py-2 font-extrabold">完投</th>
            <th className="px-3 py-2 font-extrabold">BB%(投)</th>
            <th className="px-3 py-2 font-extrabold">K%(投)</th>
            <th className="px-3 py-2 font-extrabold">K-BB%(投)</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row, index) => (
            <tr key={row.abbr} className={index % 2 === 0 ? "bg-neutral-900/40" : "bg-neutral-900/20"}>
              <td className="sticky left-0 bg-inherit px-3 py-2 whitespace-nowrap font-bold z-10">{row.pos}</td>
              <td className="sticky left-[60px] bg-inherit px-3 py-2 whitespace-nowrap font-bold z-10">{row.name}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.runs}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.ops}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.avg}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.hr}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.obp}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.slg}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.isod}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.isop}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.bb_rate_hit}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.k_rate_hit}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.bb_k_diff_hit}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.runs_allowed}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.era}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.cg}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.bb_rate_pitch}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.k_rate_pitch}</td>
              <td className="px-3 py-2 whitespace-nowrap text-center">{row.k_bb_diff_pitch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
