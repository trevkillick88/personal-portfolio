import { createRoot } from 'react-dom/client'
import App from './app.tsx'
import ErrorBoundary from './components/errorboundry.tsx'
import { ThemeProvider } from './theme.tsx'
import * as Sentry from '@sentry/react'
import {
    TelemetryDeckProvider,
    createTelemetryDeck,
} from '@typedigital/telemetrydeck-react'

const td = createTelemetryDeck({
    appID: import.meta.env.VITE_APP_ID ?? 'anonymous',
    clientUser: 'anonymous',
})

Sentry.init({
    dsn: 'https://464223fe3668387613f4f1e37dc3a3f7@o4508902300123136.ingest.de.sentry.io/4508902301499472',
    // Error capture only: no tracing or session replay (see bundleSizeOptimizations in vite.config.ts)
})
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
