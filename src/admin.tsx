import { StrictMode, useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/press-start-2p/latin-400.css'
import '@fontsource/vt323/latin-400.css'
import './styles.css'
import './admin.css'
import { AdminInbox } from './AdminInbox'
import { AdminQuestions, AdminSchedule } from './AdminQuestions'
import { ApiError, apiErrorMessage, apiRequest, type FeedbackPage, type FeedbackReport } from './feedback'
import { PixelIcon } from './PixelArt'

const sections = [
  { id: 'questions', label: 'Question bank' },
  { id: 'schedule', label: 'Upcoming builds' },
  { id: 'feedback', label: 'Feedback inbox' },
] as const

function activeSection() {
  return sections.find(({ id }) => location.hash === `#${id}`) ?? sections[0]
}

function AdminHeader({ onSignOut, signingOut }: { onSignOut?: () => void; signingOut?: boolean }) {
  return <header className="admin-top">
    <a className="admin-brand" href="../"><span className="admin-brand-icon"><PixelIcon name="gear" /></span> FIRST-ILLION</a>
    <div className="admin-top-actions">
      <a className="admin-button" href="../">Back to game</a>
      {onSignOut && <button className="admin-button" type="button" disabled={signingOut} onClick={onSignOut}>Sign out</button>}
    </div>
  </header>
}

function AdminDashboard({ onSignOut }: { onSignOut: () => void }) {
  const [section, setSection] = useState(activeSection)
  const [page, setPage] = useState<FeedbackPage>()
  const [offset, setOffset] = useState(0)
  const [selectedId, setSelectedId] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const request = useRef<AbortController>(null)
  const selected = page?.reports.find(({ id }) => id === selectedId)

  const loadInbox = useCallback(async (start: number) => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setBusy(true)
    setError('')
    try {
      const result = await apiRequest<FeedbackPage>(`admin?view=feedback&offset=${start}`, 'GET', undefined, controller.signal)
      if (controller.signal.aborted) return
      setPage((previous) => {
        if (!start || !previous) return result
        const known = new Set(previous.reports.map(({ id }) => id))
        return { ...result, reports: [...previous.reports, ...result.reports.filter(({ id }) => !known.has(id))] }
      })
      setOffset(start + result.reports.length)
    } catch (error) {
      if (controller.signal.aborted) return
      if (error instanceof ApiError && error.status === 401) onSignOut()
      else setError(apiErrorMessage(error))
    } finally {
      if (!controller.signal.aborted) setBusy(false)
    }
  }, [onSignOut])

  useEffect(() => {
    const handleHash = () => setSection(activeSection())
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  useEffect(() => {
    void loadInbox(0)
    return () => request.current?.abort()
  }, [loadInbox])

  async function openReport(report: FeedbackReport) {
    setSelectedId(report.id)
    if (report.seenAt !== null || busy) return
    setBusy(true)
    setError('')
    try {
      const { seenAt, unread } = await apiRequest<{ seenAt: number; unread: number }>('admin', 'PATCH', { id: report.id })
      setPage((previous) => previous && {
        ...previous,
        unread,
        reports: previous.reports.map((entry) => entry.id === report.id ? { ...entry, seenAt } : entry),
      })
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) onSignOut()
      else setError(apiErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    setSigningOut(true)
    setSignOutError('')
    try {
      await apiRequest('admin', 'DELETE')
      onSignOut()
    } catch (error) {
      setSignOutError(apiErrorMessage(error))
      setSigningOut(false)
    }
  }

  return <>
    <AdminHeader onSignOut={signOut} signingOut={signingOut} />
    <main className="admin-shell">
      <div className="admin-title-row">
        <div><p className="admin-label">Admin</p><h1>{section.label}</h1></div>
        {section.id === 'schedule' && <p className="admin-title-note">Today + 7 days <span>·</span> Eastern time</p>}
      </div>
      <nav className="admin-tabs" aria-label="Admin sections">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={section.id === id ? 'page' : undefined}
          onClick={() => { if (id === 'feedback' && section.id !== id && !busy) void loadInbox(0) }}>
          {label}{id === 'feedback' && !!page?.unread && <span className="admin-unread" aria-label={`${page.unread} new reports`}>{page.unread}</span>}
        </a>)}
      </nav>
      {signOutError && <p className="admin-error" role="alert">{signOutError}</p>}
      {section.id === 'questions' && <AdminQuestions />}
      {section.id === 'schedule' && <AdminSchedule />}
      {section.id === 'feedback' && <AdminInbox page={page} selected={selected} busy={busy} hasMore={!!page && offset < page.total} error={error}
        onSelect={openReport} onRefresh={() => { setSelectedId(undefined); void loadInbox(0) }} onMore={() => void loadInbox(offset)} />}
    </main>
  </>
}

function Admin() {
  const [session, setSession] = useState<'checking' | 'locked' | 'open'>('checking')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const lock = useCallback(() => setSession('locked'), [])

  useEffect(() => {
    const controller = new AbortController()
    void apiRequest<{ authenticated: boolean }>('admin', 'GET', undefined, controller.signal)
      .then(({ authenticated }) => {
        if (!controller.signal.aborted) setSession(authenticated ? 'open' : 'locked')
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setError(apiErrorMessage(error))
        lock()
      })
    return () => controller.abort()
  }, [lock])

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting || !password) return
    setSubmitting(true)
    setError('')
    try {
      await apiRequest('admin', 'POST', { password })
      setPassword('')
      setSession('open')
    } catch (error) {
      setError(apiErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return <div className="admin-app">
    {session === 'open' ? <AdminDashboard onSignOut={lock} /> : <>
      <AdminHeader />
      <main className="admin-gate">
        <div className="admin-panel admin-login">
          <span className="admin-login-icon"><PixelIcon name="gear" /></span>
          <h1>Admin sign-in</h1>
          {session === 'checking' ? <p role="status">Checking your session…</p> : <form onSubmit={signIn}>
            <label><span className="admin-label">Password</span>
              <input className="admin-input" type="password" name="password" autoComplete="current-password"
                value={password} required maxLength={256} onChange={(event) => setPassword(event.currentTarget.value)} />
            </label>
            {error && <p className="admin-error" role="alert">{error}</p>}
            <button className="admin-button admin-primary" type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'} <PixelIcon name="play" /></button>
          </form>}
        </div>
      </main>
    </>}
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><Admin /></StrictMode>)
