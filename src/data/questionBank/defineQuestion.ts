import { answerScores, type Prompt, type ScoringPoints } from '../questionTypes'
import type { SourceId } from './sources'

export type BankPrompt = Prompt & { sources: readonly SourceId[] }
type Entry = string | readonly [label: string, ...aliases: string[]]
export type AnswerBoard = Partial<Record<ScoringPoints, readonly Entry[]>>

export function questionSet(category: string) {
  return (id: string, text: string, sources: readonly SourceId[], board: AnswerBoard): BankPrompt => ({
    id,
    category,
    text,
    sources,
    answers: answerScores.flatMap((points) => (board[points] ?? []).map((entry) => {
      const [label, ...aliases] = typeof entry === 'string' ? [entry] : entry
      return { label, aliases, points }
    })),
  })
}
