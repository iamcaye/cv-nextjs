'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface Props {
  /** CSS selector of the element whose text is read (the article body). */
  target: string
  /** Read before the body: title, description… */
  intro?: string[]
}

interface Chunk {
  text: string
  el: Element | null
}

type Status = 'idle' | 'playing' | 'paused'

const RATES = [0.75, 1, 1.25, 1.5, 2]
const BLOCKS = 'h2, h3, h4, p, li, figcaption, .hiw-callout-label'
// Never read: code, display math, tables.
const SKIP = 'pre, table, .katex-display, [data-rehype-pretty-code-title], [aria-hidden="true"]'
// Chrome's online voices stop silently after ~15 s, so keep utterances short.
const MAX_CHARS = 220
const ACTIVE = 'hiw-tts-active'

function blockText(el: Element): string {
  const clone = el.cloneNode(true) as Element
  clone.querySelectorAll(SKIP).forEach((n) => n.remove())
  // Inline math: read the MathML characters, not the TeX source or the visual layer.
  clone.querySelectorAll('.katex').forEach((k) => {
    const mathml = k.querySelector('.katex-mathml math')
    mathml?.querySelectorAll('annotation').forEach((a) => a.remove())
    k.replaceWith(mathml?.textContent ?? '')
  })
  return (clone.textContent ?? '').replace(/\s+/g, ' ').trim()
}

function split(text: string): string[] {
  if (text.length <= MAX_CHARS) return [text]
  const sentences = text.match(/[^.!?;:]+[.!?;:]+["')\]]*\s*|[^.!?;:]+$/g) ?? [text]
  const out: string[] = []
  let current = ''
  for (const s of sentences) {
    if (current && (current + s).length > MAX_CHARS) {
      out.push(current.trim())
      current = ''
    }
    current += s
  }
  if (current.trim()) out.push(current.trim())
  return out
}

function collect(target: string, intro: string[]): Chunk[] {
  const chunks: Chunk[] = intro.flatMap((t) => split(t).map((text) => ({ text, el: null })))
  const root = document.querySelector(target)
  if (!root) return chunks
  const blocks = Array.from(root.querySelectorAll(BLOCKS)).filter(
    (el) =>
      !el.closest(SKIP) &&
      // A <p> inside an <li> is read as part of the <li>.
      !el.parentElement?.closest(BLOCKS),
  )
  for (const el of blocks) {
    const text = blockText(el)
    if (text) chunks.push(...split(text).map((t) => ({ text: t, el })))
  }
  return chunks
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang))
  return (
    voices.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) ??
    voices.find((v) => v.name.startsWith('Google')) ??
    voices.find((v) => v.default) ??
    voices[0]
  )
}

function isVisible(el: Element) {
  const r = el.getBoundingClientRect()
  return r.top >= 80 && r.bottom <= window.innerHeight
}

export default function ReadAloud({ target, intro = [] }: Props) {
  const [supported, setSupported] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [rate, setRate] = useState(1)
  const [progress, setProgress] = useState(0)

  const chunks = useRef<Chunk[]>([])
  const index = useRef(0)
  const run = useRef(0) // invalidates callbacks of cancelled utterances
  const rateRef = useRef(rate)
  const active = useRef<Element | null>(null)

  const highlight = (el: Element | null) => {
    if (active.current === el) return
    active.current?.classList.remove(ACTIVE)
    active.current = el
    if (el) {
      el.classList.add(ACTIVE)
      if (!isVisible(el)) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const stop = useCallback(() => {
    run.current++
    window.speechSynthesis.cancel()
    highlight(null)
    index.current = 0
    setProgress(0)
    setStatus('idle')
  }, [])

  // Pausing is cancel + remember position: speechSynthesis.pause() is unreliable
  // (Android ignores it, Chrome drops paused queues after a while).
  const speakFrom = useCallback((start: number) => {
    const synth = window.speechSynthesis
    const token = ++run.current
    synth.cancel()
    const lang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2)
    const voice = pickVoice(lang)

    const speak = (i: number) => {
      if (token !== run.current) return
      if (i >= chunks.current.length) {
        stop()
        return
      }
      index.current = i
      setProgress(i / chunks.current.length)
      const chunk = chunks.current[i]
      highlight(chunk.el)
      const u = new SpeechSynthesisUtterance(chunk.text)
      u.lang = voice?.lang ?? document.documentElement.lang ?? 'en'
      if (voice) u.voice = voice
      u.rate = rateRef.current
      u.onend = () => speak(i + 1)
      u.onerror = (e) => {
        if (e.error === 'interrupted' || e.error === 'canceled') return
        speak(i + 1)
      }
      synth.speak(u)
    }

    setStatus('playing')
    speak(start)
  }, [stop])

  const play = () => {
    if (status === 'idle') {
      chunks.current = collect(target, intro)
      if (!chunks.current.length) return
      speakFrom(0)
    } else {
      speakFrom(index.current)
    }
  }

  const pause = () => {
    run.current++
    window.speechSynthesis.cancel()
    setStatus('paused')
  }

  const cycleRate = () => {
    const next = RATES[(RATES.indexOf(rate) + 1) % RATES.length]
    setRate(next)
    rateRef.current = next
    if (status === 'playing') speakFrom(index.current)
  }

  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    setSupported(true)
    // Some browsers populate voices lazily.
    window.speechSynthesis.getVoices()
    const synth = window.speechSynthesis
    return () => {
      run.current++
      synth.cancel()
      active.current?.classList.remove(ACTIVE)
    }
  }, [])

  if (!supported) return null

  const btn =
    'inline-flex items-center gap-1.5 hover:text-[#f97316] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#f97316] rounded-sm'

  return (
    <div role="group" aria-label="Listen to this chapter" className="flex items-center gap-4">
      {status === 'playing' ? (
        <button type="button" onClick={pause} className={btn} aria-label="Pause reading">
          <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="1" y="0" width="3" height="10" />
            <rect x="6" y="0" width="3" height="10" />
          </svg>
          Pause
        </button>
      ) : (
        <button
          type="button"
          onClick={play}
          data-umami-event="read-aloud"
          data-umami-event-action={status === 'paused' ? 'resume' : 'play'}
          className={btn}
          aria-label={status === 'paused' ? 'Resume reading' : 'Listen to this chapter'}
        >
          <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M1 0l9 5-9 5z" />
          </svg>
          {status === 'paused' ? 'Resume' : 'Listen'}
        </button>
      )}
      {status !== 'idle' && (
        <>
          <button type="button" onClick={stop} className={btn} aria-label="Stop reading">
            <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <rect width="10" height="10" />
            </svg>
            Stop
          </button>
          <span aria-hidden className="tabular-nums">{Math.round(progress * 100)}%</span>
        </>
      )}
      <button
        type="button"
        onClick={cycleRate}
        className={`${btn} tabular-nums`}
        aria-label={`Reading speed ${rate}x, change`}
      >
        {rate}×
      </button>
    </div>
  )
}
