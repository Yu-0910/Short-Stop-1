"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Bebas_Neue, Noto_Sans_JP } from "next/font/google"

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas-neue" })
const noto = Noto_Sans_JP({ weight: ["900"], subsets: ["latin"], variable: "--font-noto-sans-jp" })

type LeaderRow = { rank: 1 | 2 | 3; name: string; team: string; teamName: string; value: string | number }
type LeadersConfig = {
  top3Metrics: string[]
  miniMetrics: string[]
  leaders: Record<string, LeaderRow[]>
}

type StandingRow = {
  pos: number; name: string; abbr: string; w: number; l: number; pct: number;
  runs: number; ops: string; avg: string; hr: number; obp: string; slg: string;
  isod: string; isop: string; bb_rate_hit: string; k_rate_hit: string; bb_k_diff_hit: string;
  runs_allowed: number; era: string; cg: number; bb_rate_pitch: string; k_rate_pitch: string; k_bb_diff_pitch: string;
}

const data: {
  battersCL: LeadersConfig
  pitchersCL: LeadersConfig
  battersPL: LeadersConfig
  pitchersPL: LeadersConfig
  standings: { cl: StandingRow[]; pl: StandingRow[] }
} = {
  battersCL: {
    top3Metrics: ["OPS", "打率", "本塁打"],
    miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
    leaders: {
      OPS: [
        { rank: 1, name: "山田 哲人", team: "S", teamName: "ヤクルト", value: "1.045" },
        { rank: 2, name: "佐藤 輝明", team: "T", teamName: "阪神", value: "0.998" },
        { rank: 3, name: "坂本 勇人", team: "G", teamName: "巨人", value: "0.975" },
      ],
      "打率": [
        { rank: 1, name: "森下 翔太", team: "T", teamName: "阪神", value: ".342" },
        { rank: 2, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: ".333" },
        { rank: 3, name: "牧 秀悟", team: "DB", teamName: "DeNA", value: ".326" },
      ],
      "本塁打": [
        { rank: 1, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: 44 },
        { rank: 2, name: "岡本 和真", team: "G", teamName: "巨人", value: 40 },
        { rank: 3, name: "牧 秀悟", team: "DB", teamName: "DeNA", value: 35 },
      ],
      "出塁率": [{ rank: 1, name: "近本 光司", team: "T", teamName: "阪神", value: ".420" }],
      "長打率": [{ rank: 1, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: ".620" }],
      "打点": [{ rank: 1, name: "岡本 和真", team: "G", teamName: "巨人", value: 112 }],
      "安打": [{ rank: 1, name: "大山 悠輔", team: "T", teamName: "阪神", value: 178 }],
      "盗塁": [{ rank: 1, name: "近本 光司", team: "T", teamName: "阪神", value: 38 }],
    },
  },
  pitchersCL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "被打率", "WHIP", "QS", "HLD"],
    leaders: {
      "最多勝": [
        { rank: 1, name: "青柳 晃洋", team: "T", teamName: "阪神", value: 15 },
        { rank: 2, name: "戸郷 翔征", team: "G", teamName: "巨人", value: 14 },
        { rank: 3, name: "今永 昇太", team: "DB", teamName: "DeNA", value: 13 },
      ],
      "防御率": [
        { rank: 1, name: "大瀬良 大地", team: "C", teamName: "広島", value: "1.98" },
        { rank: 2, name: "小笠原 慎之介", team: "D", teamName: "中日", value: "2.11" },
        { rank: 3, name: "山崎 伊織", team: "G", teamName: "巨人", value: "2.25" },
      ],
      "セーブ": [
        { rank: 1, name: "湯浅 京己", team: "T", teamName: "阪神", value: 37 },
        { rank: 2, name: "マルティネス", team: "D", teamName: "中日", value: 33 },
        { rank: 3, name: "山﨑 康晃", team: "DB", teamName: "DeNA", value: 30 },
      ],
      "奪三振": [{ rank: 1, name: "才木 浩人", team: "T", teamName: "阪神", value: 188 }],
      "被打率": [{ rank: 1, name: "戸郷 翔征", team: "G", teamName: "巨人", value: ".202" }],
      "WHIP": [{ rank: 1, name: "大瀬良 大地", team: "C", teamName: "広島", value: "0.95" }],
      "QS": [{ rank: 1, name: "今永 昇太", team: "DB", teamName: "DeNA", value: 21 }],
      "HLD": [{ rank: 1, name: "清水 昇", team: "S", teamName: "ヤクルト", value: 35 }],
    },
  },
  battersPL: {
    top3Metrics: ["OPS", "打率", "本塁打"],
    miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
    leaders: {
      OPS: [
        { rank: 1, name: "森 友哉", team: "Bs", teamName: "オリックス", value: "1.025" },
        { rank: 2, name: "浅村 栄斗", team: "E", teamName: "楽天", value: "0.980" },
        { rank: 3, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: "0.972" },
      ],
      "打率": [
        { rank: 1, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: ".341" },
        { rank: 2, name: "吉田 正尚", team: "Bs", teamName: "オリックス", value: ".333" },
        { rank: 3, name: "中村 奨吾", team: "M", teamName: "ロッテ", value: ".328" },
      ],
      "本塁打": [
        { rank: 1, name: "山川 穂高", team: "H", teamName: "ソフトバンク", value: 43 },
        { rank: 2, name: "浅村 栄斗", team: "E", teamName: "楽天", value: 39 },
        { rank: 3, name: "杉本 裕太郎", team: "Bs", teamName: "オリックス", value: 34 },
      ],
      "出塁率": [{ rank: 1, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: ".430" }],
      "長打率": [{ rank: 1, name: "山川 穂高", team: "H", teamName: "ソフトバンク", value: ".610" }],
      "打点": [{ rank: 1, name: "浅村 栄斗", team: "E", teamName: "楽天", value: 118 }],
      "安打": [{ rank: 1, name: "中村 奨吾", team: "M", teamName: "ロッテ", value: 176 }],
      "盗塁": [{ rank: 1, name: "周東 佑京", team: "H", teamName: "ソフトバンク", value: 42 }],
    },
  },
  pitchersPL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "被打率", "WHIP", "QS", "HLD"],
    leaders: {
      "最多勝": [
        { rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: 16 },
        { rank: 2, name: "朗希", team: "M", teamName: "ロッテ", value: 15 },
        { rank: 3, name: "則本 昂大", team: "E", teamName: "楽天", value: 14 },
      ],
      "防御率": [
        { rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: "1.75" },
        { rank: 2, name: "佐々木 朗希", team: "M", teamName: "ロッテ", value: "1.92" },
        { rank: 3, name: "東 克樹", team: "DB", teamName: "DeNA", value: "2.05" },
      ],
      "セーブ": [
        { rank: 1, name: "平良 海馬", team: "L", teamName: "西武", value: 36 },
        { rank: 2, name: "益田 直也", team: "M", teamName: "ロッテ", value: 32 },
        { rank: 3, name: "松井 裕樹", team: "E", teamName: "楽天", value: 31 },
      ],
      "奪三振": [{ rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: 210 }],
      "被打率": [{ rank: 1, name: "佐々木 朗希", team: "M", teamName: "ロッテ", value: ".185" }],
      "WHIP": [{ rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: "0.82" }],
      "QS": [{ rank: 1, name: "東 克樹", team: "DB", teamName: "DeNA", value: 22 }],
      "HLD": [{ rank: 1, name: "平良 海馬", team: "L", teamName: "西武", value: 34 }],
    },
  },
  standings: {
    cl: [
      { pos: 1, name: "阪神", abbr: "T", w: 85, l: 55, pct: .607, runs: 612, ops: ".735", avg: ".263", hr: 112, obp: ".340", slg: ".395", isod: ".077", isop: ".132", bb_rate_hit: "9.2%", k_rate_hit: "18.5%", bb_k_diff_hit: "-9.3%", runs_allowed: 498, era: "2.93", cg: 6, bb_rate_pitch: "7.2%", k_rate_pitch: "22.5%", k_bb_diff_pitch: "15.3%" },
      { pos: 2, name: "広島", abbr: "C", w: 79, l: 61, pct: .564, runs: 544, ops: ".702", avg: ".257", hr: 98, obp: ".328", slg: ".374", isod: ".071", isop: ".118", bb_rate_hit: "8.1%", k_rate_hit: "20.1%", bb_k_diff_hit: "-12.0%", runs_allowed: 512, era: "3.08", cg: 8, bb_rate_pitch: "7.9%", k_rate_pitch: "21.1%", k_bb_diff_pitch: "13.2%" },
      { pos: 3, name: "DeNA", abbr: "DB", w: 75, l: 65, pct: .536, runs: 538, ops: ".710", avg: ".256", hr: 110, obp: ".329", slg: ".381", isod: ".073", isop: ".125", bb_rate_hit: "8.9%", k_rate_hit: "21.2%", bb_k_diff_hit: "-12.3%", runs_allowed: 520, era: "3.15", cg: 7, bb_rate_pitch: "7.5%", k_rate_pitch: "22.2%", k_bb_diff_pitch: "14.7%" },
      { pos: 4, name: "巨人", abbr: "G", w: 71, l: 69, pct: .507, runs: 521, ops: ".690", avg: ".252", hr: 102, obp: ".321", slg: ".369", isod: ".069", isop: ".117", bb_rate_hit: "7.9%", k_rate_hit: "22.3%", bb_k_diff_hit: "-14.4%", runs_allowed: 542, era: "3.28", cg: 4, bb_rate_pitch: "8.2%", k_rate_pitch: "20.9%", k_bb_diff_pitch: "12.7%" },
      { pos: 5, name: "ヤクルト", abbr: "S", w: 62, l: 78, pct: .443, runs: 509, ops: ".681", avg: ".247", hr: 96, obp: ".318", slg: ".363", isod: ".071", isop: ".116", bb_rate_hit: "8.5%", k_rate_hit: "21.5%", bb_k_diff_hit: "-13.0%", runs_allowed: 585, era: "3.65", cg: 3, bb_rate_pitch: "8.7%", k_rate_pitch: "21.5%", k_bb_diff_pitch: "12.8%" },
      { pos: 6, name: "中日", abbr: "D", w: 55, l: 85, pct: .393, runs: 468, ops: ".650", avg: ".241", hr: 78, obp: ".309", slg: ".341", isod: ".068", isop: ".109", bb_rate_hit: "8.0%", k_rate_hit: "20.8%", bb_k_diff_hit: "-12.8%", runs_allowed: 612, era: "3.79", cg: 2, bb_rate_pitch: "9.2%", k_rate_pitch: "20.5%", k_bb_diff_pitch: "11.3%" },
    ],
    pl: [
      { pos: 1, name: "オリックス", abbr: "Bs", w: 86, l: 54, pct: .614, runs: 589, ops: ".742", avg: ".267", hr: 118, obp: ".344", slg: ".398", isod: ".077", isop: ".135", bb_rate_hit: "9.0%", k_rate_hit: "19.5%", bb_k_diff_hit: "-10.5%", runs_allowed: 472, era: "2.85", cg: 7, bb_rate_pitch: "6.9%", k_rate_pitch: "23.1%", k_bb_diff_pitch: "16.2%" },
      { pos: 2, name: "ソフトバンク", abbr: "H", w: 80, l: 60, pct: .571, runs: 575, ops: ".735", avg: ".262", hr: 115, obp: ".339", slg: ".396", isod: ".077", isop: ".134", bb_rate_hit: "8.7%", k_rate_hit: "20.1%", bb_k_diff_hit: "-11.4%", runs_allowed: 490, era: "2.96", cg: 6, bb_rate_pitch: "7.4%", k_rate_pitch: "22.8%", k_bb_diff_pitch: "15.4%" },
      { pos: 3, name: "楽天", abbr: "E", w: 74, l: 66, pct: .529, runs: 530, ops: ".705", avg: ".255", hr: 102, obp: ".331", slg: ".374", isod: ".076", isop: ".124", bb_rate_hit: "8.5%", k_rate_hit: "21.0%", bb_k_diff_hit: "-12.5%", runs_allowed: 515, era: "3.10", cg: 5, bb_rate_pitch: "7.7%", k_rate_pitch: "22.0%", k_bb_diff_pitch: "14.3%" },
      { pos: 4, name: "日本ハム", abbr: "F", w: 70, l: 70, pct: .500, runs: 512, ops: ".695", avg: ".251", hr: 96, obp: ".327", slg: ".368", isod: ".076", isop: ".118", bb_rate_hit: "8.3%", k_rate_hit: "21.7%", bb_k_diff_hit: "-13.4%", runs_allowed: 520, era: "3.22", cg: 4, bb_rate_pitch: "8.1%", k_rate_pitch: "21.5%", k_bb_diff_pitch: "13.4%" },
      { pos: 5, name: "ロッテ", abbr: "M", w: 63, l: 77, pct: .450, runs: 498, ops: ".670", avg: ".246", hr: 88, obp: ".318", slg: ".352", isod: ".072", isop: ".112", bb_rate_hit: "8.1%", k_rate_hit: "21.9%", bb_k_diff_hit: "-13.8%", runs_allowed: 560, era: "3.60", cg: 3, bb_rate_pitch: "8.5%", k_rate_pitch: "21.1%", k_bb_diff_pitch: "12.6%" },
      { pos: 6, name: "西武", abbr: "L", w: 56, l: 84, pct: .400, runs: 455, ops: ".640", avg: ".239", hr: 76, obp: ".307", slg: ".333", isod: ".068", isop: ".107", bb_rate_hit: "7.8%", k_rate_hit: "22.4%", bb_k_diff_hit: "-14.6%", runs_allowed: 605, era: "3.85", cg: 2, bb_rate_pitch: "9.0%", k_rate_pitch: "20.8%", k_bb_diff_pitch: "11.8%" },
    ],
  },
}

