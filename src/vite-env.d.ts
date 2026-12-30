/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_VERSION: string
    readonly VITE_BUILD_DATE: string
    readonly VITE_PLAUSIBLE_DOMAIN: string
    readonly VITE_PLAUSIBLE_URL: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
