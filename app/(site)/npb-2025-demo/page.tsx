"use client"

import Head from "next/head"
import { useEffect } from "react"

type LeaderRow = { rank: 1 | 2 | 3; name: string; team: string; teamName: string; value: string | number }
type LeadersConfig = { top3Metrics: string[]; miniMetrics: string[]; leaders: Record<string, LeaderRow[]> }
type StandingRow = {
  pos: number; name: string; abbr: string; w: number; l: number; pct: number;
  runs: number; ops: string; avg: string; hr: number; obp: string; slg: string;
  isod: string; isop: string; bb_rate_hit: string; k_rate_hit: string; bb_k_diff_hit: string;
  runs_allowed: number; era: string; cg: number; bb_rate_pitch: string; k_rate_pitch: string; k_bb_diff_pitch: string;
}

const data: {
  battersCL: LeadersConfig;
  pitchersCL: LeadersConfig;
  battersPL: LeadersConfig;
  pitchersPL: LeadersConfig;
  standings: { cl: StandingRow[]; pl: StandingRow[] };
} = {
  battersCL: {
    top3Metrics: ["OPS", "打率", "本塁打"],
    miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
    leaders: {
      OPS: [
        { rank: 1, name: "山田 太郎", team: "S", teamName: "ヤクルト", value: "1.045" },
        { rank: 2, name: "佐藤 健", team: "T", teamName: "阪神", value: "0.998" },
        { rank: 3, name: "坂本 勇人", team: "G", teamName: "巨人", value: "0.975" },
      ],
      打率: [
        { rank: 1, name: "森下 翔太", team: "T", teamName: "阪神", value: ".342" },
        { rank: 2, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: ".333" },
        { rank: 3, name: "牧 秀悟", team: "DB", teamName: "DeNA", value: ".326" },
      ],
      本塁打: [
        { rank: 1, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: 44 },
        { rank: 2, name: "岡本 和真", team: "G", teamName: "巨人", value: 40 },
        { rank: 3, name: "牧 秀悟", team: "DB", teamName: "DeNA", value: 35 },
      ],
      出塁率: [{ rank: 1, name: "近本 光司", team: "T", teamName: "阪神", value: ".420" }],
      長打率: [{ rank: 1, name: "村上 宗隆", team: "S", teamName: "ヤクルト", value: ".620" }],
      打点: [{ rank: 1, name: "岡本 和真", team: "G", teamName: "巨人", value: 112 }],
      安打: [{ rank: 1, name: "大山 悠輔", team: "T", teamName: "阪神", value: 178 }],
      盗塁: [{ rank: 1, name: "近本 光司", team: "T", teamName: "阪神", value: 38 }],
    },
  },
  pitchersCL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "被打率", "WHIP", "QS", "HLD"],
    leaders: {
      最多勝: [
        { rank: 1, name: "青柳 晃洋", team: "T", teamName: "阪神", value: 15 },
        { rank: 2, name: "戸郷 翔征", team: "G", teamName: "巨人", value: 14 },
        { rank: 3, name: "今永 昇太", team: "DB", teamName: "DeNA", value: 13 },
      ],
      防御率: [
        { rank: 1, name: "大瀬良 大地", team: "C", teamName: "広島", value: "1.98" },
        { rank: 2, name: "小笠原 慎之介", team: "D", teamName: "中日", value: "2.11" },
        { rank: 3, name: "山﨑 伊織", team: "G", teamName: "巨人", value: "2.25" },
      ],
      セーブ: [
        { rank: 1, name: "湯浅 京己", team: "T", teamName: "阪神", value: 37 },
        { rank: 2, name: "マルティネス", team: "D", teamName: "中日", value: 33 },
        { rank: 3, name: "山﨑 康晃", team: "DB", teamName: "DeNA", value: 30 },
      ],
      奪三振: [{ rank: 1, name: "才木 浩人", team: "T", teamName: "阪神", value: 188 }],
      被打率: [{ rank: 1, name: "戸郷 翔征", team: "G", teamName: "巨人", value: ".202" }],
      WHIP: [{ rank: 1, name: "大瀬良 大地", team: "C", teamName: "広島", value: "0.95" }],
      QS: [{ rank: 1, name: "今永 昇太", team: "DB", teamName: "DeNA", value: 21 }],
      HLD: [{ rank: 1, name: "清水 昇", team: "S", teamName: "ヤクルト", value: 35 }],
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
      打率: [
        { rank: 1, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: ".341" },
        { rank: 2, name: "マルティネス", team: "F", teamName: "日本ハム", value: ".330" },
        { rank: 3, name: "森 友哉", team: "Bs", teamName: "オリックス", value: ".326" },
      ],
      本塁打: [
        { rank: 1, name: "浅村 栄斗", team: "E", teamName: "楽天", value: 38 },
        { rank: 2, name: "山川 穂高", team: "H", teamName: "ソフトバンク", value: 36 },
        { rank: 3, name: "万波 中正", team: "F", teamName: "日本ハム", value: 33 },
      ],
      出塁率: [{ rank: 1, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: ".430" }],
      長打率: [{ rank: 1, name: "山川 穂高", team: "H", teamName: "ソフトバンク", value: ".610" }],
      打点: [{ rank: 1, name: "浅村 栄斗", team: "E", teamName: "楽天", value: 108 }],
      安打: [{ rank: 1, name: "近藤 健介", team: "H", teamName: "ソフトバンク", value: 182 }],
      盗塁: [{ rank: 1, name: "周東 佑京", team: "H", teamName: "ソフトバンク", value: 47 }],
    },
  },
  pitchersPL: {
    top3Metrics: ["最多勝", "防御率", "セーブ"],
    miniMetrics: ["奪三振", "被打率", "WHIP", "QS", "HLD"],
    leaders: {
      最多勝: [
        { rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: 16 },
        { rank: 2, name: "佐々木 朗希", team: "M", teamName: "ロッテ", value: 15 },
        { rank: 3, name: "有原 航平", team: "H", teamName: "ソフトバンク", value: 14 },
      ],
      防御率: [
        { rank: 1, name: "佐々木 朗希", team: "M", teamName: "ロッテ", value: "1.72" },
        { rank: 2, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: "1.88" },
        { rank: 3, name: "上沢 直之", team: "F", teamName: "日本ハム", value: "2.12" },
      ],
      セーブ: [
        { rank: 1, name: "益田 直也", team: "M", teamName: "ロッテ", value: 36 },
        { rank: 2, name: "平野 佳寿", team: "Bs", teamName: "オリックス", value: 32 },
        { rank: 3, name: "モイネロ", team: "H", teamName: "ソフトバンク", value: 30 },
      ],
      奪三振: [{ rank: 1, name: "佐々木 朗希", team: "M", teamName: "ロッテ", value: 212 }],
      被打率: [{ rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: ".198" }],
      WHIP: [{ rank: 1, name: "上沢 直之", team: "F", teamName: "日本ハム", value: "0.92" }],
      QS: [{ rank: 1, name: "山本 由伸", team: "Bs", teamName: "オリックス", value: 22 }],
      HLD: [{ rank: 1, name: "宮西 尚生", team: "F", teamName: "日本ハム", value: 34 }],
    },
  },
  standings: {
    cl: [
      { pos: 1, name: "阪神タイガース", abbr: "T", w: 84, l: 56, pct: .600, runs: 612, ops: ".760", avg: ".257", hr: 128, obp: ".338", slg: ".422", isod: ".081", isop: ".165", bb_rate_hit: "9.2%", k_rate_hit: "17.8%", bb_k_diff_hit: "-8.6%", runs_allowed: 498, era: "2.94", cg: 6, bb_rate_pitch: "7.4%", k_rate_pitch: "23.5%", k_bb_diff_pitch: "16.1%" },
      { pos: 2, name: "読売ジャイアンツ", abbr: "G", w: 80, l: 60, pct: .571, runs: 585, ops: ".735", avg: ".251", hr: 142, obp: ".330", slg: ".405", isod: ".079", isop: ".154", bb_rate_hit: "8.7%", k_rate_hit: "19.5%", bb_k_diff_hit: "-10.8%", runs_allowed: 512, era: "3.12", cg: 4, bb_rate_pitch: "8.1%", k_rate_pitch: "22.0%", k_bb_diff_pitch: "13.9%" },
      { pos: 3, name: "横浜DeNAベイスターズ", abbr: "DB", w: 74, l: 66, pct: .529, runs: 560, ops: ".740", avg: ".255", hr: 150, obp: ".327", slg: ".413", isod: ".072", isop: ".158", bb_rate_hit: "8.0%", k_rate_hit: "21.0%", bb_k_diff_hit: "-13.0%", runs_allowed: 540, era: "3.35", cg: 2, bb_rate_pitch: "8.5%", k_rate_pitch: "21.8%", k_bb_diff_pitch: "13.3%" },
      { pos: 4, name: "東京ヤクルトスワローズ", abbr: "S", w: 70, l: 70, pct: .500, runs: 548, ops: ".728", avg: ".249", hr: 145, obp: ".324", slg: ".404", isod: ".075", isop: ".155", bb_rate_hit: "8.9%", k_rate_hit: "21.5%", bb_k_diff_hit: "-12.6%", runs_allowed: 552, era: "3.44", cg: 3, bb_rate_pitch: "8.8%", k_rate_pitch: "22.2%", k_bb_diff_pitch: "13.4%" },
      { pos: 5, name: "広島東洋カープ", abbr: "C", w: 64, l: 76, pct: .457, runs: 502, ops: ".690", avg: ".243", hr: 110, obp: ".311", slg: ".379", isod: ".068", isop: ".136", bb_rate_hit: "7.6%", k_rate_hit: "20.9%", bb_k_diff_hit: "-13.3%", runs_allowed: 568, era: "3.70", cg: 5, bb_rate_pitch: "9.1%", k_rate_pitch: "21.6%", k_bb_diff_pitch: "12.5%" },
      { pos: 6, name: "中日ドラゴンズ", abbr: "D", w: 56, l: 84, pct: .400, runs: 440, ops: ".650", avg: ".235", hr: 90, obp: ".300", slg: ".350", isod: ".065", isop: ".115", bb_rate_hit: "7.0%", k_rate_hit: "21.8%", bb_k_diff_hit: "-14.8%", runs_allowed: 620, era: "3.95", cg: 1, bb_rate_pitch: "9.5%", k_rate_pitch: "20.2%", k_bb_diff_pitch: "10.7%" },
    ],
    pl: [
      { pos: 1, name: "オリックス・バファローズ", abbr: "Bs", w: 86, l: 54, pct: .614, runs: 610, ops: ".770", avg: ".259", hr: 140, obp: ".340", slg: ".430", isod: ".081", isop: ".171", bb_rate_hit: "9.5%", k_rate_hit: "18.2%", bb_k_diff_hit: "-8.7%", runs_allowed: 480, era: "2.88", cg: 7, bb_rate_pitch: "7.2%", k_rate_pitch: "24.0%", k_bb_diff_pitch: "16.8%" },
      { pos: 2, name: "福岡ソフトバンクホークス", abbr: "H", w: 82, l: 58, pct: .586, runs: 598, ops: ".755", avg: ".257", hr: 150, obp: ".336", slg: ".419", isod: ".079", isop: ".162", bb_rate_hit: "8.8%", k_rate_hit: "19.0%", bb_k_diff_hit: "-10.2%", runs_allowed: 505, era: "3.05", cg: 4, bb_rate_pitch: "8.0%", k_rate_pitch: "22.8%", k_bb_diff_pitch: "14.8%" },
      { pos: 3, name: "北海道日本ハムファイターズ", abbr: "F", w: 74, l: 66, pct: .529, runs: 560, ops: ".735", avg: ".252", hr: 135, obp: ".329", slg: ".406", isod: ".077", isop: ".154", bb_rate_hit: "8.3%", k_rate_hit: "20.2%", bb_k_diff_hit: "-11.9%", runs_allowed: 545, era: "3.28", cg: 3, bb_rate_pitch: "8.6%", k_rate_pitch: "22.1%", k_bb_diff_pitch: "13.5%" },
      { pos: 4, name: "千葉ロッテマリーンズ", abbr: "M", w: 68, l: 72, pct: .486, runs: 522, ops: ".700", avg: ".244", hr: 120, obp: ".315", slg: ".385", isod: ".071", isop: ".141", bb_rate_hit: "7.9%", k_rate_hit: "21.0%", bb_k_diff_hit: "-13.1%", runs_allowed: 560, era: "3.50", cg: 2, bb_rate_pitch: "9.0%", k_rate_pitch: "21.5%", k_bb_diff_pitch: "12.5%" },
      { pos: 5, name: "東北楽天ゴールデンイーグルス", abbr: "E", w: 62, l: 78, pct: .443, runs: 510, ops: ".695", avg: ".242", hr: 118, obp: ".312", slg: ".383", isod: ".070", isop: ".141", bb_rate_hit: "7.6%", k_rate_hit: "21.6%", bb_k_diff_hit: "-14.0%", runs_allowed: 590, era: "3.62", cg: 1, bb_rate_pitch: "9.2%", k_rate_pitch: "21.0%", k_bb_diff_pitch: "11.8%" },
      { pos: 6, name: "埼玉西武ライオンズ", abbr: "L", w: 54, l: 86, pct: .386, runs: 468, ops: ".660", avg: ".238", hr: 105, obp: ".305", slg: ".355", isod: ".067", isop: ".117", bb_rate_hit: "7.1%", k_rate_hit: "22.2%", bb_k_diff_hit: "-15.1%", runs_allowed: 640, era: "4.05", cg: 2, bb_rate_pitch: "9.8%", k_rate_pitch: "20.0%", k_bb_diff_pitch: "10.2%" },
    ],
  },
}

