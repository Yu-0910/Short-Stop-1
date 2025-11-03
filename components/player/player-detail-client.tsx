"use client"

import { useEffect, useRef } from "react"
import type { Player, SeasonStats } from "@/lib/data/schemas"
import { formatAvg } from "@/lib/utils/format"

interface PlayerDetailClientProps {
  player: Player
  stats: SeasonStats[]
}

export function PlayerDetailClient({ player, stats }: PlayerDetailClientProps) {
  const tableScrollRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLInputElement>(null)

  const careerHighYear = stats.reduce((max, stat) => (stat.OPS > max.OPS ? stat : max), stats[0])

  const careerHighStats = {
    OPS: Math.max(...stats.map((s) => s.OPS)),
    AVG: Math.max(...stats.map((s) => s.AVG)),
    HR: Math.max(...stats.map((s) => s.HR)),
    RBI: Math.max(...stats.map((s) => s.RBI)),
    OBP: Math.max(...stats.map((s) => s.OBP)),
    SLG: Math.max(...stats.map((s) => s.SLG)),
  }

  useEffect(() => {
    const tableScroll = tableScrollRef.current
    const slider = sliderRef.current

    if (!tableScroll || !slider) return

    const syncSlider = () => {
      const maxScroll = tableScroll.scrollWidth - tableScroll.clientWidth

      if (maxScroll <= 0) {
        slider.disabled = true
        slider.value = "0"
        return
      }

      slider.disabled = false
      const scrollPercent = (tableScroll.scrollLeft / maxScroll) * 100
      slider.value = scrollPercent.toString()
    }

    const handleSliderInput = () => {
      const maxScroll = tableScroll.scrollWidth - tableScroll.clientWidth
      const scrollPosition = (maxScroll * Number.parseInt(slider.value)) / 100
      tableScroll.scrollLeft = scrollPosition
    }

    tableScroll.addEventListener("scroll", syncSlider)
    slider.addEventListener("input", handleSliderInput)

    syncSlider()

    const handleResize = () => {
      syncSlider()
    }
    window.addEventListener("resize", handleResize)

    return () => {
      tableScroll.removeEventListener("scroll", syncSlider)
      slider.removeEventListener("input", handleSliderInput)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const calculateAge = (birthDate: string) => {
    const birth = new Date(birthDate)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  const formatBirthDate = (birthDate: string) => {
    const date = new Date(birthDate)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const age = calculateAge(birthDate)
    return `${year}年${month}月${day}日（${age}歳）`
  }

  return (
    <div className="player-detail-container">
      <h1 className="player-name">{player.name}</h1>

      <div className="player-info">
        <table className="info-table">
          <tbody>
            <tr>
              <td className="label-cell">生年月日</td>
              <td>{player.birth ? formatBirthDate(player.birth) : "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">出身地</td>
              <td>{player.born || "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">プロ入り</td>
              <td>{player.draft || "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">経歴</td>
              <td>{player.career || "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">生涯年俸</td>
              <td>{player.lifetimeSalary || "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">チーム成績</td>
              <td>{player.teamAchievements || "—"}</td>
            </tr>
            <tr>
              <td className="label-cell">FA取得（推定）</td>
              <td>{player.freeAgent || "—"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="section-title">キャリアハイの打撃成績（{careerHighYear?.year || "—"}年）</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-title">OPS</div>
          <div className="stat-body">
            <div className="stat-value">{formatAvg(careerHighStats.OPS)}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
        <div className="stat-card">
          <div className="stat-title">打率</div>
          <div className="stat-body">
            <div className="stat-value">{formatAvg(careerHighStats.AVG)}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
        <div className="stat-card">
          <div className="stat-title">本塁打</div>
          <div className="stat-body">
            <div className="stat-value">{careerHighStats.HR}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
        <div className="stat-card">
          <div className="stat-title">打点</div>
          <div className="stat-body">
            <div className="stat-value">{careerHighStats.RBI}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
        <div className="stat-card">
          <div className="stat-title">出塁率</div>
          <div className="stat-body">
            <div className="stat-value">{formatAvg(careerHighStats.OBP)}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
        <div className="stat-card">
          <div className="stat-title">長打率</div>
          <div className="stat-body">
            <div className="stat-value">{formatAvg(careerHighStats.SLG)}</div>
          </div>
          <div className="stat-foot"></div>
        </div>
      </div>

      <h2 className="section-title">通算の打撃成績</h2>
      <div className="career-stats">
        <div className="stats-scroll-wrapper">
          <div className="table-scroll" ref={tableScrollRef}>
            <table className="stats-table">
              <thead>
                <tr>
                  <th className="year-header">年度</th>
                  <th className="age-header">年齢</th>
                  <th>年俸</th>
                  <th>OPS</th>
                  <th>打率</th>
                  <th>安打</th>
                  <th>本塁打</th>
                  <th>打点</th>
                  <th>試合</th>
                  <th>打席</th>
                  <th>打数</th>
                  <th className="vertical-header">
                    <span>
                      出
                      <br />
                      塁
                      <br />率
                    </span>
                  </th>
                  <th className="vertical-header">
                    <span>
                      長
                      <br />
                      打
                      <br />率
                    </span>
                  </th>
                  <th>得点</th>
                  <th>二塁打</th>
                  <th>三塁打</th>
                  <th>盗塁</th>
                  <th>盗塁死</th>
                  <th>四球</th>
                  <th>三振</th>
                  <th>IsoP</th>
                  <th>IsoD</th>
                  <th>BB%</th>
                  <th>K%</th>
                  <th>BB/K</th>
                  <th>犠打</th>
                  <th>犠飛</th>
                  <th>死球</th>
                </tr>
              </thead>
              <tbody>
                {stats
                  .sort((a, b) => b.year - a.year)
                  .map((stat, index) => (
                    <tr key={`${stat.year}-${index}`} className={index % 2 === 0 ? "even-row" : ""}>
                      <td className="year-column">{stat.year}</td>
                      <td className="age-column">{stat.age || "—"}</td>
                      <td>—</td>
                      <td className="num num-avg">{formatAvg(stat.OPS)}</td>
                      <td className="num num-avg">{formatAvg(stat.AVG)}</td>
                      <td className="num">{stat.H}</td>
                      <td className="num">{stat.HR}</td>
                      <td className="num">{stat.RBI}</td>
                      <td className="num">{stat.G}</td>
                      <td className="num">{stat.PA}</td>
                      <td className="num">{stat.AB}</td>
                      <td className="num num-avg">{formatAvg(stat.OBP)}</td>
                      <td className="num num-avg">{formatAvg(stat.SLG)}</td>
                      <td className="num">{stat.R || "—"}</td>
                      <td className="num">{stat["2B"]}</td>
                      <td className="num">{stat["3B"]}</td>
                      <td className="num">{stat.SB}</td>
                      <td className="num">{stat.CS}</td>
                      <td className="num">{stat.BB}</td>
                      <td className="num">{stat.SO}</td>
                      <td className="num num-avg">{stat.IsoP ? formatAvg(stat.IsoP) : "—"}</td>
                      <td className="num num-avg">{stat.IsoD ? formatAvg(stat.IsoD) : "—"}</td>
                      <td className="num">{stat["BB%"]?.toFixed(1) || "—"}</td>
                      <td className="num">{stat["K%"]?.toFixed(1) || "—"}</td>
                      <td className="num">{stat["BB/K"]?.toFixed(2) || "—"}</td>
                      <td className="num">{stat.SH || "—"}</td>
                      <td className="num">{stat.SF || "—"}</td>
                      <td className="num">{stat.HBP || "—"}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <div className="scroll-controls">
            <input
              ref={sliderRef}
              id="career-stats-slider"
              className="scroll-slider"
              type="range"
              min="0"
              max="100"
              step="1"
              defaultValue="0"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
