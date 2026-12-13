import { useCallback, useEffect, useReducer, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, motion, MotionConfig, useIsPresent, useReducedMotion, type Variants } from 'framer-motion'
import { FeedbackDialog, type FeedbackContext } from './FeedbackDialog'
import { RebuiltArena, RoundField } from './RoundAnimation'
import { BlueprintSky, HexDivider, PixelIcon, Wordmark } from './PixelArt'
import { getDailyBuild, getNextBuildMidnight } from './data/dailyBuild'
import type { DailyBuild } from './data/questionTypes'
import {
  ANSWER_MAX_LENGTH, MAX_SCORE, ROUND_COUNT, ROUND_SECONDS, gameReducer, getArenaStage, getRank, getTotal,
  makeScorecard, roundEntryMs, tierScores, tiers,
  type GameState, type Result, type RoundEntrance,
} from './game'
import { loadGame, saveGame } from './gameSave'

const popIn = { initial: { opacity: 0, y: 9, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.22, ease: 'easeOut' as const } }

type PageTransition = RoundEntrance | 'fall' | 'none'

const pageEntry = {
  start: { x: '0vw', y: '14dvh', opacity: .25 },
  advance: { x: '13vw', y: '0dvh', opacity: .3 },
  fall: { x: '0vw', y: '-26dvh', opacity: .2 },
  none: { x: '0vw', y: '0dvh', opacity: 1 },
} satisfies Record<PageTransition, object>

const pageMotion: Variants = {
  incoming: (direction: PageTransition) => pageEntry[direction],
  settled: (direction: PageTransition) => {
    if (direction === 'fall') return {
      y: ['-26dvh', '1.1dvh', '0dvh'], opacity: [.2, 1, 1],
      transition: { duration: .56, times: [0, .82, 1], ease: [[.49, .09, .71, .7], [.21, .71, .4, 1]] },
    }
    return { ...pageEntry.none, transition: { duration: direction === 'none' ? 0 : roundEntryMs[direction] / 1000, ease: [.22, .74, .26, 1] } }
  },
  leaving: (direction: PageTransition) => {
    if (direction === 'none') return { transition: { duration: 0 } }
    const x = direction === 'advance' ? '-13vw' : '0vw'
    const y = direction === 'start' ? '-17dvh' : direction === 'fall' ? '29dvh' : '0dvh'
    return { x, y, opacity: 0, transition: { duration: direction === 'advance' ? .31 : .42, ease: [.48, .12, .78, .78] } }
  },
}

function GamePage({ direction, children }: { direction: PageTransition; children: ReactNode }) {
  const present = useIsPresent()
  return <motion.div className="game-page" data-present={present} inert={!present} aria-hidden={!present || undefined}
    variants={pageMotion} custom={direction} initial="incoming" animate="settled" exit="leaving">{children}</motion.div>
}

