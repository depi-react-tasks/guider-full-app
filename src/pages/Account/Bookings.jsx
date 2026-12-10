import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import { Breadcrumbs, StatusBadge, EmptyState } from '../../components/ui.jsx'
import { bookingRequests } from '../../data/bookings.js'

const tabs = ['pending', 'accepted', 'rejected']

export default function Bookings() {
  const [tab, setTab] = useState('pending')
  const list = bookingRequests.filter((item) => item.status === tab)

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: 'My Booking Requests' }]} />
      </div>
      <section className="container-page py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-primary-ink">My Booking Requests</h1>
            <p className="mt-1 text-sm text-ink-soft">Track your independent tour guide and curated trip requests.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/guides" className="btn-outline px-3 py-1.5 text-xs">Browse Guides</Link>
            <Link to="/trips" className="btn-outline px-3 py-1.5 text-xs">Browse Trips</Link>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((item) => {
            const count = bookingRequests.filter((request) => request.status === item).length
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={tab === item ? 'btn-primary px-4 py-2 text-xs capitalize' : 'btn-outline px-4 py-2 text-xs capitalize'}
              >
                {item} ({count})
              </button>
            )
          })}
        </div>

        <div className="mt-5 space-y-4">
          {list.length === 0 ? (
            <EmptyState icon="event_note" title={`No ${tab} booking requests yet`} text="When you send a request it shows up here with its status." />
          ) : (
            list.map((item) => (
              <article key={item.ref} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-ink-soft">{item.type === 'guide' ? 'Guide' : 'Trip'} Booking Ref: {item.ref}</p>
                  <StatusBadge status={item.status} />
                </div>
                <h2 className="mt-2 text-base font-bold text-primary-ink">{item.title}</h2>
                <p className="mt-1 text-xs text-ink-soft">{item.meta}</p>
                <p className="mt-2 text-sm text-ink-soft">{item.note}</p>
                <Link to="/account" className="mt-3 inline-flex text-xs font-bold text-primary">View Details</Link>
              </article>
            ))
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}
