export const feedbackTypes = [
  { id: 'missing-answer', label: 'Missing answer' },
  { id: 'question-error', label: 'Question error' },
  { id: 'other', label: 'Other feedback' },
] as const

export type FeedbackType = typeof feedbackTypes[number]['id']

export type FeedbackReport = {
  id: string
  type: FeedbackType
  message: string
  build?: string
  promptId?: string
  createdAt: number
  seenAt: number | null
}

export type FeedbackPage = { reports: FeedbackReport[]; total: number; unread: number }

export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message)
  }
}

export async function apiRequest<T>(path: string, method = 'GET', data?: object, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api/${path}`, {
    method,
    signal,
    ...(data && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result) {
    throw new ApiError(response.status, result?.error ?? 'The service is temporarily unavailable. Please try again later.')
  }
  return result
}

export function apiErrorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : 'Could not connect. Please try again.'
}
