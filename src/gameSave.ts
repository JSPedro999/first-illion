import { getDailyBuild } from './data/dailyBuild'
import {
  ANSWER_MAX_LENGTH, ROUND_COUNT, ROUND_SECONDS, getRestorableGame, initialGame, tierScores,
  type GameState, type Result, type SavedGame,
} from './game'

const attemptKey = 'first-illion:attempt:v1'
const resultKey = 'first-illion:result:v1'
type StorageArea = 'sessionStorage' | 'localStorage'
type SavedRecord = {
  screen: SavedGame['screen']
  openedAt: number
  build: string
  prompts: string[]
  results: Result[]
  deadline?: number
}

function isResult(value: unknown): value is Result {
  if (!value || typeof value !== 'object') return false
  const result = value as Partial<Result>
  return typeof result.submitted === 'string' && result.submitted.length <= ANSWER_MAX_LENGTH
    && typeof result.points === 'number' && tierScores.includes(result.points)
    && (result.points === 0
      ? result.timedOut === true && result.submitted === ''
      : result.timedOut === false && typeof result.matched === 'string' && !!result.matched)
}

function readSavedGame(area: StorageArea, key: string): SavedGame | undefined {
  try {
    const raw = window[area].getItem(key)
    if (!raw) return
    const save = JSON.parse(raw) as Partial<SavedRecord> | null
    if (!save || typeof save.openedAt !== 'number' || !Number.isSafeInteger(save.openedAt)) return
    if (!Array.isArray(save.results) || save.results.length > ROUND_COUNT || !save.results.every(isResult)) return

    const day = getDailyBuild(save.openedAt)
    if (day.number !== save.build || !Array.isArray(save.prompts)
      || save.prompts.length !== ROUND_COUNT || !day.prompts.every((prompt, index) => prompt.id === save.prompts?.[index])) return

    const run = { day, openedAt: save.openedAt, results: save.results }
    const completed = save.results.length
    if (save.screen === 'recap' && completed === ROUND_COUNT) return { ...run, screen: 'recap' }
    if (save.screen === 'reveal' && completed > 0) return { ...run, screen: 'reveal', round: completed - 1 }
    if (save.screen === 'round' && completed < ROUND_COUNT && typeof save.deadline === 'number' && Number.isSafeInteger(save.deadline)) {
      const startsAt = save.deadline - ROUND_SECONDS * 1000
      if (startsAt < run.openedAt) return
      return { ...run, screen: 'round', round: completed, startsAt, deadline: save.deadline }
    }
  } catch {
    // Storage can be unavailable in private or embedded browsers.
  }
}

export function loadGame(): GameState {
  const today = getDailyBuild(Date.now())
  const attempt = readSavedGame('sessionStorage', attemptKey)
  const result = attempt?.day.number === today.number ? attempt : readSavedGame('localStorage', resultKey)
  return result?.day.number === today.number ? { ...initialGame, saved: result } : initialGame
}

export function saveGame(state: GameState) {
  if (state.screen === 'home') return
  const saved = getRestorableGame(state)
  const record: SavedRecord = {
    screen: saved.screen,
    openedAt: saved.openedAt,
    build: saved.day.number,
    prompts: saved.day.prompts.map(({ id }) => id),
    results: saved.results,
    deadline: saved.screen === 'round' ? saved.deadline : undefined,
  }
  const data = JSON.stringify(record)

  try {
    window.sessionStorage.setItem(attemptKey, data)
  } catch {
    // In-memory gameplay remains available.
  }

  if (saved.screen !== 'recap') return
  try {
    const previous = readSavedGame('localStorage', resultKey)
    if (!previous || Number(saved.day.number) >= Number(previous.day.number)) {
      window.localStorage.setItem(resultKey, data)
    }
    window.sessionStorage.removeItem(attemptKey)
  } catch {
    // The current tab can still restore its result if session storage is available.
  }
}