function HowToPlay({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function closeDialog() {
    ref.current?.close()
  }

  return (
    <dialog className="pixel-dialog" ref={ref} aria-labelledby="help-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) closeDialog() }}>
      <div className="dialog-body">
        <header className="dialog-header">
          <h2 id="help-title">How to play</h2>
          <button type="button" className="icon-button" aria-label="Close how to play" onClick={closeDialog}><PixelIcon name="cross" /></button>
        </header>
        <p>Lock in one FRC answer per prompt before the {ROUND_SECONDS}-second clock runs out. The rarer your answer on this board, the more you score.</p>
        <ul className="tier-guide">
          {[...tierScores].reverse().map((points) => {
            const tier = tiers[points]
            return <li key={points} style={{ color: tier.color }}><PixelIcon name={tier.icon} /><span>{tier.name}</span><strong>{points} PTS</strong></li>
          })}
        </ul>
        <p className="trap-note"><strong>Too Clever · 15 pts</strong><br />{tiers[15].detail}</p>
        <p>Try another answer or confirm a suggested spelling while the clock runs. The timer keeps running if you leave the round.</p>
        <p className="help-reset">The daily board changes at midnight Eastern.</p>
        <button type="button" className="pixel-button primary dialog-cta" onClick={closeDialog}>GOT IT <PixelIcon name="play" /></button>
      </div>
    </dialog>
  )
}

function BuildMeter({ results, active }: { results: Result[]; active?: number }) {
  const total = getTotal(results)
  return (
    <div className="build-meter">
      <div className="micro meter-label"><span>BUILD METER</span><span>{results.length}/{ROUND_COUNT} COMPLETE</span></div>
      <div className="meter-cells" aria-label={`${results.length} of ${ROUND_COUNT} prompts completed`}>
        {Array.from({ length: ROUND_COUNT }, (_, index) => {
          const result = results[index]
          return <span key={index} className={index === active ? 'meter-active' : ''} style={{ '--cell': result ? tiers[result.points].color : undefined } as CSSProperties} title={result ? `Prompt ${index + 1}: ${result.points} points` : `Prompt ${index + 1}`} />
        })}
      </div>
      <div className="score-meter" role="progressbar" aria-label="Score toward 700" aria-valuemin={0} aria-valuemax={MAX_SCORE} aria-valuenow={total}>
        <span style={{ width: `${total / MAX_SCORE * 100}%` }} />
      </div>
    </div>
  )
}

function MatchHud({ results, round, active }: { results: Result[]; round: number; active: boolean }) {
  const score = getTotal(results)
  return (
    <header className="match-hud">
      <div className="hud-unit"><span className="micro">PROMPT</span><strong>{round + 1}<small>/{ROUND_COUNT}</small></strong></div>
      <BuildMeter results={results} active={active ? round : undefined} />
      <div className="hud-unit hud-score"><span className="micro">SCORE</span><strong>{score}<small>/{MAX_SCORE}</small></strong></div>
    </header>
  )
}

function FollowInstagram() {
  return <a className="pixel-button secondary instagram-button" href="https://www.instagram.com/syosupersonics9016/" target="_blank" rel="noopener noreferrer">
    <PixelIcon name="instagram" /> FOLLOW US ON INSTAGRAM
  </a>
}

function GameFooter({ credits }: { credits: boolean }) {
  return <footer className="fan-footer">
    {credits && <p className="creator-credit">Made by Jaden Pedro and Samarth Motaganahalli of Syosset SuperSonics 9016</p>}
    <p>Unofficial student-made fan game. Not affiliated with or endorsed by FIRST.</p>
  </footer>
}

function Home({ startLabel, onStart, onHelp }: { startLabel: string; onStart: () => void; onHelp: () => void }) {
  return (
    <main className="home-screen">
      <div className="home-copy">
        <div className="home-nameplate">
          <p className="micro home-season">2026 FRC <span>·</span> REBUILT</p>
          <h1 aria-label="FIRST-ILLION"><i className="title-mark" aria-hidden="true" /><Wordmark /><i className="title-mark end" aria-hidden="true" /></h1>
          <p className="daily-title">THE DAILY BUILD</p>
          <p className="home-tagline">7 prompts <span>•</span> 15 seconds each <span>•</span> deeper answers score bigger</p>
        </div>
      </div>
      <div className="home-hud">
        <button id="daily-build-action" type="button" className="pixel-button primary start-button" onClick={onStart}><PixelIcon name="play" /> {startLabel}</button>
        <button type="button" className="how-button" onClick={onHelp}><PixelIcon name="play" /> HOW TO PLAY</button>
        <FollowInstagram />
        <HexDivider />
        <div className="hud-dot-grid" aria-hidden="true" />
        <div className="hud-hatches" aria-hidden="true" />
      </div>
    </main>
  )
}

function Round({ state, onAnswer, onEdit }: { state: Extract<GameState, { screen: 'round' }>; onAnswer: (deadline: number, value: string) => void; onEdit: () => void }) {
  const present = useIsPresent()
  const [value, setValue] = useState('')
  const [now, setNow] = useState(Date.now)
  const input = useRef<HTMLInputElement>(null)
  const prompt = state.day.prompts[state.round]
  const correction = state.feedback?.kind === 'correction' ? state.feedback.spelling : undefined
  const entry = correction ?? value
  const ready = now >= state.startsAt && now < state.deadline
  const seconds = Math.min(ROUND_SECONDS, Math.max(0, Math.ceil((state.deadline - now) / 1000)))

  useEffect(() => {
    if (!present) return
    function tick() {
      const currentTime = Date.now()
      setNow(currentTime)
      if (currentTime >= state.deadline) onAnswer(state.deadline, '')
    }
    tick()
    const ticker = window.setInterval(tick, 100)
    const start = window.setTimeout(tick, Math.max(0, state.startsAt - Date.now()))
    const timeout = window.setTimeout(tick, Math.max(0, state.deadline - Date.now()))
    return () => { window.clearInterval(ticker); window.clearTimeout(start); window.clearTimeout(timeout) }
  }, [state.deadline, state.startsAt, onAnswer, present])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || !entry.trim()) return
    onAnswer(state.deadline, entry)
    input.current?.focus({ preventScroll: true })
  }

  return (
    <div className="match-screen active-screen" inert={!present} aria-hidden={!present || undefined}>
      <MatchHud results={state.results} round={state.round} active />
      <motion.section className="pixel-panel prompt-panel" aria-labelledby="prompt" {...popIn}>
        <div className="prompt-eyebrow micro"><span className="live-dot" />{prompt.category}</div>
        <h1 id="prompt">{prompt.text}</h1>
      </motion.section>
      <div className="round-controls">
        <div className={`timer ${seconds <= 4 ? 'timer-danger' : seconds <= 8 ? 'timer-warning' : ''}`}>
          <span className="micro" aria-hidden="true">TIME LEFT</span>
          <div className="timer-blocks" role="timer" aria-label={`${seconds} seconds left`}>
            {Array.from({ length: ROUND_SECONDS }, (_, index) => <span key={index} data-lit={index < seconds} />)}
          </div>
          <strong aria-hidden="true">{String(seconds).padStart(2, '0')}s</strong>
        </div>
        <form className="answer-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="answer">Your answer</label>
          <input id="answer" ref={input} type="text" aria-describedby={state.feedback ? 'prompt answer-feedback' : 'prompt'} aria-invalid={state.feedback?.kind === 'retry' || undefined}
            placeholder="Type one answer…" value={entry} maxLength={ANSWER_MAX_LENGTH} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="send"
            onChange={(event) => { setValue(event.currentTarget.value); onEdit() }} />
          <button className="pixel-button primary" type="submit" disabled={!ready || !entry.trim()}>{correction ? 'CONFIRM' : 'LOCK IN'} <PixelIcon name="play" /></button>
        </form>
        <p id="answer-feedback" className="answer-feedback" data-kind={state.feedback?.kind} role="status" aria-atomic="true">
          {correction ? `Confirm “${correction}” or edit.` : state.feedback?.kind === 'retry' && 'That answer isn’t on the board. Try again.'}
        </p>
      </div>
    </div>
  )
}

