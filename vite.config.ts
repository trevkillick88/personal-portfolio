import { sentryVitePlugin } from '@sentry/vite-plugin'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import Sitemap from 'vite-plugin-sitemap'
import tailwindcss from '@tailwindcss/vite'
import { compression } from 'vite-plugin-compression2'
import legacy from '@vitejs/plugin-legacy'
import basicSsl from '@vitejs/plugin-basic-ssl'

const REQUIRED_DATES = [
    'VITE_DATE_STARTED_DEV',
    'VITE_DATE_STARTED_MANAGING',
    'VITE_DATE_STARTED_TECH',
] as const

/**
 * The home page works out "years of experience" from these dates, so a
 * missing or malformed value would render as NaN. Fail the build instead
 * of deploying that, and warn loudly in dev.
 */
const checkDates = (mode: string, isBuild: boolean) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_')
    const problems = REQUIRED_DATES.filter((key) =>
        Number.isNaN(new Date(env[key] ?? '').getTime()),
    )
    if (problems.length === 0) return
    const message = `Missing or invalid date env vars: ${problems.join(', ')}. Set them in .env (e.g. VITE_DATE_STARTED_DEV=2012-09-01).`
    if (isBuild) throw new Error(message)
    console.warn(`\n⚠️  ${message}\n`)
}

/**
 * Inline the (small) main stylesheet into index.html so it doesn't block first
 * paint with an extra request. The .css file is still emitted for anything else.
 */
const inlineCss = (): Plugin => ({
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
        order: 'post',
        handler(html, { bundle }) {
            if (!bundle) return html
            return html.replace(
                /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g,
                (tag, fileName: string) => {
                    const asset = bundle[fileName]
                    if (asset?.type !== 'asset') return tag
                    return `<style>${String(asset.source)}</style>`
                },
            )
        },
    },
})

// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
    checkDates(mode, command === 'build')
    return {
        build: {
            chunkSizeWarningLimit: 700,
            rolldownOptions: {
                treeshake: true, // Ensure tree shaking is enabled
                output: {
                    comments: { legal: false },
                },
            },
            sourcemap: true,
        },
        plugins: [
            inlineCss(),
            basicSsl(),
            react(),
            Sitemap({
                hostname: 'https://trevkillick.dev',
                readable: true,
                outDir: './dist',
                dynamicRoutes: ['/projects', '/privacy'],
                exclude: ['/assets'],
            }),
            ViteImageOptimizer({
                /* pass your config */
            }),
            compression(),
            legacy({
                targets: ['defaults', 'not IE 11'],
            }),
            sentryVitePlugin({
                org: 'trev-killick',
                project: 'personal-portfolio',
                sourcemaps: {
                    // Maps are uploaded to Sentry, don't publish them with the site
                    filesToDeleteAfterUpload: ['./dist/**/*.map'],
                },
                // Only error capture is used, so tree-shake the rest of the SDK
                bundleSizeOptimizations: {
                    excludeDebugStatements: true,
                    excludeTracing: true,
                    excludeReplayIframe: true,
                    excludeReplayShadowDom: true,
                    excludeReplayWorker: true,
                },
            }),
            tailwindcss(),
        ],
        css: {
            modules: false,
        },
    }
})
