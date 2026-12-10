import { useEffect, useRef, useState } from 'react'
import { getReply } from '../lib/chatBrain.js'

// The Guider assistant service that already runs as the standalone chatbot.
// It answers POST /api/chat with { history: [{who, text}], lang } -> { text }.
const SERVICE = 'https://guider-chatbot.onrender.com/api/chat'
const CHIPS = ['Make more budget-friendly', 'Add hidden gems', 'Change Day 2']

export default function TripAssistant({ trip }) {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Your trip is ready! What would you like to change?' },
  ])
  const [draft, setDraft] = useState('')
  const [waiting, setWaiting] = useState(false)
  const [online, setOnline] = useState(null) // null = untested, true/false after first reply
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, waiting])

  const history = messages.map((m) => ({ who: m.from === 'ai' ? 'bot' : 'user', text: m.text }))

  const askService = async (nextHistory) => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 9000)
    try {
      const res = await fetch(SERVICE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: nextHistory, lang: 'en' }),
        signal: controller.signal,
      })
      if (!res.ok) return null
      const data = await res.json()
      return data && data.text ? data.text : null
    } catch {
      return null
    } finally {
      clearTimeout(timer)
    }
  }

  const send = async (text) => {
    const body = (text || draft).trim()
    if (!body || waiting) return
    const nextHistory = [...history, { who: 'user', text: body }]
    setMessages((list) => [...list, { from: 'me', text: body }])
    setDraft('')
    setWaiting(true)
    const answer = await askService(nextHistory)
    setWaiting(false)
    if (answer) {
      setOnline(true)
      setMessages((list) => [...list, { from: 'ai', text: answer }])
    } else {
      setOnline(false)
      setMessages((list) => [
        ...list,
        { from: 'ai', text: getReply(body, 'en'), offline: true },
      ])
    }
  }

  return (
    <div id="trip-assistant" className="card flex flex-col p-0">
      <div className="flex items-center justify-between gap-2 border-b border-muted2 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal">
            <span className="msym text-[18px]">auto_awesome</span>
          </span>
          <h3 className="text-sm font-bold text-primary-ink">AI Trip Assistant</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal/10 px-2 py-1 text-[11px] font-semibold text-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" /> Context Active
        </span>
      </div>

      <div ref={listRef} className="max-h-72 space-y-2 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <div key={i}>
            <p
              className={
                m.from === 'ai'
                  ? 'rounded-2xl rounded-tl-sm bg-muted px-3 py-2 text-sm text-ink'
                  : 'ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-teal px-3 py-2 text-sm text-white'
              }
            >
              {m.text}
            </p>
            {m.offline && (
              <p className="mt-1 text-[11px] text-ink-soft">
                Short answer from the offline version: the AI is not reachable right now.
              </p>
            )}
          </div>
        ))}
        {waiting && <p className="w-fit rounded-2xl bg-muted px-3 py-2 text-sm text-ink-soft">Typing...</p>}
      </div>

      <div className="flex flex-wrap gap-2 px-4 pb-3">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => send(chip)}
            className="rounded-full border border-outline px-3 py-1 text-[11px] font-semibold text-ink-soft hover:border-teal hover:text-teal"
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="flex items-center gap-2 border-t border-muted2 px-3 py-3"
      >
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask for a change..."
          className="input flex-1 py-2 text-sm"
        />
        <button type="submit" aria-label="Send" className="grid h-9 w-9 place-items-center rounded-full bg-teal text-white">
          <span className="msym text-[18px]">send</span>
        </button>
      </form>

      <p className="px-4 pb-4 text-[11px] leading-relaxed text-ink-soft">
        {online === false
          ? 'Interim assistant: offline Guider bot answers. The AI planner is not live yet.'
          : online === true
            ? 'Interim assistant: replies come from the existing Guider chatbot service. The AI planner itself is not live yet.'
            : 'Interim assistant for the trip plan. The AI planner is not live yet.'}
        {trip && trip.cities ? ' Trip context: ' + trip.cities + '.' : ''}
      </p>
    </div>
  )
}