const TABS = [
  { key: 0, label: "セ打撃成績" },
  { key: 1, label: "セ投球成績" },
  { key: 2, label: "パ打撃成績" },
  { key: 3, label: "パ投球成績" },
  { key: 4, label: "セ順位表" },
  { key: 5, label: "パ順位表" },
]

export default function LeadersPage() {
  const [active, setActive] = useState(0)
  const [forceMobile, setForceMobile] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touch = useRef<{ startX: number; dx: number } | null>(null)

  useEffect(() => {
    document.body.classList.toggle("force-mobile", forceMobile)
  }, [forceMobile])

  // keyboard nav on tabs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActive((v) => Math.min(5, v + 1))
      if (e.key === "ArrowLeft") setActive((v) => Math.max(0, v - 1))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { startX: e.touches[0].clientX, dx: 0 }
  }
  const onTouchMove = (e: React.TouchEvent) => {
    if (!touch.current) return
    touch.current.dx = e.touches[0].clientX - touch.current.startX
  }
  const onTouchEnd = () => {
    if (!touch.current) return
    const dx = touch.current.dx
    touch.current = null
    if (Math.abs(dx) < 50) return
    if (dx < 0) setActive((v) => Math.min(5, v + 1))
    else setActive((v) => Math.max(0, v - 1))
  }

  useEffect(() => {
    console.info("LeadersPage init", { panels: 6 })
  }, [])

  return (
    <div className={`${noto.variable} ${bebas.variable} v0-mobile-fixed`}>
      <div className="sticky top-0 z-20 border-b border-[#333] bg-[linear-gradient(135deg,#000,#1a1a1a)]/95 backdrop-blur">
        <nav className="grid grid-cols-3 sm:grid-cols-6 gap-1 p-2">
          {TABS.map((t, idx) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={active === idx}
              aria-controls={`panel-${idx}`}
              className={`text-sm font-black py-2 px-2 border ${active === idx ? "bg-[#ffff44] text-black border-[#ffff44]" : "bg-transparent text-white border-[#333]"}`}
              onClick={() => setActive(idx)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      <div
        ref={sliderRef}
        className="overflow-hidden touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          <section id="panel-0" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <LeadersPanel title="セ・リーグ 打撃リーダー" sub="TOP3と主要指標" config={data.battersCL} />
          </section>
          <section id="panel-1" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <LeadersPanel title="セ・リーグ 投手リーダー" sub="TOP3と主要指標" config={data.pitchersCL} />
          </section>
          <section id="panel-2" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <LeadersPanel title="パ・リーグ 打撃リーダー" sub="TOP3と主要指標" config={data.battersPL} />
          </section>
          <section id="panel-3" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <LeadersPanel title="パ・リーグ 投手リーダー" sub="TOP3と主要指標" config={data.pitchersPL} />
          </section>
          <section id="panel-4" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <StandingsPanel title="セ・リーグ 順位表" rows={data.standings.cl} />
          </section>
          <section id="panel-5" className="w-full shrink-0 px-4 py-6 min-h-[70vh] bg-[linear-gradient(135deg,#000,#1a1a1a)]">
            <StandingsPanel title="パ・リーグ 順位表" rows={data.standings.pl} />
          </section>
        </div>
      </div>

      <div className="sticky bottom-2 z-20 mt-4 flex justify-center">
        <button
          className="text-sm font-black py-2 px-3 border border-[#555] bg-black/60 text-white hover:bg-black/80"
          onClick={() => setForceMobile((v) => !v)}
        >
          スマホ表示: {forceMobile ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  )
}

function LeadersPanel({ title, sub, config }: { title: string; sub: string; config: LeadersConfig }) {
  const { top3Metrics, miniMetrics, leaders } = config
  return (
    <div className="space-y-6">
      <PanelHeader title={title} sub={sub} />

      {/* TOP3 grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {top3Metrics.map((m) => (
          <Top3Card key={m} metric={m} rows={leaders[m] || []} />
        ))}
      </div>

      {/* Mini cards */}
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
        {miniMetrics.map((m) => {
          const row = (leaders[m] || [])[0]
          return row ? <MiniCard key={m} metric={m} item={row} /> : <MiniCard key={m} metric={m} />
        })}
      </div>
    </div>
  )
}

function PanelHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="space-y-1">
      <h2 className="text-white font-black text-2xl sm:text-3xl flex items-center gap-3">
        <span className="inline-block w-2 h-6 bg-[#ffff44]" />
        {title}
      </h2>
      <p className="text-[#bdbdbd] text-sm">{sub}</p>
    </header>
  )
}

function Top3Card({ metric, rows }: { metric: string; rows: LeaderRow[] }) {
  return (
    <div className="border border-[#555] bg-black/40">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#333]">
        <span className={`${bebas.className} text-black bg-[#ffff44] px-2 py-0.5 text-lg leading-none`}>TOP3</span>
        <span className="text-[#ffff44] font-black">{metric}</span>
      </div>
      <div>
        {rows.slice(0, 3).map((r) => (
          <LeaderRowView key={r.rank + r.name} row={r} />
        ))}
      </div>
    </div>
  )
}

function LeaderRowView({ row }: { row: LeaderRow }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 border-t border-[#333]">
      <span className={`${bebas.className} text-white text-2xl w-8 text-center`}>{row.rank}</span>
      <span className={`w-1.5 h-6 shrink-0 ${`team-${row.team}`}`} />
      <div className="flex-1 min-w-0 text-white font-black truncate">{row.name}</div>
      <div className={`${bebas.className} text-white text-2xl tabular-nums`}>{row.value}</div>
    </div>
  )
}

function MiniCard({ metric, item }: { metric: string; item?: LeaderRow }) {
  return (
    <div className="border border-[#333] bg-black/30 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className={`${bebas.className} text-black bg-[#ffff44] px-1.5 leading-none`}>1位</span>
        <span className="text-[#ffff44] font-black text-sm">{metric}</span>
      </div>
      {item ? (
        <div className="flex items-center gap-3">
          <span className={`w-1.5 h-6 shrink-0 ${`team-${item.team}`}`} />
          <div className="flex-1 min-w-0 text-white font-black truncate">{item.name}</div>
          <div className={`${bebas.className} text-white text-xl tabular-nums`}>{item.value}</div>
        </div>
      ) : (
        <div className="text-[#bdbdbd] text-sm">データなし</div>
      )}
    </div>
  )
}

function StandingsPanel({ title, rows }: { title: string; rows: StandingRow[] }) {
  const header = [
    "順", "チーム", "得点", "OPS", "打率", "本塁打", "出塁率", "長打率", "IsoD", "IsoP",
    "BB％", "K％", "BB－K％", "失点", "防御率", "完投", "BB％(投)", "K％(投)", "K－BB％(投)",
  ]
  return (
    <div className="space-y-4">
      <PanelHeader title={title} sub="Sticky列＋横スクロール" />
      <div className="overflow-auto">
        <table className="min-w-[1900px] border border-[#333] text-white">
          <thead>
            <tr>
              {header.map((h, i) => {
                const sticky = i === 0 ? "sticky left-0" : i === 1 ? "sticky left-[36px]" : ""
                const size = i === 0 ? "w-[36px] min-w-[36px] px-0 text-center" : i === 1 ? "w-[112px] min-w-[112px]" : ""
                const vertical = i >= 2 ? "vertical-header h-28 w-10 px-1 py-2" : "px-2 py-2"
                return (
                  <th
                    key={h}
                    className={`${vertical} ${size} border-r border-[#333] ${sticky} z-10 bg-[#ffff44] text-black`}
                  >
                    {h}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.abbr} className="odd:bg-white/5">
                <td className="px-0 py-2 text-center border-t border-r border-[#333] sticky left-0 bg-[#0f0f0f] z-10 w-[36px] min-w-[36px]">{r.pos}</td>
                <td className="px-2 py-2 border-t border-r border-[#333] sticky left-[36px] bg-[#0f0f0f] z-10 whitespace-nowrap w-[112px] min-w-[112px] truncate">
                  <span className={`inline-block align-middle w-1.5 h-4 mr-2 ${`team-${r.abbr}`}`} />
                  {r.name}
                </td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.runs}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.ops}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.avg}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.hr}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.obp}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.slg}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.isod}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.isop}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.bb_rate_hit}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.k_rate_hit}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.bb_k_diff_hit}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.runs_allowed}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.era}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.cg}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.bb_rate_pitch}</td>
                <td className="px-2 py-2 text-center border-t border-r border-[#333]">{r.k_rate_pitch}</td>
                <td className="px-2 py-2 text-center border-t border-[#333]">{r.k_bb_diff_pitch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
