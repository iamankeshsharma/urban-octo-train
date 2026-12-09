/// <reference types="vite/client" />

/// <reference types="vite/client" />

interface Window {
    turnstile?: Turnstile;
}

interface TurnstileRenderOptions {
    sitekey: string;
    action?: string;
    cData?: string;
    callback?: (token: string) => void;
    'error-callback'?: (errorCode: string) => void;
    'expired-callback'?: () => void;
    'timeout-callback'?: () => void;
    theme?: 'light' | 'dark' | 'auto';
    size?: 'normal' | 'compact' | 'flexible';
    language?: string;
    tabindex?: number;
    retry?: 'auto' | 'never';
    'retry-interval'?: number;
    execution?: 'render' | 'execute';
    appearance?: 'always' | 'execute' | 'interaction-only';
    'refresh-expired'?: 'auto' | 'manual' | 'never';
    'refresh-timeout'?: 'auto' | 'manual' | 'never';
}

interface Turnstile {
    render: (
        element: string | HTMLElement,
        options: TurnstileRenderOptions
    ) => string;

    reset: (widgetId: string) => void;

    getResponse: (widgetId: string) => string | undefined;

    remove: (widgetId: string) => void;
}

declare const turnstile: Turnstile;