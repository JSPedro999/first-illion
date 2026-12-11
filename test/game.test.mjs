import { strict as assert } from 'node:assert'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' })
after(() => server.close())

const { getDailyBuild, getNextBuildMidnight } = await server.ssrLoadModule('/src/data/dailyBuild.ts')
const { gameReducer, initialGame, makeScorecard } = await server.ssrLoadModule('/src/game.ts')
const { loadGame, saveGame } = await server.ssrLoadModule('/src/gameSave.ts')
const midnight = Date.parse('2027-03-15T04:00:00Z')

function storage() {
  const values = new Map()
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  }
}

function browserStorage(t) {
  globalThis.window = { sessionStorage: storage(), localStorage: storage() }
  t.after(() => { delete globalThis.window })
  return window
}

test('Eastern midnight rollover handles both daylight saving changes', () => {
  assert.equal(getNextBuildMidnight(Date.parse('2027-03-14T05:00:00Z')), midnight)
  assert.equal(getNextBuildMidnight(Date.parse('2027-11-07T04:00:00Z')), Date.parse('2027-11-08T05:00:00Z'))
})

test('a reloaded round keeps its deadline', (t) => {
  const now = midnight - 30_000
  browserStorage(t)
  t.mock.method(Date, 'now', () => now + 1_000)
  const active = gameReducer(initialGame, { type: 'start', now, entrance: 'start' })
  saveGame(active)

  const home = loadGame()
  const resumed = gameReducer(home, { type: 'start', now: now + 1_000 })
  assert.equal(resumed.screen, 'round')
  assert.equal(resumed.deadline, active.deadline)
  const expired = gameReducer(resumed, { type: 'answer', deadline: resumed.deadline, now: resumed.deadline, value: '' })
  assert.equal(expired.results[0].points, 0)
  assert.equal(expired.results[0].timedOut, true)
})

test('a run spanning midnight copies its starting build and a spoiler-free link', () => {
  let state = gameReducer(initialGame, { type: 'start', now: midnight - 1_000 })
  const build = state.day.number
  for (let round = 0; round < 7; round++) {
    const answer = state.day.prompts[round].answers.find(({ points }) => points === 100)
    state = gameReducer(state, { type: 'answer', deadline: state.deadline, now: midnight + round * 1_000, value: answer.label })
    state = gameReducer(state, { type: 'finish-animation' })
    state = gameReducer(state, { type: 'next', now: midnight + round * 1_000 })
  }
  assert.equal(state.screen, 'recap')
  assert.equal(state.day.number, build)
  assert.equal(makeScorecard(state.day, state.results, 'https://example.test/play/'),
    `FIRST-ILLION · The Daily Build #${build}\n700/700 · Einstein Champion\n🌟🌟🌟🌟🌟🌟🌟\nhttps://example.test/play/`)
})

test('a completed result opens in a fresh tab and unavailable storage permits a new game', (t) => {
  const now = midnight - 30_000
  const browser = browserStorage(t)
  t.mock.method(Date, 'now', () => now)
  const day = getDailyBuild(now)
  const results = day.prompts.map(() => ({ submitted: '', points: 0, timedOut: true }))
  const recap = { screen: 'recap', day, openedAt: now, results }
  saveGame(recap)
  browser.sessionStorage = storage()
  assert.deepEqual(loadGame().saved, recap)

  for (const area of ['sessionStorage', 'localStorage']) {
    Object.defineProperty(browser, area, { get() { throw new Error('Storage blocked') }, configurable: true })
  }
  assert.equal(loadGame(), initialGame)
  assert.doesNotThrow(() => saveGame(recap))
})
