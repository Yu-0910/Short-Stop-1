import { z } from "zod"

// Player schema
export const PlayerSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameKana: z.string().optional(),
  nameRoman: z.string().optional(),
  teamId: z.string(),
  positions: z.array(z.string()),
  number: z.number().optional(),
  birth: z.string().optional(),
  born: z.string().optional(),
  draft: z.string().optional(),
  career: z.string().optional(),
  salary: z.number().optional(),
  lifetimeSalary: z.string().optional(),
  teamAchievements: z.string().optional(),
  freeAgent: z.string().optional(),
})

// Season stats schema
export const SeasonStatsSchema = z.object({
  playerId: z.string(),
  year: z.number(),
  age: z.number().optional(),
  teamId: z.string(),
  G: z.number(),
  PA: z.number(),
  AB: z.number(),
  AVG: z.number(),
  OBP: z.number(),
  SLG: z.number(),
  OPS: z.number(),
  H: z.number(),
  HR: z.number(),
  RBI: z.number(),
  "2B": z.number(),
  "3B": z.number(),
  SB: z.number(),
  CS: z.number(),
  BB: z.number(),
  SO: z.number(),
  HBP: z.number().optional(),
  SF: z.number().optional(),
  SH: z.number().optional(),
  R: z.number().optional(),
  IsoP: z.number().optional(),
  IsoD: z.number().optional(),
  "BB%": z.number().optional(),
  "K%": z.number().optional(),
  "BB/K": z.number().optional(),
  qualified: z.boolean().optional(),
})

// Career stats schema
export const CareerStatsSchema = z.object({
  playerId: z.string(),
  G: z.number(),
  PA: z.number(),
  AB: z.number(),
  AVG: z.number(),
  OBP: z.number(),
  SLG: z.number(),
  OPS: z.number(),
  H: z.number(),
  HR: z.number(),
  RBI: z.number(),
  "2B": z.number(),
  "3B": z.number(),
  SB: z.number(),
  CS: z.number(),
  BB: z.number(),
  SO: z.number(),
  R: z.number().optional(),
})

// Team schema
export const TeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  league: z.enum(["cl", "pl"]),
  colorPrimary: z.string(),
  colorSecondary: z.string(),
})

export type Player = z.infer<typeof PlayerSchema>
export type SeasonStats = z.infer<typeof SeasonStatsSchema>
export type CareerStats = z.infer<typeof CareerStatsSchema>
export type Team = z.infer<typeof TeamSchema>
