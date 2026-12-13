import { feedbackTypes, type FeedbackPage, type FeedbackReport } from './feedback'
import { BUILD_TIME_ZONE } from './data/dailyBuild'
import { questionsById } from './AdminQuestions'

const fullDate = new Intl.DateTimeFormat('en-US', {
  timeZone: BUILD_TIME_ZONE, month: 'short', day: 'numeric', year: 'numeric',
  hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
})
const shortDate = new Intl.DateTimeFormat('en-US', { timeZone: BUILD_TIME_ZONE, month: 'short', day: 'numeric' })

function typeLabel(type: FeedbackReport['type']) {
  return feedbackTypes.find(({ id }) => id === type)?.label ?? 'Feedback'
}

export function AdminInbox({ page, selected, busy, error, hasMore, onSelect, onRefresh, onMore }: {
  page?: FeedbackPage
  selected?: FeedbackReport
  busy: boolean
  error: string
  hasMore: boolean
  onSelect: (report: FeedbackReport) => void
  onRefresh: () => void
  onMore: () => void
}) {
  const prompt = selected?.promptId && questionsById.get(selected.promptId)
  return <>
    {error && <p className="admin-error" role="alert">{error}</p>}
    <div className="admin-split">
      <section className="admin-panel admin-list-panel" aria-label="Feedback reports">
        <div className="admin-list-head admin-inbox-head">
          <p className="admin-label">{page ? `${page.unread} new · ${page.total} total` : busy ? 'Loading feedback…' : 'Feedback reports'}</p>
          <button className="admin-button" type="button" disabled={busy} onClick={onRefresh}>Refresh</button>
        </div>
        {page?.reports.length ? <ol className="admin-list">
          {page.reports.map((report) => <li key={report.id}>
            <button type="button" className="admin-list-item admin-report-item" aria-pressed={selected?.id === report.id}
              disabled={busy} onClick={() => onSelect(report)}>
              <span className="admin-list-main">
                <small><span className="admin-status" data-new={report.seenAt === null}>{report.seenAt === null ? 'New' : 'Seen'}</span> {typeLabel(report.type)}</small>
                <strong>{report.message}</strong>
              </span>
              <time dateTime={new Date(report.createdAt).toISOString()}>{shortDate.format(report.createdAt)}</time>
            </button>
          </li>)}
        </ol> : page && <p className="admin-empty">No feedback has been submitted yet.</p>}
        {hasMore && <div className="admin-more">
          <button className="admin-button" type="button" disabled={busy} onClick={onMore}>Load older reports</button>
        </div>}
      </section>
      <section className="admin-panel admin-detail" aria-label="Selected feedback report">
        {selected ? <>
          <header className="admin-detail-header">
            <p className="admin-label"><span className="admin-status" data-new={selected.seenAt === null}>{selected.seenAt === null ? 'New' : 'Seen'}</span> {fullDate.format(selected.createdAt)}</p>
            <h2>{typeLabel(selected.type)}</h2>
          </header>
          {(selected.build || selected.promptId) && <div className="admin-report-context">
            {selected.build && <p className="admin-label">Build #{selected.build}</p>}
            {prompt ? <p>{prompt.text}</p> : selected.promptId && <p>Question {selected.promptId}</p>}
          </div>}
          <p className="admin-report-message">{selected.message}</p>
          {selected.seenAt && <p className="admin-seen-time">Seen {fullDate.format(selected.seenAt)}</p>}
          {selected.seenAt === null && error && <div className="admin-more">
            <button type="button" className="admin-button" disabled={busy} onClick={() => onSelect(selected)}>Mark as seen</button>
          </div>}
        </> : <p className="admin-empty">{page?.reports.length ? 'Open a report to read it and mark it as seen.' : 'Player feedback will appear here.'}</p>}
      </section>
    </div>
  </>
}
