import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { useAuth } from '../../lib/auth.jsx'

const days = [
  { day: 1, title: 'Giza Plateau & Grand Museum', items: ['09:00 Pyramids of Giza and the Sphinx', '13:30 Grand Egyptian Museum, Tutankhamun galleries', '19:00 Dinner in Zamalek'] },
  { day: 2, title: 'Historic Cairo & Hidden Alleys', items: ['10:00 Al-Darb Al-Ahmar walk', '13:00 Lunch at a local koshary house', '16:00 Khan El-Khalili and El Fishawy'] },
  { day: 3, title: 'Fly to Luxor, East Bank', items: ['08:00 Flight to Luxor', '11:00 Karnak Temple Complex', '17:00 Luxor Temple at sunset'] },
  { day: 4, title: 'West Bank & Valley of the Kings', items: ['06:30 Valley of the Kings', '11:00 Hatshepsut Temple', '16:00 Felucca sail on the Nile'] },
  { day: 5, title: 'Slow Morning & Departure', items: ['09:00 Luxor Museum', '12:00 Market and coffee', '15:00 Transfer to the airport'] },
]

const budget = [
  ['Accommodation (4 nights)', '$520'],
  ['Transportation (flight & transfers)', '$360'],
  ['Food & local dining', '$260'],
  ['Activities & attractions', '$200'],
  ['Other expenses', '$80'],
]

export default function Itinerary() {
  const [params] = useSearchParams()
  const { loggedIn } = useAuth()
  const cities = params.get('cities') || 'Cairo,Luxor'
  const travellers = params.get('travellers') || '2'
  const [active, setActive] = useState(1)
  const [saved, setSaved] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Your trip is ready. What would you like to change?' },
  ])
  const [draft, setDraft] = useState('')

  const send = () => {
    if (!draft.trim()) return
    setMessages((list) => [...list, { from: 'me', text: draft }, { from: 'ai', text: 'Done. I rebuilt that day around your note and kept the rest of the plan as it was.' }])
    setDraft('')
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <section className="bg-deep py-12 text-white">
        <div className="container-page">
          <span className="eyebrow text-primary-container">AI Trip Planner</span>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Your Personalized Trip Is Ready!</h1>
          <p className="mt-2 text-sm text-white/80">5 Days exploring {cities.split(',').join(' & ')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => setChatOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur">
              <span className="msym text-[18px]">chat</span> Edit with AI
            </button>
            <button type="button" onClick={() => setSaved(true)} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur">
              <span className="msym text-[18px]">bookmark</span> {saved ? 'Trip saved' : 'Save Trip'}
            </button>
            {!loggedIn && (
              <Link to="/login?next=%2Fplanner%2Fitinerary" className="btn-primary">Log in to keep this plan</Link>
            )}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="card mb-6 grid gap-3 p-5 sm:grid-cols-4">
            {[['Destinations', cities.split(',').join(' & ')], ['Dates', '5 days'], ['Travelers', `${travellers} Travelers`], ['Est. Budget', '$1,420']].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-ink-soft">{label}</p>
                <p className="text-sm font-bold text-primary-ink">{value}</p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-extrabold text-primary-ink">Daily Schedule</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {days.map((item) => (
              <button
                key={item.day}
                type="button"
                onClick={() => setActive(item.day)}
                className={active === item.day ? 'btn-primary px-3 py-1.5 text-xs' : 'btn-outline px-3 py-1.5 text-xs'}
              >
                Day {item.day}
              </button>
            ))}
          </div>

          <div className="card mt-4 p-5">
            {days
              .filter((item) => item.day === active)
              .map((item) => (
                <div key={item.day}>
                  <h3 className="text-base font-bold text-primary-ink">Day {item.day} - {item.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                    {item.items.map((line) => (
                      <li key={line} className="flex gap-2"><span className="msym text-[16px] text-teal">schedule</span>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>

          <h2 className="mt-8 text-xl font-extrabold text-primary-ink">Recommended Places</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              { name: 'Grand Egyptian Museum', note: 'Matched to your Museums & Art interest.' },
              { name: 'Karnak Temple', note: 'Matched to your History & Culture interest.' },
              { name: 'Al-Darb Al-Ahmar', note: 'Matched to your Hidden Gems & Food interests.' },
            ].map((place) => (
              <div key={place.name} className="card p-4">
                <p className="text-sm font-bold text-primary-ink">{place.name}</p>
                <p className="mt-1 text-xs text-ink-soft">{place.note}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-extrabold text-primary-ink">Estimated Budget</h3>
            <p className="mt-1 text-xs text-ink-soft">Estimates for {travellers} travelers, not confirmed prices.</p>
            <dl className="mt-3 space-y-2 text-sm">
              {budget.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-2">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-semibold text-primary-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex justify-between border-t border-muted2 pt-3 text-sm font-extrabold text-primary-ink">
              <span>Estimated Total</span>
              <span>$1,420 ($710 / person)</span>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-extrabold text-primary-ink">Interactive Trip Map</h3>
            <div className="mt-3 flex h-32 items-center justify-center rounded-xl bg-muted text-xs text-ink-soft">Map preview</div>
            <p className="mt-2 text-xs text-ink-soft">3 pins across {cities.split(',').join(' and ')}.</p>
          </div>
        </aside>
      </section>

      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="card w-full max-w-md p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-primary-ink"><span className="msym text-primary">auto_awesome</span> AI Trip Assistant</h3>
              <button type="button" onClick={() => setChatOpen(false)} aria-label="Close" className="rounded-full p-1 hover:bg-muted"><span className="msym text-ink-soft">close</span></button>
            </div>
            <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">
              {messages.map((message, index) => (
                <p key={index} className={message.from === 'ai' ? 'rounded-2xl bg-muted p-3 text-sm text-ink' : 'rounded-2xl bg-primary p-3 text-sm text-white'}>{message.text}</p>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask for a change..." className="input py-2 text-sm" />
              <button type="button" onClick={send} className="btn-primary px-4 py-2"><span className="msym text-[18px]">send</span></button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Make it more budget-friendly', 'Add hidden gems', 'Change Day 2'].map((chip) => (
                <button key={chip} type="button" onClick={() => setDraft(chip)} className="rounded-full border border-outline px-3 py-1 text-xs font-semibold text-ink-soft">{chip}</button>
              ))}
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  )
}
