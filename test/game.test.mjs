import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' })
after(() => server.close())

const { getDailyBuild, getNextBuildMidnight } = await server.ssrLoadModule('/src/data/dailyBuild.ts')
const { ANSWER_MAX_LENGTH, ROUND_COUNT, gameReducer, initialGame, makeScorecard, scoreAnswer, tiers } = await server.ssrLoadModule('/src/game.ts')
const { loadGame, saveGame } = await server.ssrLoadModule('/src/gameSave.ts')
const bank = JSON.parse(readFileSync(new URL('../src/data/questionBank/FIRST-illion-answer-bank.json', import.meta.url), 'utf8'))
const firstBuild = Date.parse(`${server.config.env.VITE_FIRST_BUILD_DATE?.trim() || '2026-12-11'}T12:00:00Z`)
const dayMs = 86_400_000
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

function submit(state, value, now = state.startsAt) {
  return gameReducer(state, { type: 'answer', deadline: state.deadline, now, value })
}

test('the daily rotation presents every bank prompt and scores every canonical answer and alias', () => {
  const remaining = new Map(bank.questions.map((question) => [`answer-bank-${question.id}`, question]))
  const days = bank.questions.length / ROUND_COUNT
  assert.ok(Number.isInteger(days))
  assert.equal(remaining.size, bank.questions.length)
  assert.equal(tiers[bank.miss.points].name, bank.miss.tier)

  for (let day = 0; day < days; day++) {
    const now = firstBuild + day * dayMs
    let state = gameReducer(initialGame, { type: 'start', now })
    assert.equal(Number(state.day.number), day + 1)
    assert.equal(state.day.prompts.length, ROUND_COUNT)

    for (let round = 0; round < ROUND_COUNT; round++) {
      assert.equal(state.screen, 'round')
      const prompt = state.day.prompts[state.round]
      const question = remaining.get(prompt.id)
      assert.ok(question, `Question ${prompt.id} was missing from the bank or scheduled twice`)
      remaining.delete(prompt.id)
      assert.equal(prompt.text, question.prompt)
      assert.equal(prompt.answers.length, question.answers.length)
      assert.equal(scoreAnswer(prompt, 'qzxqzxqzxqzx000000000000').points, bank.miss.points)

      for (const { answer, aliases, points, tier } of question.answers) {
        assert.equal(tiers[points].name, tier)
        for (const spelling of [answer, ...aliases]) {
          assert.ok(spelling.length <= ANSWER_MAX_LENGTH, `Input is too long for question ${question.id}: ${spelling}`)
          const scored = submit(state, spelling)
          assert.equal(scored.screen, 'animation', `Question ${question.id} did not accept ${spelling}`)
          assert.equal(scored.results[round].points, points, `Question ${question.id} scored ${spelling} incorrectly`)
          assert.equal(scored.results[round].matched, answer)
        }
      }

      const locked = submit(state, question.answers[0].answer)
      const reveal = gameReducer(locked, { type: 'finish-animation' })
      state = gameReducer(reveal, { type: 'next', now })
    }
    assert.equal(state.screen, 'recap')
  }

  assert.equal(remaining.size, 0)
  const wrapped = getDailyBuild(firstBuild + days * dayMs)
  assert.equal(Number(wrapped.number), days + 1)
  assert.equal(wrapped.prompts, getDailyBuild(firstBuild).prompts)
})

test('the toolbox scores equivalent spellings and preserves retry, confirmation, and timeout behavior', () => {
  const now = firstBuild
  let state = gameReducer(initialGame, { type: 'start', now })
  const toolboxRound = state.day.prompts.findIndex(({ id }) => id === 'answer-bank-15')
  assert.ok(toolboxRound > 0)
  assert.equal(scoreAnswer(state.day.prompts[state.round], 'hex key').points, 0)

  while (state.round < toolboxRound) {
    const locked = submit(state, state.day.prompts[state.round].answers[0].label)
    const reveal = gameReducer(locked, { type: 'finish-animation' })
    state = gameReducer(reveal, { type: 'next', now })
  }
  const prompt = state.day.prompts[state.round]
  for (const spelling of ['Allen key', 'hex key', ' HÉX … ＫＥＹ! ']) {
    assert.deepEqual(submit(state, spelling).results[toolboxRound], {
      submitted: spelling.trim(), matched: 'Hex key set', points: 10, timedOut: false,
    })
  }
  assert.equal(scoreAnswer(prompt, 'hex').points, 0)

  const miss = submit(state, 'qzxqzxqzxqzx000000000000')
  assert.equal(miss.screen, 'round')
  assert.deepEqual(miss.feedback, { kind: 'retry' })
  assert.equal(miss.deadline, state.deadline)
  assert.equal(miss.results, state.results)

  const correction = submit(miss, 'allen kye')
  assert.deepEqual(correction.feedback, { kind: 'correction', spelling: 'Hex key set' })
  assert.equal(correction.results, state.results)
  assert.equal(submit(correction, correction.feedback.spelling).results[toolboxRound].points, 10)
  assert.deepEqual(submit(miss, '', state.deadline).results[toolboxRound], {
    submitted: '', matched: undefined, points: 0, timedOut: true,
  })
})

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
