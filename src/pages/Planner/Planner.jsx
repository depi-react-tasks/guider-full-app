import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { PageHero, Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'

const interests = ['History & Culture', 'Museums & Art', 'Nature & Wildlife', 'Adventure', 'Beaches', 'Food & Local Cuisine', 'Religious Sites', 'Shopping', 'Hidden Gems', 'Architecture']
const cityOptions = ['Cairo', 'Giza', 'Luxor', 'Aswan', 'Siwa Oasis', 'Fayoum', 'Dahab', 'Alexandria']

export default function Planner() {
  const navigate = useNavigate()
  const { loggedIn } = useAuth()
  const [cities, setCities] = useState(['Cairo', 'Luxor'])
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [budget, setBudget] = useState('Moderate')
  const [travellers, setTravellers] = useState(2)
  const [picked, setPicked] = useState(['History & Culture', 'Museums & Art'])
  const [error, setError] = useState('')

  const toggleCity = (city) => setCities((list) => (list.includes(city) ? list.filter((item) => item !== city) : [...list, city]))
  const toggleInterest = (item) => setPicked((list) => (list.includes(item) ? list.filter((value) => value !== item) : [...list, item]))

  const generate = () => {
    if (!loggedIn) {
      navigate(`/login?next=${encodeURIComponent('/planner')}`)
      return
    }
    if (cities.length === 0) return setError('Pick at least one city.')
    if (!start || !end) return setError('Choose your start and end dates.')
    if (end < start) return setError('End date must be after start date.')
    setError('')
    navigate(`/planner/itinerary?cities=${encodeURIComponent(cities.join(','))}&start=${start}&end=${end}&travellers=${travellers}`)
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <PageHero
        eyebrow="Guider AI Assistant"
        title="Let’s Plan Your Next Adventure"
        subtitle="Tell us what you love, where you want to go, and how you like to travel. Our AI will create a personalized itinerary just for you."
        image="img/stitch/sunset-feluccas-sailing-along-the-nile-i.jpg"
      />

      <section className="container-page py-10">
        {!loggedIn && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline bg-card p-5">
            <div className="flex items-start gap-2">
              <span className="msym text-primary">lock</span>
              <div>
                <p className="text-sm font-semibold text-ink">Sign in to use AI Trip Planner</p>
                <p className="text-xs text-ink-soft">
                  Create a free Guider account or log in to generate and save personalized AI itineraries.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => navigate('/')} className="btn-outline">Cancel</button>
              <button
                type="button"
                onClick={() => navigate(`/login?next=${encodeURIComponent('/planner')}`)}
                className="btn-primary"
              >
                Log In &amp; Start Planning
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="card p-6" id="preferences">
            <h1 className="text-2xl font-bold text-ink">Trip Preferences</h1>
            <p className="mt-1 text-sm text-ink-soft">Complete your preferences below to generate a tailored day-by-day itinerary.</p>

            <div className="mt-6">
              <span className="mb-1 block text-sm font-semibold text-primary-ink">Where do you want to go? <span className="text-danger">*</span></span>
              <div className="flex flex-wrap gap-2">
                {cityOptions.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => toggleCity(city)}
                    className={cities.includes(city) ? 'btn-primary px-3 py-1.5 text-xs' : 'btn-outline px-3 py-1.5 text-xs'}
                  >
                    {cities.includes(city) ? <span className="msym text-[14px]">check</span> : <span className="msym text-[14px]">add</span>}
                    {city}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-soft">Selected cities: {cities.join(', ') || 'none yet'}</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Start Date" required>
                <input type="date" value={start} onChange={(event) => setStart(event.target.value)} className="input py-2" />
              </Field>
              <Field label="End Date" required>
                <input type="date" value={end} onChange={(event) => setEnd(event.target.value)} className="input py-2" />
              </Field>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Estimated Budget">
                <div className="flex gap-2">
                  <select value={currency} onChange={(event) => setCurrency(event.target.value)} className="input w-24 py-2">
                    <option>USD</option>
                    <option>EGP</option>
                  </select>
                  <select value={budget} onChange={(event) => setBudget(event.target.value)} className="input py-2">
                    <option>Budget</option>
                    <option>Moderate</option>
                    <option>Comfort</option>
                    <option>Luxury</option>
                  </select>
                </div>
              </Field>
              <Field label="Who’s joining the trip?">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setTravellers((v) => Math.max(1, v - 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">-</button>
                  <span className="w-8 text-center text-sm font-bold text-primary-ink">{travellers}</span>
                  <button type="button" onClick={() => setTravellers((v) => Math.min(12, v + 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">+</button>
                </div>
              </Field>
            </div>

            <div className="mt-6">
              <span className="mb-1 block text-sm font-semibold text-primary-ink">What are you interested in?</span>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={picked.includes(item) ? 'rounded-full bg-primary-container px-3 py-1.5 text-xs font-bold text-primary-ink' : 'rounded-full border border-outline px-3 py-1.5 text-xs font-semibold text-ink-soft'}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-danger">
                <span className="msym text-[16px]">error</span> {error}
              </p>
            )}

            <button type="button" onClick={generate} className="btn-primary mt-6 w-full justify-center">
              <span className="msym text-[18px]">auto_awesome</span> Generate My Trip
            </button>
          </div>

          <aside className="card h-fit p-5">
            <h3 className="text-sm font-bold text-primary-ink">How it works</h3>
            <ol className="mt-3 space-y-3 text-sm text-ink-soft">
              <li className="flex gap-2"><span className="msym text-[18px] text-primary">looks_one</span>Pick your cities, dates and interests.</li>
              <li className="flex gap-2"><span className="msym text-[18px] text-primary">looks_two</span>Get a day-by-day itinerary with estimated budget.</li>
              <li className="flex gap-2"><span className="msym text-[18px] text-primary">looks_3</span>Refine any day by chatting with the AI assistant.</li>
            </ol>
            <p className="mt-4 rounded-xl bg-muted p-3 text-xs text-ink-soft">Budget figures are estimates, not confirmed prices.</p>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  )
}
