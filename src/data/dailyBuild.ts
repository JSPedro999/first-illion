import { dailyBoards } from './questionBank'
import type { DailyBuild } from './questionTypes'

export const BUILD_TIME_ZONE = 'America/New_York'
const DAY_MS = 86_400_000
const firstBuildDate = import.meta.env.VITE_FIRST_BUILD_DATE?.trim() || '2026-12-11'
const FIRST_BUILD_DAY = Date.parse(`${firstBuildDate}T00:00:00Z`) / DAY_MS
const easternDate = new Intl.DateTimeFormat('en-US', {
  timeZone: BUILD_TIME_ZONE,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})

function buildDay(at: number) {
  const date = Object.fromEntries(easternDate.formatToParts(at).map(({ type, value }) => [type, Number(value)]))
  return Date.UTC(date.year, date.month - 1, date.day) / DAY_MS
}

export function getDailyBuild(at: number): DailyBuild {
  const index = Math.max(0, buildDay(at) - FIRST_BUILD_DAY)
  return {
    number: String(index + 1).padStart(3, '0'),
    prompts: dailyBoards[index % dailyBoards.length],
  }
}

export function getNextBuildMidnight(at: number) {
  const currentDay = buildDay(at)
  let low = at
  // The search includes the 25-hour day when Eastern Time falls back.
  let high = at + DAY_MS + 2 * 60 * 60 * 1000

  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2)
    if (buildDay(middle) === currentDay) low = middle
    else high = middle
  }

  return high
}
