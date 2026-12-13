import { createAdminApi } from '../server/feedback-api.js'
import { vercelFeedbackOptions } from '../server/redis-feedback.js'

export default { fetch: createAdminApi(vercelFeedbackOptions) }
