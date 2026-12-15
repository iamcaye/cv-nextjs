// Thin wrapper around the Umami tracker loaded in app/layout.tsx.
// Clicks are tracked declaratively with data-umami-event attributes;
// use track() only for events that are not a click (e.g. read completion).

type EventData = Record<string, string | number | boolean>

declare global {
    interface Window {
        umami?: { track: (event: string, data?: EventData) => void }
    }
}

export function track(event: string, data?: EventData) {
    if (typeof window === 'undefined') return
    window.umami?.track(event, data)
}
