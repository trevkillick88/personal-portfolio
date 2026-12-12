/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_DATE_STARTED_TECH: string
    readonly VITE_DATE_STARTED_DEV: string
    readonly VITE_DATE_STARTED_MANAGING: string
    readonly VITE_APP_ID: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
