/**
 * Sentry is loaded lazily so it stays off the critical rendering path (better LCP).
 * Errors thrown before it has loaded are buffered and sent once it initialises.
 */
type SentryModule = typeof import('./sentry-lib.ts')
type CaptureContext = Parameters<SentryModule['captureException']>[1]

let sentryPromise: Promise<SentryModule> | undefined
const earlyErrors: unknown[] = []

const onError = (event: ErrorEvent) => {
    earlyErrors.push(event.error ?? event.message)
}
const onRejection = (event: PromiseRejectionEvent) => {
    earlyErrors.push(event.reason)
}

/**
 * Start buffering global errors until Sentry has loaded.
 * Call as early as possible (top of main.tsx).
 */
export function bufferEarlyErrors(): void {
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
}

/**
 * Load and initialise Sentry once, then flush any buffered errors.
 * @returns {Promise<SentryModule>} The initialised Sentry module
 */
export function loadSentry(): Promise<SentryModule> {
    sentryPromise ??= import('./sentry-lib.ts').then((Sentry) => {
        Sentry.init({
            dsn: 'https://464223fe3668387613f4f1e37dc3a3f7@o4508902300123136.ingest.de.sentry.io/4508902301499472',
            // Error capture only: no tracing or session replay (see bundleSizeOptimizations in vite.config.ts)
            // Drop session tracking: it sends a "session started" request on every visit, we only want errors
            integrations: (defaults) =>
                defaults.filter(({ name }) => name !== 'BrowserSession'),
        })
        // Sentry's own global handlers take over from here
        window.removeEventListener('error', onError)
        window.removeEventListener('unhandledrejection', onRejection)
        for (const error of earlyErrors.splice(0)) {
            Sentry.captureException(error)
        }
        return Sentry
    })
    return sentryPromise
}

/**
 * Report an error to Sentry, loading it first if needed.
 * @param {unknown} error - The error to report
 * @param {CaptureContext} context - Extra context (tags, extra data)
 */
export function captureException(
    error: unknown,
    context?: CaptureContext,
): void {
    loadSentry()
        .then((Sentry) => Sentry.captureException(error, context))
        .catch(() => undefined) // Blocked by an ad blocker etc.
}