const sparkVectors = [[-150, -46], [-122, -95], [-84, -118], [-37, -92], [26, -103], [71, -117], [116, -91], [154, -44], [-147, 27], [-117, 55], [112, 51], [148, 24]]

function Sparks({ gold }: { gold: boolean }) {
  return (
    <div className="sparks" aria-hidden="true">
      {sparkVectors.map(([x, y], i) => <motion.span key={i} initial={{ x: 0, y: 0, opacity: 0 }} animate={{ x, y, opacity: [0, 1, 1, 0], rotate: 90 }} transition={{ duration: gold ? .94 : .75, delay: (gold ? .53 : .36) + i % 3 * .045 }}><PixelIcon name={i % 3 === 0 ? 'gear' : 'star'} /></motion.span>)}
    </div>
  )
}

function Reveal({ state, onNext, onReplay }: { state: Extract<GameState, { screen: 'reveal' }>; onNext: () => void; onReplay: () => void }) {
  const present = useIsPresent()
  const result = state.results[state.round]
  const tier = tiers[result.points]
  const board = state.day.prompts[state.round].answers
  const deeper = board.find((entry) => entry.points > result.points)
  const teaser = deeper ?? [...board].reverse().find((entry) => entry.label !== result.matched)
  const focus = useRef<HTMLHeadingElement>(null)

  useEffect(() => { focus.current?.focus({ preventScroll: true }) }, [])

  useEffect(() => {
    if (!present) return

    function handleEnter(event: KeyboardEvent) {
      if (event.key !== 'Enter' || event.repeat || event.isComposing || event.defaultPrevented) return
      if (document.querySelector('dialog[open]')) return
      if (event.target instanceof Element && event.target.closest('button, a[href], input, select, textarea, [contenteditable]')) return

      event.preventDefault()
      onNext()
    }

    window.addEventListener('keydown', handleEnter)
    return () => window.removeEventListener('keydown', handleEnter)
  }, [onNext, present])

  return (
    <main className="match-screen reveal-screen">
      <MatchHud results={state.results} round={state.round} active={false} />
      <div className="reveal-content" style={{ '--tier': tier.color } as CSSProperties}>
        <motion.section className={`pixel-panel reveal-panel ${result.points === 100 ? 'gold-reveal' : ''}`} data-points={result.points} {...popIn}>
          <div className="tier-emblem"><PixelIcon name={tier.icon} /></div>
          {result.points >= 85 && <Sparks gold={result.points === 100} />}
          <h1 ref={focus} tabIndex={-1}>{tier.name}</h1>
          <p className="given-answer">{result.submitted ? <>“{result.submitted}”</> : 'Time expired'}</p>
          {result.matched && result.matched.toLowerCase() !== result.submitted.toLowerCase() && <p className="matched-answer">Matched {result.matched}</p>}
          <div className="points-awarded">+{result.points} <small>PTS</small></div>
          <p className="tier-description">{tier.detail}</p>
          {teaser && <div className="deeper-answer">
            <div><span className="micro">{deeper ? 'DEEPER ON THE BOARD' : 'ALSO ON THE BOARD'}</span><strong>{teaser.label}</strong></div>
            <span className="teaser-points" style={{ color: tiers[teaser.points].color }}>{teaser.points} PTS</span>
          </div>}
        </motion.section>
      </div>
      <div className="reveal-actions">
        <button type="button" className="pixel-button secondary" onClick={onReplay}>REPLAY FIELD <PixelIcon name="play" /></button>
        <button type="button" className="pixel-button primary" onClick={onNext} aria-keyshortcuts="Enter">{state.round < ROUND_COUNT - 1 ? 'NEXT PROMPT' : 'VIEW RECAP'} <PixelIcon name="play" /></button>
      </div>
    </main>
  )
}

