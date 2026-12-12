import { useEffect } from 'react'

const SITE_URL = 'https://trevkillick.dev'

type PageMeta = {
    /** Full document title */
    title: string
    /** Meta description, omit to keep the site-wide default from index.html */
    description?: string
    /** Route path used for the canonical URL, e.g. '/projects' */
    path?: string
    /** Ask search engines not to index this page (e.g. 404s) */
    noindex?: boolean
}

/**
 * Find or create a <meta>/<link> tag in the document head.
 * @param {string} selector - CSS selector for the existing tag
 * @param {Function} create - Builds the tag if it does not exist yet
 * @returns {T} The tag
 */
const upsert = <T extends HTMLElement>(
    selector: string,
    create: () => T,
): T => {
    const existing = document.head.querySelector<T>(selector)
    if (existing) return existing
    const el = create()
    document.head.appendChild(el)
    return el
}

/**
 * Set per-route title, description, canonical URL and robots directive.
 * Google renders JavaScript so picks these up; the static tags in index.html
 * remain the fallback for crawlers and link previews that do not.
 * @param {PageMeta} meta - Metadata for the current page
 */
export function usePageMeta({
    title,
    description,
    path,
    noindex = false,
}: PageMeta): void {
    useEffect(() => {
        document.title = title

        if (description) {
            upsert('meta[name="description"]', () => {
                const m = document.createElement('meta')
                m.name = 'description'
                return m
            }).content = description
        }

        if (path !== undefined) {
            upsert('link[rel="canonical"]', () => {
                const l = document.createElement('link')
                l.rel = 'canonical'
                return l
            }).href = `${SITE_URL}${path}`
        }

        upsert('meta[name="robots"]', () => {
            const m = document.createElement('meta')
            m.name = 'robots'
            return m
        }).content = noindex ? 'noindex, follow' : 'index, follow'
    }, [title, description, path, noindex])
}
