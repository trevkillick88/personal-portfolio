// Only the parts of Sentry we use, so the lazily loaded chunk can be tree-shaken
export { captureException, init } from '@sentry/react'
