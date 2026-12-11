export const PROMPTS_PER_BUILD = 7

export const answerScores = [10, 15, 30, 60, 85, 100] as const
export type ScoringPoints = typeof answerScores[number]

export type Answer = {
  label: string
  points: ScoringPoints
  aliases: readonly string[]
}

export type Prompt = {
  id: string
  category: string
  text: string
  answers: readonly Answer[]
}

export type DailyBuild = {
  number: string
  prompts: readonly Prompt[]
}
