import { answerScores, type Prompt } from '../questionTypes'
import answerBank from './FIRST-illion-answer-bank.json'

export const tierNames = { 0: answerBank.miss.tier, ...answerBank.scoring }

const questions = new Map(answerBank.questions.map((question) => [question.id, question]))
const topics = [
  ['Games, field & scoring', [1, 2, 3, 4, 5, 6, 7]],
  ['Team names & FLL history', [8, 9, 10, 11, 12, 13, 14]],
  ['Pits & robot hardware', [15, 16, 17, 18, 19, 20, 21]],
  ['Robot mechanisms & sensors', [22, 23, 24, 25, 26, 27, 28]],
  ['Games & event operations', [29, 30, 31, 32, 33, 34, 35]],
  ['FLL, teams & events', [36, 37, 38, 39, 40, 41, 42]],
  ['FIRST programs & resources', [43, 44, 45, 46, 47, 48, 49]],
] as const
const completeDays = Math.min(...topics.map(([, ids]) => ids.length))

function loadPrompt(id: number, category: string): Prompt {
  const question = questions.get(id)
  if (!question) throw new Error(`Question ${id} is missing from the answer bank.`)
  return {
    id: `answer-bank-${id}`,
    category,
    text: question.prompt,
    answers: question.answers.map(({ answer, aliases, points, tier }) => {
      const score = answerScores.find((value) => value === points)
      if (score === undefined || tierNames[score] !== tier) {
        throw new Error(`Question ${id} has an invalid score or tier for "${answer}".`)
      }
      return { label: answer, aliases, points: score }
    }),
  }
}

export const dailyBoards = Array.from(
  { length: completeDays },
  (_, index) => topics.map(([category, ids]) => loadPrompt(ids[index], category)),
)
