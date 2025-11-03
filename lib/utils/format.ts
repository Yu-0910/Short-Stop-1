export function formatDecimal(value: number | null | undefined, decimals = 3): string {
  if (value === null || value === undefined || isNaN(value)) return "-"
  return value.toFixed(decimals)
}

export function formatInteger(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "-"
  return Math.round(value).toString()
}

export function formatPercent(value: number | null | undefined, decimals = 1): string {
  if (value === null || value === undefined || isNaN(value)) return "-"
  return `${(value * 100).toFixed(decimals)}%`
}

export function formatSalary(value: number | null | undefined): string {
  if (value === null || value === undefined) return "-"
  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(1)}億円`
  }
  if (value >= 10000) {
    return `${(value / 10000).toFixed(0)}万円`
  }
  return `${value}円`
}

export function formatStatValue(value: number | null | undefined, format: string): string {
  switch (format) {
    case "decimal3":
      return formatDecimal(value, 3)
    case "decimal1":
      return formatDecimal(value, 1)
    case "integer":
      return formatInteger(value)
    case "percent":
      return formatPercent(value)
    default:
      return formatDecimal(value, 3)
  }
}

export function formatAvg(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "—"
  const str = value.toFixed(3)
  // Remove leading 0 from 0.316 to get .316
  return str.replace(/^0/, "")
}
