'use client'

import { useEffect, useRef } from 'react'
import { track } from '@/lib/analytics'

interface Props {
    event: string
    data?: Record<string, string>
}

/** Fires `event` once when this marker (placed after an article body) scrolls into view. */
export default function ReadTracker({ event, data }: Props) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                track(event, data)
                observer.disconnect()
            }
        })
        observer.observe(el)
        return () => observer.disconnect()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [event])

    return <div ref={ref} aria-hidden className="h-px" />
}
