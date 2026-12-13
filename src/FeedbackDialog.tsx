import { useEffect, useRef, useState, type FormEvent } from 'react'
import { apiErrorMessage, apiRequest, feedbackTypes, type FeedbackType } from './feedback'
import { PixelIcon } from './PixelArt'
import type { Prompt } from './data/questionTypes'

export type FeedbackContext = {
  build: string
  prompts: readonly Prompt[]
  promptId?: string
}

export function FeedbackDialog({ context, onClose }: { context: FeedbackContext; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [type, setType] = useState<FeedbackType>(context.promptId ? 'missing-answer' : 'other')
  const [promptId, setPromptId] = useState(context.promptId ?? '')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const done = useRef<HTMLButtonElement>(null)
  const submissionId = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  useEffect(() => {
    if (status === 'sent') done.current?.focus()
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== 'idle' || !message.trim()) return
    setStatus('sending')
    setError('')
    submissionId.current ??= globalThis.crypto?.randomUUID?.()
    try {
      await apiRequest('feedback', 'POST', {
        type, message, build: context.build, promptId: promptId || undefined, submissionId: submissionId.current,
      })
      setStatus('sent')
    } catch (error) {
      setError(apiErrorMessage(error))
      setStatus('idle')
    }
  }

  return <dialog className="pixel-dialog feedback-dialog" aria-labelledby="player-feedback-title" ref={dialog} onClose={onClose}
    onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}>
    <div className="dialog-body">
      <header className="dialog-header">
        <h2 id="player-feedback-title">Send feedback</h2>
        <button type="button" className="icon-button" aria-label="Close feedback" onClick={() => dialog.current?.close()}><PixelIcon name="cross" /></button>
      </header>
      {status === 'sent' ? <>
        <p role="status">Feedback received. Thanks for helping improve the game.</p>
        <button ref={done} type="button" className="pixel-button primary dialog-cta" onClick={() => dialog.current?.close()}>DONE</button>
      </> : <form className="feedback-form" onSubmit={submit} onChange={() => { submissionId.current = undefined }}>
        <fieldset disabled={status === 'sending'}>
          <label className="feedback-field">
            <span className="micro">Feedback type</span>
            <select value={type} onChange={(event) => setType(event.currentTarget.value as FeedbackType)}>
              {feedbackTypes.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          {context.prompts.length > 0 && <label className="feedback-field">
            <span className="micro">Related question</span>
            <select value={promptId} onChange={(event) => setPromptId(event.currentTarget.value)}>
              <option value="">General feedback</option>
              {context.prompts.map((prompt, index) => <option key={prompt.id} value={prompt.id}>{index + 1}. {prompt.text}</option>)}
            </select>
          </label>}
          <label className="feedback-field">
            <span className="micro">Message</span>
            <textarea required rows={4} maxLength={1500} value={message} onChange={(event) => setMessage(event.currentTarget.value)}
              placeholder={type === 'missing-answer' ? 'What answer should we check?' : 'What should we know?'} />
          </label>
        </fieldset>
        {error && <p className="feedback-error" role="alert">{error}</p>}
        <button type="submit" className="pixel-button primary dialog-cta" disabled={status === 'sending' || !message.trim()}>
          {status === 'sending' ? 'SENDING…' : 'SEND FEEDBACK'} <PixelIcon name="play" />
        </button>
      </form>}
    </div>
  </dialog>
}
