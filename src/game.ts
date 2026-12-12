import { getDailyBuild } from './data/dailyBuild'
import { tierNames } from './data/questionBank'
import { PROMPTS_PER_BUILD, answerScores, type Answer, type DailyBuild, type Prompt } from './data/questionTypes'

export const ROUND_SECONDS = 15
export const ROUND_COUNT = PROMPTS_PER_BUILD
export const MAX_SCORE = ROUND_COUNT * 100
export const ANSWER_MAX_LENGTH = 1024
export const roundEntryMs = { start: 520, advance: 420 } as const
export type RoundEntrance = keyof typeof roundEntryMs

export const tiers = {
  0: { name: tierNames[0], color: '#9db3ce', icon: 'stop', emoji: '⬛', detail: 'The clock ran out before you locked in an answer.' },
  10: { name: tierNames[10], color: '#87caff', icon: 'crate', emoji: '🟦', detail: 'The first answer most players think of.' },
  15: { name: tierNames[15], color: '#ffb254', icon: 'bolt', emoji: '🟧', detail: 'The obvious obscure pick. It feels clever until everyone picks it.' },
  30: { name: tierNames[30], color: '#7e9eff', icon: 'flag', emoji: '🔷', detail: 'A solid pick from the field.' },
  60: { name: tierNames[60], color: '#59edef', icon: 'ring', emoji: '💠', detail: 'A rare answer that gets the arena going.' },
  85: { name: tierNames[85], color: '#d39cff', icon: 'gear', emoji: '🟪', detail: 'A deep cut worthy of the Championship field.' },
  100: { name: tierNames[100], color: '#ffda71', icon: 'star', emoji: '🌟', detail: 'The rarest pick on this board.' },
} as const

export const tierScores = [0, ...answerScores] as const
export type Points = keyof typeof tiers

export type Result = {
  submitted: string
  matched?: string
  points: Points
  timedOut: boolean
}

const normalize = (value: string) => value.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
const answerLookups = new WeakMap<Prompt, Map<string, Answer>>()

function getAnswerLookup(prompt: Prompt) {
  const cached = answerLookups.get(prompt)
  if (cached) return cached

  const lookup = new Map<string, Answer>()
  for (const answer of prompt.answers) {
    for (const spelling of [answer.label, ...answer.aliases]) {
      const key = normalize(spelling)
      if (key && !lookup.has(key)) lookup.set(key, answer)
    }
  }
  answerLookups.set(prompt, lookup)
  return lookup
}

export function scoreAnswer(prompt: Prompt, submitted: string, timedOut = false): Result {
  const key = normalize(submitted)
  const match = !timedOut && key ? getAnswerLookup(prompt).get(key) : undefined
  return { submitted, matched: match?.label, points: match?.points ?? 0, timedOut }
}

function editDistance(input: string, candidate: string) {
  const costs = Array.from({ length: input.length + 1 }, (_, row) => [row])
  costs[0] = Array.from({ length: candidate.length + 1 }, (_, column) => column)

  for (let row = 1; row <= input.length; row++) {
    for (let column = 1; column <= candidate.length; column++) {
      const replace = costs[row - 1][column - 1] + Number(input[row - 1] !== candidate[column - 1])
      costs[row][column] = Math.min(costs[row - 1][column] + 1, costs[row][column - 1] + 1, replace)
      if (row > 1 && column > 1 && input[row - 1] === candidate[column - 2] && input[row - 2] === candidate[column - 1]) {
        costs[row][column] = Math.min(costs[row][column], costs[row - 2][column - 2] + 1)
      }
    }
  }

  return costs[input.length][candidate.length]
}

function suggestAnswer(prompt: Prompt, submitted: string) {
  const input = normalize(submitted)
  if (input.length < 3 || !/\p{L}/u.test(input)) return undefined

  let best: Answer | undefined
  let bestDistance = Infinity
  let tied = false
  for (const [candidate, answer] of getAnswerLookup(prompt)) {
    const length = Math.max(input.length, candidate.length)
    const shortSwap = length === 3 && input.length === candidate.length && [...input].sort().join('') === [...candidate].sort().join('')
    const budget = length >= 10 ? 2 : length >= 4 || shortSwap ? 1 : 0
    if (!budget || candidate.length < 3 || Math.abs(input.length - candidate.length) > budget) continue
    const edits = editDistance(input, candidate)
    if (edits > budget) continue
    if (edits < bestDistance) {
      best = answer
      bestDistance = edits
      tied = false
    } else if (edits === bestDistance && best !== answer) {
      tied = true
    }
  }
  return tied ? undefined : best?.label
}

export function getTotal(results: Result[]) {
  return results.reduce((total, result) => total + result.points, 0)
}