const STANDING_EXTRA_COLUMNS = [
  { label: "得点", key: "runs" },
  { label: "OPS", key: "ops" },
  { label: "打率", key: "avg" },
  { label: "本塁打", key: "hr" },
  { label: "出塁率", key: "obp" },
  { label: "長打率", key: "slg" },
  { label: "IsoD", key: "isod" },
  { label: "IsoP", key: "isop" },
  { label: "BB%", key: "bb_rate_hit" },
  { label: "K%", key: "k_rate_hit" },
  { label: "BB-K%", key: "bb_k_diff_hit" },
  { label: "失点", key: "runs_allowed" },
  { label: "防御率", key: "era" },
  { label: "完投", key: "cg" },
  { label: "BB%(投)", key: "bb_rate_pitch" },
  { label: "K%(投)", key: "k_rate_pitch" },
  { label: "K-BB%(投)", key: "k_bb_diff_pitch" },
] as const

export default function Npb2025DemoPage() {
  useEffect(() => {
    const el = (tag: string, props: any = {}, children: any[] = []) => {
      const e = document.createElement(tag)
      Object.assign(e, props)
      if (props.className) e.setAttribute("class", props.className)
      for (const c of children) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c)
      return e
    }

    const renderLeaderRows = (rows: LeaderRow[]) => {
      const wrap = el("div", { className: "rows" })
      rows.forEach((r) => {
        wrap.appendChild(
          el("div", { className: "row" }, [
            el("div", { className: "rank" }, [String(r.rank)]),
            el("div", { className: `teambar team-${r.team}` }),
            (() => {
              const link = document.createElement("a")
              link.className = "name-link"
              link.href = `/player/${encodeURIComponent(r.name)}`
              link.textContent = r.name
              link.title = `${r.name} の選手ページへ`
              // Touch affordance: larger tap target via padding within name cell
              const nameCell = document.createElement("div")
              nameCell.className = "name"
              nameCell.appendChild(link)
              return nameCell
            })(),
            el("div", { className: "value" }, [String(r.value)]),
          ]),
        )
      })
      return wrap
    }

    const renderLeaders = (mountId: string, cfg: LeadersConfig) => {
      const mount = document.getElementById(mountId)
      if (!mount) return
      mount.textContent = ""
      const top = document.createElement("div")
      top.className = "grid-top3"
      cfg.top3Metrics.forEach((m) => {
        top.appendChild(
          el("div", { className: "card" }, [
            el("div", { className: "card-header" }, [
              el("div", { className: "badge" }, ["TOP3"]),
              el("div", { className: "metric" }, [m]),
            ]),
            renderLeaderRows(cfg.leaders[m] || []),
          ]),
        )
      })
      const mini = el("div", { className: "grid-mini" })
      cfg.miniMetrics.forEach((m) => {
        const rows = cfg.leaders[m] || []
        if (rows.length === 0) return
        mini.appendChild(
          el("div", { className: "card mini" }, [
            el("div", { className: "card-header" }, [
              el("div", { className: "badge" }, ["1位"]),
              el("div", { className: "metric" }, [m]),
            ]),
            renderLeaderRows([rows[0]]),
          ]),
        )
      })
      mount.appendChild(top)
      mount.appendChild(mini)
    }

    const renderStandings = (tableId: string, rows: StandingRow[]) => {
      const table = document.getElementById(tableId) as HTMLTableElement | null
      if (!table) return
      table.textContent = ""
      const thead = document.createElement("thead")
      const hdrRow = document.createElement("tr")
      const baseHeaders = ["順位", "チーム", "勝", "敗", "勝率"]
      const headers = [...baseHeaders, ...STANDING_EXTRA_COLUMNS.map((c) => c.label)]
      headers.forEach((h, i) => {
        const th = document.createElement("th")
        if (i === 0) th.className = "sticky-col"
        if (i === 1) th.className = "sticky-col second"
        th.textContent = String(h)
        hdrRow.appendChild(th)
      })
      thead.appendChild(hdrRow)
      const tbody = document.createElement("tbody")
      const safe = (v: any) => (v === undefined || v === null || v === "" ? "—" : v)
      rows.forEach((r) => {
        const tr = document.createElement("tr")
        const cells: any[] = [
          r.pos,
          r.name,
          r.w,
          r.l,
          r && r.pct != null ? Number(r.pct).toFixed(3) : "—",
          ...STANDING_EXTRA_COLUMNS.map((col) => safe((r as any)[col.key])),
        ]
        cells.forEach((v, i) => {
          const td = document.createElement("td")
          if (i === 0) td.className = "sticky-col"
          if (i === 1) td.className = "sticky-col second"
          td.textContent = String(v)
          tr.appendChild(td)
        })
        tbody.appendChild(tr)
      })
      table.appendChild(thead)
      table.appendChild(tbody)
    }

    // Initialize
    renderLeaders("batter-leaders-cl", data.battersCL)
    renderLeaders("pitcher-leaders-cl", data.pitchersCL)
    renderLeaders("batter-leaders-pl", data.battersPL)
    renderLeaders("pitcher-leaders-pl", data.pitchersPL)
    renderStandings("standings-cl", data.standings.cl)
    renderStandings("standings-pl", data.standings.pl)

    // Tabs/Slider
    const track = document.getElementById("track") as HTMLElement | null
    const tabs = Array.from(document.querySelectorAll(".tab")) as HTMLButtonElement[]
    const panels = Array.from(document.querySelectorAll(".panel")) as HTMLElement[]
    if (track) track.style.width = `${panels.length * 100}%`
    panels.forEach((p) => (p.style.flex = "0 0 100%"))
    let index = 0
    const go = (i: number) => {
      index = Math.max(0, Math.min(panels.length - 1, i))
      if (track) track.style.transform = `translateX(${-100 * index}%)`
      tabs.forEach((t, ti) => t.setAttribute("aria-selected", String(ti === index)))
    }
    tabs.forEach((t, i) => t.addEventListener("click", () => go(i)))
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") go(index + 1)
      if (e.key === "ArrowLeft") go(index - 1)
    })
    let startX: number | null = null
    const viewport = document.getElementById("viewport")
    viewport?.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX }, { passive: true })
    viewport?.addEventListener(
      "touchend",
      (e) => {
        if (startX != null) {
          const dx = (e.changedTouches[0]?.clientX ?? startX) - startX
          if (Math.abs(dx) > 50) {
            if (dx < 0) go(index + 1)
            else go(index - 1)
          }
          startX = null
        }
      },
      { passive: true },
    )
  }, [])

  return (
    <div className="npb-demo">
      <Head>
        <title>NPB Leaders & Standings 2025 Demo</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Noto+Sans+JP:wght@900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <header className="topbar">
        <div className="npb-container" style={{ paddingBottom: 12 }}>
          <div className="title">
            <h1>NPB セ/パ 打撃・投球リーダー＆順位表 2025</h1>
          </div>
          <div className="sub">濃いダーク背景＋鮮やかな黄色（#ffff00）で統一</div>
        </div>
        <nav className="tabs npb-container" role="tablist" aria-label="モード切替">
          <button className="tab" role="tab" aria-selected="true" aria-controls="panel-0" id="tab-0">
            セ打撃成績
          </button>
          <button className="tab" role="tab" aria-selected="false" aria-controls="panel-1" id="tab-1">
            セ投球成績
          </button>
          <button className="tab" role="tab" aria-selected="false" aria-controls="panel-2" id="tab-2">
            パ打撃成績
          </button>
          <button className="tab" role="tab" aria-selected="false" aria-controls="panel-3" id="tab-3">
            パ投球成績
          </button>
          <button className="tab" role="tab" aria-selected="false" aria-controls="panel-4" id="tab-4">
            セ順位表
          </button>
          <button className="tab" role="tab" aria-selected="false" aria-controls="panel-5" id="tab-5">
            パ順位表
          </button>
        </nav>
      </header>

      <main className="npb-container">
        <div className="viewport" id="viewport">
          <div className="track" id="track" style={{ willChange: "transform" }}>
            <section className="panel" id="panel-0">
              <div className="title">
                <h2>セ・リーグ 打撃リーダー</h2>
              </div>
              <div className="sub">2025年 ダミーデータ</div>
              <div id="batter-leaders-cl" />
            </section>
            <section className="panel" id="panel-1">
              <div className="title">
                <h2>セ・リーグ 投球リーダー</h2>
              </div>
              <div className="sub">2025年 ダミーデータ</div>
              <div id="pitcher-leaders-cl" />
            </section>
            <section className="panel" id="panel-2">
              <div className="title">
                <h2>パ・リーグ 打撃リーダー</h2>
              </div>
              <div className="sub">2025年 ダミーデータ</div>
              <div id="batter-leaders-pl" />
            </section>
            <section className="panel" id="panel-3">
              <div className="title">
                <h2>パ・リーグ 投球リーダー</h2>
              </div>
              <div className="sub">2025年 ダミーデータ</div>
              <div id="pitcher-leaders-pl" />
            </section>
            <section className="panel" id="panel-4">
              <div className="title">
                <h2>セ・リーグ 順位表</h2>
              </div>
              <div className="sub">2025年 ダミーデータ（先頭2列 sticky）</div>
              <div className="table-scroll">
                <table className="table" id="standings-cl" />
              </div>
            </section>
            <section className="panel" id="panel-5">
              <div className="title">
                <h2>パ・リーグ 順位表</h2>
              </div>
              <div className="sub">2025年 ダミーデータ（先頭2列 sticky）</div>
              <div className="table-scroll">
                <table className="table" id="standings-pl" />
              </div>
            </section>
          </div>
        </div>
      </main>

      <style jsx global>{`
        .npb-demo { min-height: 100vh; color: #fff; background: linear-gradient(135deg, #000, #1a1a1a); font-family: 'Noto Sans JP', system-ui, -apple-system, Segoe UI, Roboto, sans-serif; font-weight: 900 }
        .npb-demo :where(.npb-container) { max-width: 1200px; margin: 0 auto; padding: 16px 16px 48px }
        .npb-demo h1, .npb-demo h2, .npb-demo h3 { margin: 0 }
        .npb-demo .title { display: flex; align-items: center; gap: 10px; margin: 0 0 8px }
        .npb-demo .title::before { content: ""; display: inline-block; width: 6px; height: 1.1em; background: #ffff00 }
        .npb-demo .sub { color: #bdbdbd; font-weight: 700; font-size: 12px; letter-spacing: .02em }
        .npb-demo .topbar { position: sticky; top: 0; z-index: 50; backdrop-filter: blur(6px); background: linear-gradient(135deg, rgba(0,0,0,.7), rgba(26,26,26,.7)); border-bottom: 1px solid #333 }
        .npb-demo .tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 10px }
        @media (max-width: 860px) { .npb-demo .tabs { grid-template-columns: repeat(2, 1fr) } }
        @media (max-width: 520px) { .npb-demo .tabs { grid-template-columns: 1fr } }
        .npb-demo .tab { appearance: none; border: 1px solid #333; padding: 10px 12px; color: #fff; background: #0a0a0a; font-weight: 900; cursor: pointer; text-align: center; letter-spacing: .02em; transition: transform .08s ease, background .2s ease, color .2s ease, border-color .2s ease }
        .npb-demo .tab[aria-selected="true"] { background: #ffff00; color: #000; border-color: #ffff00 }
        .npb-demo .tab:focus { outline: 2px solid #ffff00; outline-offset: 2px }
        .npb-demo .viewport { overflow: hidden }
        .npb-demo .track { display: flex; transform: translateX(0); transition: transform .35s cubic-bezier(.22,.61,.36,1) }
        .npb-demo .panel { width: 100%; padding: 16px; border-left: 1px solid #333 }
        .npb-demo .panel:first-child { border-left: none }
        .npb-demo .grid-top3 { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 12px; margin-top: 12px }
        @media (max-width: 1200px) { .npb-demo .grid-top3 { grid-template-columns: repeat(2,1fr) } }
        @media (max-width: 640px) { .npb-demo .grid-top3 { grid-template-columns: 1fr } }
        .npb-demo .card { background: #111; border: 1px solid #555; padding: 12px; box-shadow: 0 6px 20px rgba(0,0,0,.35) }
        .npb-demo .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px }
        .npb-demo .badge { background: #ffff00; color: #000; padding: 2px 8px; font-family: 'Bebas Neue', system-ui, sans-serif; font-size: 18px; letter-spacing: .5px }
        .npb-demo .metric { color: #ffff00; font-size: 14px; font-weight: 900 }
        .npb-demo .rows { display: grid; gap: 8px }
        .npb-demo .row { display: grid; grid-template-columns: 36px 6px 1fr max-content; align-items: center; gap: 10px }
        .npb-demo .rank { width: 36px; text-align: center; background: #0a0a0a; border: 1px solid #333; padding: 4px 0; font-family: 'Bebas Neue', system-ui, sans-serif; font-size: 20px }
        .npb-demo .teambar { width: 6px; height: 24px }
        .npb-demo .name { font-weight: 900 }
        .npb-demo .name-link { color: inherit; text-decoration: none; padding: 4px 2px; display: inline-block }
        .npb-demo .name-link:hover, .npb-demo .name-link:focus { color: #ffff00; outline: none }
        .npb-demo .value { font-family: 'Bebas Neue', system-ui, sans-serif; font-size: 22px; letter-spacing: .5px; font-variant-numeric: tabular-nums }
        .npb-demo .grid-mini { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 10px; margin-top: 14px }
        @media (max-width: 960px) { .npb-demo .grid-mini { grid-template-columns: repeat(2,1fr) } }
        @media (max-width: 560px) { .npb-demo .grid-mini { grid-template-columns: 1fr } }
        .npb-demo .mini .row { grid-template-columns: 28px 6px 1fr max-content }
        .npb-demo .mini .rank { width: 28px; font-size: 16px }
        .npb-demo .mini .value { font-size: 18px }
        .npb-demo .table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid #555; box-shadow: 0 6px 20px rgba(0,0,0,.35) }
        .npb-demo .table { width: 100%; min-width: 1900px; border-collapse: collapse; border: 1px solid #333 }
        .npb-demo .table thead th { background: #ffff00; color: #000; white-space: nowrap; padding: 8px; border-right: 1px solid #111; text-align: center }
        .npb-demo .table tbody td { padding: 8px; text-align: center; white-space: nowrap; font-size: .9rem; border-top: 1px solid #333; border-right: 1px solid #333; font-variant-numeric: tabular-nums }
        .npb-demo .table tbody tr:nth-child(even) { background: rgba(255,255,255,.05) }
        :root { --rank-col-width: 56px; --team-col-width: 140px }
        .npb-demo .table th:nth-child(1), .npb-demo .table td:nth-child(1) { min-width: var(--rank-col-width); width: var(--rank-col-width) }
        .npb-demo .table th:nth-child(2), .npb-demo .table td:nth-child(2) { min-width: var(--team-col-width); width: var(--team-col-width) }
        .npb-demo .table thead th.sticky-col { position: sticky; left: 0; z-index: 4 }
        .npb-demo .table thead th.sticky-col.second { left: calc(var(--rank-col-width) + 4px) }
        .npb-demo .table tbody td.sticky-col { position: sticky; left: 0; background: #1a1a1a; z-index: 3; box-shadow: 2px 0 0 rgba(0,0,0,.65) inset }
        .npb-demo .table tbody td.sticky-col.second { left: calc(var(--rank-col-width) + 4px) }
        .npb-demo .team-T { background: #ffde00 }
        .npb-demo .team-H { background: #ffdb00 }
        .npb-demo .team-G { background: #ff6600 }
        .npb-demo .team-DB { background: #0067c0 }
        .npb-demo .team-C { background: #d60718 }
        .npb-demo .team-D { background: #004ea2 }
        .npb-demo .team-S { background: #2bbb3f }
        .npb-demo .team-Bs { background: #b79e51 }
        .npb-demo .team-M { background: #222 }
        .npb-demo .team-F { background: #0077c8 }
        .npb-demo .team-E { background: #7a0019 }
        .npb-demo .team-L { background: #004098 }
        .npb-demo .team-Hs { background: #ffdb00 }
        @media (max-width: 480px) { .npb-demo .npb-container { padding: 10px 10px 36px } .npb-demo .card { padding: 10px } .npb-demo .table thead th, .npb-demo .table tbody td { padding: 6px 8px } }
      `}</style>
    </div>
  )
}
