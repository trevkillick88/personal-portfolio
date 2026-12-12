import { createRoot } from 'react-dom/client'
import App from './app.tsx'
import ErrorBoundary from './components/errorboundry.tsx'
import { ThemeProvider } from './theme.tsx'
import { bufferEarlyErrors, loadSentry } from './sentry.ts'

import {
    TelemetryDeckProvider,
    createTelemetryDeck,
} from '@typedigital/telemetrydeck-react'

// Catch errors thrown before Sentry has loaded
bufferEarlyErrors()

const td = createTelemetryDeck({
    appID: import.meta.env.VITE_APP_ID ?? 'anonymous',
    clientUser: 'anonymous',
})

// Load Sentry once the page has finished loading so it doesn't delay first paint
if (document.readyState === 'complete') {
    loadSentry().catch(() => undefined)
} else {
    window.addEventListener(
        'load',
        () => {
            loadSentry().catch(() => undefined)
        },
        { once: true },
    )
}
const container = document.getElementById('app-container')

if (container) {
    createRoot(container).render(
        <TelemetryDeckProvider telemetryDeck={td}>
            <ErrorBoundary>
                <ThemeProvider>
                    <App />
                </ThemeProvider>
            </ErrorBoundary>
        </TelemetryDeckProvider>,
    )
} else {
    console.error('App container not found')
}
