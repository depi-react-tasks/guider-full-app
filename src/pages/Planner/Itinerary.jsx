import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import TripAssistant from '../../components/TripAssistant.jsx'
import TripMap from '../../components/TripMap.jsx'

const days = [
  { day: 1, title: 'Giza Plateau & Grand Museum', items: ['09:00 Pyramids of Giza and the Sphinx', '13:30 Grand Egyptian Museum, Tutankhamun galleries', '19:00 Dinner in Zamalek'] },
  { day: 2, title: 'Historic Cairo & Hidden Alleys', items: ['10:00 Al-Darb Al-Ahmar walk', '13:00 Lunch at a local koshary house', '16:00 Khan El-Khalili and El Fishawy'] },
  { day: 3, title: 'Fly to Luxor, East Bank', items: ['08:00 Flight to Luxor', '11:00 Karnak Temple Complex', '17:00 Luxor Temple at sunset'] },
  { day: 4, title: 'West Bank & Valley of the Kings', items: ['06:30 Valley of the Kings', '11:00 Hatshepsut Temple', '16:00 Felucca sail on the Nile'] },
  { day: 5, title: 'Slow Morning & Departure', items: ['09:00 Luxor Museum', '12:00 Market and coffee', '15:00 Transfer to the airport'] },
]

const places = [
  { name: 'Grand Egyptian Museum', tag: 'Museums • Giza', note: 'Matched to your Museums & Art interest.', img: 'img/place-giza-v2.jpg' },
  { name: 'Karnak Temple', tag: 'Historical • Luxor', note: 'Matched to your History & Culture interest.', img: 'img/place-karnak-v2.jpg' },
  { name: 'Al-Darb Al-Ahmar', tag: 'Hidden Gem • Cairo', note: 'Matched to your Hidden Gems & Food interests.', img: 'img/place-islamic-cairo-v2.jpg', gem: true },
]

const budget = [
  ['Accommodation (4 nights)', '$520'],
  ['Transportation (Flight & Transfers)', '$360'],
  ['Food & Local Dining', '$260'],
  ['Activities & Attractions', '$200'],
  ['Other Expenses', '$80'],
]

