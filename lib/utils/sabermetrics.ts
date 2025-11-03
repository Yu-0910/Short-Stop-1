export function calculateOPS(obp: number, slg: number): number {
  return obp + slg
}

export function calculateAVG(h: number, ab: number): number {
  if (ab === 0) return 0
  return h / ab
}

export function calculateOBP(h: number, bb: number, hbp: number, ab: number, sf: number): number {
  const denominator = ab + bb + hbp + sf
  if (denominator === 0) return 0
  return (h + bb + hbp) / denominator
}

export function calculateSLG(h: number, doubles: number, triples: number, hr: number, ab: number): number {
  if (ab === 0) return 0
  const totalBases = h + doubles + 2 * triples + 3 * hr
  return totalBases / ab
}

export function calculateIsoP(slg: number, avg: number): number {
  return slg - avg
}

export function calculateIsoD(obp: number, avg: number): number {
  return obp - avg
}

export function calculateBBPercent(bb: number, pa: number): number {
  if (pa === 0) return 0
  return bb / pa
}

export function calculateKPercent(so: number, pa: number): number {
  if (pa === 0) return 0
  return so / pa
}

export function calculateBBPerK(bb: number, so: number): number {
  if (so === 0) return 0
  return bb / so
}
