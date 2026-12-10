import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { DestinationCard, TripCard } from '../../components/cards.jsx'
import { SectionHead } from '../../components/ui.jsx'
import { destinations, destinationCategories } from '../../data/destinations.js'
import { trips } from '../../data/trips.js'

export default function Home() {
  const navigate = useNavigate()
  const featured = destinations.slice(0, 3)
  const popular = trips.slice(0, 2)

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-deep">
        <img src="img/hero-cairo.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/75 to-deep/30" />
        <div className="container-page relative py-16 text-white md:py-24">
          <span className="eyebrow text-primary-container">Discover Egypt with Local Insight</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Explore Iconic Landmarks, Hidden Gems & Guided Journeys
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/80 md:text-base">
            Browse curated destinations, request trips, connect with vetted local tour guides, or build your own
            itinerary with the AI Trip Planner.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/explore" className="btn-primary justify-center">
              <span className="msym text-[18px]">search</span> Explore Destinations
            </Link>
            <Link
              to="/planner"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              <span className="msym text-[18px]">auto_awesome</span> AI Trip Planner
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-14">
        <SectionHead
          eyebrow="Explore by Category"
          title="Start with what inspires your next trip"
          action={
            <Link to="/explore" className="flex items-center gap-1 text-sm font-semibold text-primary">
              View All Destinations <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {destinationCategories.map((category) => (
            <Link
              key={category.label}
              to="/explore"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-muted2 bg-card px-3 py-6 text-center transition hover:border-primary hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary-ink">
                <span className="msym">{category.icon}</span>
              </span>
              <span className="text-xs font-bold text-primary-ink">{category.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="container-page pb-14">
        <SectionHead
          eyebrow="Featured Destinations"
          title="Handpicked places across Egypt"
          subtitle="Explore at your own pace, then plan the visit with AI."
          action={
            <Link to="/explore" className="flex items-center gap-1 text-sm font-semibold text-primary">
              Explore All <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((place) => (
            <DestinationCard key={place.slug} place={place} onSave={() => navigate('/login?next=%2Fhome')} />
          ))}
        </div>
      </section>

      {/* Trips */}
      <section className="bg-card py-14">
        <div className="container-page">
          <SectionHead
            eyebrow="Popular Curated Trips"
            title="Journeys travelers love"
            action={
              <Link to="/trips" className="flex items-center gap-1 text-sm font-semibold text-primary">
                Browse Trips <span className="msym text-[18px]">arrow_forward</span>
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-2">
            {popular.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      {/* AI planner + guide */}
      <section className="container-page py-14">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl bg-primary p-8 text-white">
            <span className="eyebrow text-primary-container">AI Trip Planner</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Want a personal itinerary built around your pace?</h2>
            <p className="mt-3 text-sm text-white/80">
              Set your cities, travel dates, budget, and interests, then refine your daily schedule in conversation with
              our AI assistant.
            </p>
            <Link to="/planner" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-ink">
              Start Planning with AI <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          </div>
          <div className="rounded-3xl border border-muted2 bg-card p-8">
            <span className="eyebrow text-teal">Tour Guides</span>
            <h2 className="mt-2 text-2xl font-extrabold text-primary-ink md:text-3xl">Find a local guide</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Vetted Egyptologists and local guides across Luxor, Cairo, Aswan and Sinai. Contact them directly or send a
              booking request.
            </p>
            <Link to="/guides" className="btn-outline mt-6">
              Browse Tour Guides <span className="msym text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Hidden gem contribution */}
      <section className="container-page pb-4">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-muted2 bg-muted p-8 md:flex-row md:items-center">
          <div>
            <span className="eyebrow text-teal">Hidden Gems</span>
            <h2 className="mt-2 text-xl font-extrabold text-primary-ink">Know a quiet spot worth sharing?</h2>
            <p className="mt-1 max-w-xl text-sm text-ink-soft">
              Contribute your favorite local cafe, desert viewpoint, or artisan village to Guider’s Hidden Gems
              collection.
            </p>
          </div>
          <Link to="/account/share-gem" className="btn-primary">
            Share a Hidden Gem
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