type CopyState = 'idle' | 'copied' | 'manual'

function Recap({ day, results, onReplay }: { day: DailyBuild; results: Result[]; onReplay: () => void }) {
  const score = getTotal(results)
  const rank = getRank(score)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const focus = useRef<HTMLHeadingElement>(null)
  const fallback = useRef<HTMLTextAreaElement>(null)
  const shareUrl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? window.location.origin + window.location.pathname
  const shareText = makeScorecard(day, results, shareUrl)

  useEffect(() => { focus.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => { if (copyState === 'manual') fallback.current?.focus() }, [copyState])

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopyState('copied')
    } catch {
      setCopyState('manual')
    }
  }

  return (
    <main className="recap-screen">
      <motion.section className="pixel-panel recap-panel" {...popIn}>
        <div className="recap-heading">
          <span className="micro"><span className="live-dot" /> BUILD #{day.number} COMPLETE</span>
          <h1 ref={focus} tabIndex={-1}>Match Recap</h1>
        </div>
        <div className="recap-score-row">
          <div className="total-score"><strong>{score}</strong><span>/{MAX_SCORE}</span></div>
          <div className="rank-badge" style={{ '--rank': rank.color } as CSSProperties}><PixelIcon name="trophy" /><div><span className="micro">EARNED RANK</span><strong>{rank.name}</strong></div></div>
        </div>
        <div className="chart-heading micro"><span>ROUND BREAKDOWN</span><span>PTS / PROMPT</span></div>
        <ol className="score-chart" aria-label="Score for each of the seven prompts">
          {results.map(({ points }, index) => <li key={index} aria-label={`Prompt ${index + 1}, ${tiers[points].name}, ${points} points`}>
            <div className="bar-track" style={{ '--bar-color': tiers[points].color, '--bar-height': `${points}%` } as CSSProperties}><strong>{points}</strong><span /></div>
            <span className="bar-index" aria-hidden="true">{index + 1}</span>
          </li>)}
        </ol>
        <div className="recap-actions">
          <button type="button" className="pixel-button primary" onClick={copyResult}><PixelIcon name="copy" /> {copyState === 'copied' ? 'RESULT COPIED' : 'COPY RESULT'}</button>
          <button type="button" className="pixel-button secondary" onClick={onReplay}>PLAY AGAIN <PixelIcon name="play" /></button>
          <FollowInstagram />
        </div>
        <p className="sr-only" role="status">{copyState === 'copied' && 'Spoiler-free result copied to clipboard.'}</p>
        {copyState === 'manual' && <label className="share-fallback">Copy your selected scorecard<textarea ref={fallback} readOnly rows={4} value={shareText} onFocus={(event) => event.currentTarget.select()} /></label>}
      </motion.section>
    </main>
  )
}