export function getArenaStage(score: number) {
  if (score >= 500) return { key: 'finals', name: 'Einstein Finals' }
  if (score >= 250) return { key: 'playoffs', name: 'Playoffs' }
  return { key: 'quals', name: 'Qualification Matches' }
}

export function getRank(score: number) {
  if (score >= 650) return { name: 'Einstein Champion', color: tiers[100].color }
  if (score >= 550) return { name: 'Division Winner', color: tiers[85].color }
  if (score >= 450) return { name: 'Alliance Captain', color: tiers[60].color }
  if (score >= 300) return { name: 'District Finalist', color: tiers[30].color }
  if (score >= 150) return { name: 'Kitbot Contender', color: tiers[10].color }
  return { name: 'Rookie Pit Crew', color: tiers[0].color }
}

export function makeScorecard(day: DailyBuild, results: Result[], shareUrl: string) {
  const total = getTotal(results)
  return `FIRST-ILLION · The Daily Build #${day.number}\n${total}/${MAX_SCORE} · ${getRank(total).name}\n${results.map(({ points }) => tiers[points].emoji).join('')}\n${shareUrl}`
}

type AnswerFeedback = { kind: 'retry' } | { kind: 'correction'; spelling: string }
type Run = { day: DailyBuild; openedAt: number; results: Result[] }
type RunningGame = Run & { screen: 'round'; round: number; startsAt: number; deadline: number; entrance?: RoundEntrance; feedback?: AnswerFeedback }
type RoundOutcome = Run & { round: number; fall?: boolean }
export type SavedGame =
  | RunningGame
  | ({ screen: 'reveal' } & RoundOutcome)
  | ({ screen: 'recap' } & Run)
export type GameState =
  | SavedGame
  | ({ screen: 'animation' } & RoundOutcome)
  | { screen: 'home'; results: Result[]; saved?: SavedGame }

type Action =
  | { type: 'start'; now: number; entrance?: RoundEntrance }
  | { type: 'home' }
  | { type: 'answer'; deadline: number; now: number; value: string }
  | { type: 'edit' }
  | { type: 'finish-animation' }
  | { type: 'replay-animation' }
  | { type: 'next'; now: number; entrance?: RoundEntrance }

export const initialGame: Extract<GameState, { screen: 'home' }> = { screen: 'home', results: [] }

function startRound(now: number, { day, openedAt, results }: Run, entrance?: RoundEntrance): RunningGame {
  const startsAt = now + (entrance ? roundEntryMs[entrance] : 0)
  return { screen: 'round', day, openedAt, round: results.length, startsAt, deadline: startsAt + ROUND_SECONDS * 1000, results, entrance }
}

export function getRestorableGame(state: Exclude<GameState, { screen: 'home' }>): SavedGame {
  switch (state.screen) {
    case 'round': return { ...state, entrance: undefined, feedback: undefined }
    case 'animation':
    case 'reveal': return { ...state, screen: 'reveal', fall: false }
    case 'recap': return state
  }
}

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'start': {
      if (state.screen !== 'home' && state.screen !== 'recap') return state
      const day = getDailyBuild(action.now)
      if (state.screen === 'home' && state.saved?.day.number === day.number) return state.saved
      return startRound(action.now, { day, openedAt: action.now, results: [] }, action.entrance)
    }
    case 'home': return state.screen === 'home' ? state : { screen: 'home', results: [], saved: getRestorableGame(state) }
    case 'edit': return state.screen === 'round' && state.feedback ? { ...state, feedback: undefined } : state
    case 'answer': {
      if (state.screen !== 'round' || state.deadline !== action.deadline || action.now < state.startsAt) return state
      const timedOut = action.now >= state.deadline
      const submitted = timedOut ? '' : action.value.trim()
      if (!timedOut && !submitted) return state
      const prompt = state.day.prompts[state.round]
      const result = scoreAnswer(prompt, submitted, timedOut)
      if (!timedOut && !result.matched) {
        const spelling = suggestAnswer(prompt, submitted)
        return { ...state, feedback: spelling ? { kind: 'correction', spelling } : { kind: 'retry' } }
      }
      return { screen: 'animation', day: state.day, openedAt: state.openedAt, round: state.round, results: [...state.results, result], fall: true }
    }
    case 'finish-animation': return state.screen === 'animation' ? { ...state, screen: 'reveal', fall: true } : state
    case 'replay-animation': return state.screen === 'reveal' ? { ...state, screen: 'animation', fall: false } : state
    case 'next': {
      if (state.screen !== 'reveal') return state
      if (state.results.length === ROUND_COUNT) return { screen: 'recap', day: state.day, openedAt: state.openedAt, results: state.results }
      return startRound(action.now, state, action.entrance)
    }
  }
}
