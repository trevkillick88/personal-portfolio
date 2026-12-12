import type React from 'react'
import {
    lazy,
    type ReactNode,
    Suspense,
    useEffect,
    useLayoutEffect,
} from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useTelemetryDeck } from '@typedigital/telemetrydeck-react'
import './css/app.css'
import NavBar from './components/navbar.tsx'
import Footer from './components/footer.tsx'
import Home from './pages/home.tsx'

//-- Home is the landing page so ships in the main bundle, the rest load on demand
const NotFound = lazy(() => import('./pages/notfound.tsx'))
const Privacy = lazy(() => import('./pages/privacy.tsx'))
const Projects = lazy(() => import('./pages/projects.tsx'))

//-- Type interface for children in wrapper
interface WrapperProps {
    children: ReactNode
}
//--
const Wrapper: React.FC<WrapperProps> = ({ children }) => {
    const { pathname } = useLocation()
    const { signal } = useTelemetryDeck()
    // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger, the effect must re-run on every route change
    useLayoutEffect(() => {
        // Scroll to the top of the page when the route changes
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, [pathname])
    useEffect(() => {
        // Record a page view for every route change
        signal('pageview', { component: 'Page', path: pathname }).catch(
            () => undefined,
        )
    }, [pathname, signal])
    return children
}

/**
 * Main App Function
 * @returns {React.ReactElement} - React Element
 */
function App(): React.ReactElement {
    return (
        <BrowserRouter>
            <Wrapper>
                <NavBar />

                <main className="relative isolate" id="content-container">
                    <Suspense fallback={null}>
                        <Routes>
                            <Route>
                                <Route element={<Home />} index />

                                <Route element={<Projects />} path="projects" />

                                <Route element={<Privacy />} path="privacy" />

                                <Route element={<NotFound />} path="*" />
                            </Route>
                        </Routes>
                    </Suspense>
                </main>

                <Footer />
            </Wrapper>
        </BrowserRouter>
    )
}

export default App