const shortDate = (iso) => {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-').map(Number)
  if (!year || !month || !day) return iso
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function Itinerary() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const cities = params.get('cities') || 'Cairo,Luxor'
  const travellers = params.get('travellers') || '2'
  const start = params.get('start') || ''
  const end = params.get('end') || ''
  const dateLabel = start && end ? `${shortDate(start)} - ${shortDate(end)}` : 'Dec 20 - 24'
  const bookPath = `/planner/book?cities=${encodeURIComponent(cities)}&start=${start}&end=${end}&travellers=${travellers}`
  const [active, setActive] = useState(1)
  const [saved, setSaved] = useState(false)
  const [askRegenerate, setAskRegenerate] = useState(false)

  const cityLabel = cities.split(',').join(' & ')

  const openAssistant = () => {
    const node = document.getElementById('trip-assistant')
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="container-page flex flex-col gap-8 py-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
              <span className="msym text-[15px]">auto_awesome</span>
              Your Personalized Trip Is Ready!
            </span>
            <h1 className="font-headline text-3xl font-bold text-ink md:text-4xl">5 Days Exploring the Heart of {cityLabel}</h1>
            <p className="mt-1 text-sm text-ink-soft">Here&apos;s a travel plan created around your preferences.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={openAssistant} className="inline-flex items-center gap-1.5 rounded border border-teal bg-card px-4 py-2.5 text-sm font-semibold text-teal hover:bg-secondary-container">
              <span className="msym text-[18px]">chat</span> Edit with AI
            </button>
            <button type="button" onClick={() => setAskRegenerate(true)} className="inline-flex items-center gap-1.5 rounded border border-outline bg-card px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <span className="msym text-[18px]">refresh</span> Regenerate
            </button>
            <button type="button" onClick={() => setSaved(true)} className="inline-flex items-center gap-1.5 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-ink">
              <span className="msym text-[18px]">bookmark</span> {saved ? 'Trip Saved' : 'Save Trip'}
            </button>
          </div>
        </section>

        <section className="card grid grid-cols-12 items-center gap-6 p-6">
          <div className="col-span-12 overflow-hidden rounded-lg bg-surface-low md:col-span-4">
            <img src="img/hero-cairo-v2.jpg" alt="Cairo skyline" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="col-span-12 flex flex-col gap-4 md:col-span-8">
            <p className="text-base text-ink-soft">
              A balanced 5-day journey blending Giza&apos;s ancient monuments, Old Cairo&apos;s artisan alleys, and Luxor&apos;s monumental temples with local culinary stops.
            </p>
            <dl className="grid grid-cols-2 gap-4 border-t border-outline pt-3 md:grid-cols-4">
              {[
                ['Destinations', cityLabel, false],
                ['Dates', dateLabel, false],
                ['Travelers', travellers + ' Travelers', false],
                ['Est. Budget', '$1,420', true],
              ].map(([label, value, gold]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-ink-soft">{label}</dt>
                  <dd className={'font-headline text-base font-bold ' + (gold ? 'text-gold' : 'text-ink')}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="grid grid-cols-12 items-start gap-8">
          <div className="col-span-12 flex flex-col gap-8 lg:col-span-8">
            <section className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-xl font-bold text-ink">Daily Schedule</h2>
                <div className="flex flex-wrap items-center gap-1">
                  {days.map((item) => (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setActive(item.day)}
                      className={
                        active === item.day
                          ? 'rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground'
                          : 'rounded-full bg-surface-low px-3 py-1.5 text-xs font-semibold text-ink hover:bg-muted'
                      }
                    >
                      Day {item.day}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-outline pt-4">
                {days
                  .filter((item) => item.day === active)
                  .map((item) => (
                    <div key={item.day}>
                      <h3 className="text-base font-bold text-ink">Day {item.day} - {item.title}</h3>
                      <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                        {item.items.map((line) => (
                          <li key={line} className="flex gap-2"><span className="msym text-[16px] text-teal">schedule</span>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="font-headline text-xl font-bold text-ink">Recommended Places</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {places.map((place) => (
                  <div key={place.name} className="overflow-hidden rounded-lg border border-outline bg-card">
                    <img src={place.img} alt={place.name} className="aspect-[4/3] w-full object-cover" />
                    <div className="flex flex-col gap-1 p-4">
                      <span className={'text-xs font-semibold ' + (place.gem ? 'text-on-gold-container' : 'text-teal')}>{place.tag}</span>
                      <h3 className="font-headline text-base font-bold text-ink">{place.name}</h3>
                      <p className="text-xs text-ink-soft">{place.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="card flex flex-col gap-4 p-6">
                <div>
                  <h2 className="font-headline text-lg font-bold text-ink">Estimated Budget</h2>
                  <p className="text-xs text-ink-soft">Figures below are estimates for {travellers} travelers, not confirmed prices.</p>
                </div>
                <dl className="flex flex-col gap-2 text-sm">
                  {budget.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-2">
                      <dt className="text-ink-soft">{label}</dt>
                      <dd className="font-medium tabular-nums text-ink">{value}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 border-t border-outline pt-2 font-headline text-base font-bold text-primary-ink">
                    <dt>Estimated Total</dt>
                    <dd className="tabular-nums">$1,420 ($710 / person)</dd>
                  </div>
                </dl>
              </section>

              <TripMap />
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-4">
            <TripAssistant trip={{ cities: cityLabel, travellers }} />
          </aside>
        </div>

        <section className="card flex flex-wrap items-center justify-between gap-4 border border-outline p-6">
          <div>
            <h2 className="font-headline text-xl font-bold text-ink">Happy with this plan?</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Turn it into a booking request. We carry over {cityLabel}, {dateLabel} and {travellers} travelers, and you only add your contact details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={openAssistant} className="inline-flex items-center gap-1.5 rounded border border-outline bg-card px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <span className="msym text-[18px]">tune</span> Change the plan
            </button>
            <button type="button" onClick={() => navigate(bookPath)} className="btn-primary">
              <span className="msym text-[18px]">check_circle</span> Yes, I want this trip
            </button>
          </div>
        </section>
      </main>

      {askRegenerate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-lg border border-outline bg-card p-6">
            <h2 className="font-headline text-lg font-bold text-ink">Regenerate itinerary?</h2>
            <p className="mt-1 text-sm text-ink-soft">Regenerating will replace your current itinerary using your saved preferences.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setAskRegenerate(false)} className="rounded border border-outline px-4 py-2 text-sm font-semibold text-ink">Cancel</button>
              <button
                type="button"
                onClick={() => setAskRegenerate(false)}
                className="rounded bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
              >
                Regenerate Trip
              </button>
            </div>
          </div>
        </div>
      )}

      {saved && (
        <div className="fixed bottom-6 right-6 z-50 rounded-md bg-success px-4 py-3 text-sm font-semibold text-white shadow-lg">
          Your trip has been saved successfully!
        </div>
      )}
      <Footer />
    </div>
  )
}
