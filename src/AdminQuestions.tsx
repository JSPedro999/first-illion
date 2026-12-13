import { useRef, useState } from 'react'
import { BUILD_TIME_ZONE, getDailyBuild, getNextBuildMidnight } from './data/dailyBuild'
import { dailyBoards, tierNames } from './data/questionBank'
import type { Prompt } from './data/questionTypes'

const upcomingDays = 7
const answerPageSize = 50
export const allQuestions = dailyBoards.flat().sort((a, b) => questionNumber(a.id) - questionNumber(b.id))
export const questionsById = new Map(allQuestions.map((question) => [question.id, question]))
const dayFormat = new Intl.DateTimeFormat('en-US', { timeZone: BUILD_TIME_ZONE, month: 'short', day: 'numeric' })
const weekdayFormat = new Intl.DateTimeFormat('en-US', { timeZone: BUILD_TIME_ZONE, weekday: 'short' })

function questionNumber(id: string) {
  return Number(id.slice('answer-bank-'.length))
}

function AnswerDetail({ question }: { question: Prompt }) {
  const [search, setSearch] = useState('')
  const [limit, setLimit] = useState(answerPageSize)
  const query = search.trim().toLowerCase()
  const matches = question.answers.filter(({ label, aliases }) =>
    !query || label.toLowerCase().includes(query) || aliases.some((alias) => alias.toLowerCase().includes(query)),
  )
  const countLabel = `${matches.length.toLocaleString()} ${matches.length === 1 ? 'answer' : 'answers'}`

  return <>
    <header className="admin-detail-header">
      <p className="admin-label">{question.category} <span>·</span> Q{questionNumber(question.id)}</p>
      <h2>{question.text}</h2>
    </header>
    <div className="admin-answer-toolbar">
      <label><span className="sr-only">Search answers and aliases</span>
        <input className="admin-input" type="search" placeholder="Search answers and aliases…" value={search}
          onChange={(event) => { setSearch(event.currentTarget.value); setLimit(answerPageSize) }} />
      </label>
      <span className="admin-label" aria-live="polite">{query ? `${countLabel} found` : countLabel}</span>
    </div>
    {matches.length === 0 ? <p className="admin-empty">No answers match your search.</p> : <>
      <table className="admin-answers">
        <thead><tr><th scope="col">Accepted answer</th><th scope="col">Points</th></tr></thead>
        <tbody>
          {matches.slice(0, limit).map((answer, index) => <tr key={`${answer.label}-${index}`}>
            <td><strong>{answer.label}</strong>{answer.aliases.length > 0 && <span className="admin-aliases">{answer.aliases.join(' · ')}</span>}</td>
            <td><span className="admin-points">{answer.points}</span><span className="admin-tier">{tierNames[answer.points]}</span></td>
          </tr>)}
        </tbody>
      </table>
      {matches.length > limit && <div className="admin-more">
        <span>Showing {limit.toLocaleString()} of {matches.length.toLocaleString()}</span>
        <button className="admin-button" type="button" onClick={() => setLimit(limit + answerPageSize)}>Show more answers</button>
      </div>}
    </>}
  </>
}

function QuestionBrowser({ questions, schedule = false }: { questions: readonly Prompt[]; schedule?: boolean }) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<string>()
  const detail = useRef<HTMLElement>(null)
  const query = search.trim().toLowerCase()
  const matches = questions.filter(({ id, category, text }) =>
    `${category} ${text} q${questionNumber(id)}`.toLowerCase().includes(query),
  )
  const question = matches.find(({ id }) => id === selected) ?? matches[0]

  function chooseQuestion(id: string) {
    setSelected(id)
    if (window.matchMedia('(max-width: 760px)').matches) {
      detail.current?.focus({ preventScroll: true })
      detail.current?.scrollIntoView({ block: 'start' })
    }
  }

  return <div className="admin-split">
    <section className="admin-panel admin-list-panel" aria-label={schedule ? 'Scheduled prompts' : 'Question list'}>
      <div className="admin-list-head">
        {!schedule && <label><span className="sr-only">Search questions</span>
          <input className="admin-input" type="search" placeholder="Search questions or categories…" value={search}
            onChange={(event) => setSearch(event.currentTarget.value)} />
        </label>}
        <p className="admin-label" aria-live="polite">{matches.length} {schedule ? 'scheduled prompts' : matches.length === 1 ? 'question' : 'questions'}</p>
      </div>
      {matches.length > 0 ? <ol className="admin-list">
        {matches.map(({ id, text, category }, index) => <li key={id}>
          <button type="button" className="admin-list-item" aria-pressed={question?.id === id} onClick={() => chooseQuestion(id)}>
            <span className="admin-list-index">{String(schedule ? index + 1 : questionNumber(id)).padStart(2, '0')}</span>
            <span className="admin-list-main"><small>{category}</small><strong>{text}</strong></span>
            <span className="admin-list-arrow" aria-hidden="true">›</span>
          </button>
        </li>)}
      </ol> : <p className="admin-empty">No questions match your search.</p>}
    </section>
    <section className="admin-panel admin-detail" ref={detail} tabIndex={-1} aria-label="Question and accepted answers">
      {question ? <AnswerDetail key={question.id} question={question} /> : <p className="admin-empty">Try a different search to view accepted answers.</p>}
    </section>
  </div>
}

export function AdminQuestions() {
  return <QuestionBrowser questions={allQuestions} />
}

export function AdminSchedule() {
  const [selected, setSelected] = useState(0)
  const days = []
  let time = Date.now()
  for (let i = 0; i <= upcomingDays; i++) {
    days.push({ time, build: getDailyBuild(time) })
    if (i < upcomingDays) time = getNextBuildMidnight(time)
  }
  const current = days[selected]

  return <>
    <div className="admin-schedule" role="group" aria-label="Build dates, Eastern time">
      {days.map(({ time, build }, index) => <button key={index} type="button"
        aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span className="admin-label">{index === 0 ? 'Today' : weekdayFormat.format(time)}</span>
        <strong>{dayFormat.format(time)}</strong>
        <small>Build #{build.number}</small>
      </button>)}
    </div>
    <QuestionBrowser key={`${current.build.number}-${selected}`} questions={current.build.prompts} schedule />
  </>
}