function useKeyboardLayout() {
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const viewport = window.visualViewport
    function resize() {
      const height = viewport?.height ?? window.innerHeight
      setCompact(height < 420 || (window.innerWidth < 700 && height < 555))
      document.documentElement.style.setProperty('--visible-height', `${height}px`)
    }
    resize()
    viewport?.addEventListener('resize', resize)
    window.addEventListener('resize', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return compact
}

function useTodayBuild() {
  const [today, setToday] = useState(() => getDailyBuild(Date.now()))

  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      const now = Date.now()
      const build = getDailyBuild(now)
      setToday((previous) => previous.number === build.number ? previous : build)
      timer = window.setTimeout(refresh, getNextBuildMidnight(now) - now)
    }
    refresh()
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return today
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadGame)
  const [showHelp, setShowHelp] = useState(false)
  const [feedback, setFeedback] = useState<FeedbackContext>()
  const today = useTodayBuild()
  const total = getTotal(state.results)
  const stage = getArenaStage(total)
  const compact = useKeyboardLayout()
  const reduced = useReducedMotion()
  const fieldScreen = state.screen === 'round' || state.screen === 'animation'
  const direction: PageTransition = reduced ? 'none' : state.screen === 'round' ? state.entrance ?? 'none' : state.screen === 'reveal' && state.fall ? 'fall' : 'none'
  const answer = useRef((deadline: number, value: string) => dispatch({ type: 'answer', deadline, value, now: Date.now() })).current
  const finishAnimation = useCallback(() => dispatch({ type: 'finish-animation' }), [])
  const todaySave = state.screen === 'home' && state.saved?.day.number === today.number ? state.saved : undefined
  const startLabel = todaySave?.screen === 'recap' ? 'VIEW TODAY’S RESULT' : todaySave ? 'CONTINUE DAILY BUILD' : 'PLAY DAILY BUILD'

  useEffect(() => { saveGame(state) }, [state])

  function openRound(type: 'start' | 'next') {
    const entrance = reduced ? undefined : type === 'start' ? 'start' : 'advance'
    flushSync(() => dispatch({ type, now: Date.now(), entrance }))
    document.getElementById('answer')?.focus({ preventScroll: true })
  }

  function goHome() {
    flushSync(() => dispatch({ type: 'home' }))
    document.getElementById('daily-build-action')?.focus({ preventScroll: true })
  }

  function openFeedback() {
    if (state.screen === 'home') {
      setFeedback({ build: today.number, prompts: [] })
      return
    }
    const round = state.screen === 'recap' ? undefined : state.round
    setFeedback({
      build: state.day.number,
      prompts: round === undefined ? state.day.prompts : state.day.prompts.slice(0, round + 1),
      promptId: round === undefined ? undefined : state.day.prompts[round].id,
    })
  }

  const homeButton = <button type="button" className="frame-home micro" onClick={goHome}><PixelIcon name="home" /> HOME</button>
  const feedbackButton = <button type="button" className="frame-home micro" aria-haspopup="dialog" onClick={openFeedback}>Feedback</button>

  return (
    <MotionConfig reducedMotion="user">
      <div className="game-viewport">
        <AnimatePresence initial={false} custom={direction}>
          <GamePage key={fieldScreen ? 'field' : state.screen} direction={direction}>
            {fieldScreen ? <RoundField key={state.round} round={state.round} points={state.screen === 'round' ? null : state.results[state.round].points}
              startingScore={state.screen === 'round' ? total : total - state.results[state.round].points} compact={compact} stage={stage} onFinish={finishAnimation} navigation={<>{homeButton}{feedbackButton}</>}>
              {state.screen === 'round' && <Round key={state.deadline} state={state} onAnswer={answer} onEdit={() => dispatch({ type: 'edit' })} />}
            </RoundField> :
              <div className={`cabinet cabinet--${state.screen}`} data-stage={stage.key}>
                <div className="cabinet-art"><BlueprintSky /><RebuiltArena /></div>
                <div className="viewfinder" aria-hidden="true"><i /><i /><i /><i /></div>
                <div className="frame-tools">
                  {state.screen !== 'home' && homeButton}
                  {feedbackButton}
                  {state.screen === 'home' ? <span className="frame-sign micro"><span className="live-dot" /> DAILY BUILD #{today.number}</span>
                    : <span className="frame-sign micro" aria-live="polite"><span className="live-dot" /> {stage.name}</span>}
                </div>
                {state.screen === 'home' && <Home startLabel={startLabel} onStart={() => openRound('start')} onHelp={() => setShowHelp(true)} />}
                {state.screen === 'reveal' && <Reveal key={state.round} state={state} onNext={() => openRound('next')} onReplay={() => dispatch({ type: 'replay-animation' })} />}
                {state.screen === 'recap' && <Recap day={state.day} results={state.results} onReplay={() => openRound('start')} />}
                <GameFooter credits={state.screen === 'home' || state.screen === 'recap'} />
              </div>}
          </GamePage>
        </AnimatePresence>
      </div>
      {showHelp && <HowToPlay onClose={() => setShowHelp(false)} />}
      {feedback && <FeedbackDialog context={feedback} onClose={() => setFeedback(undefined)} />}
    </MotionConfig>
  )
}
