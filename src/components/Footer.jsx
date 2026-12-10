import { Link } from 'react-router-dom'
import { BUILD } from '../lib/version.js'

const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Explore Destinations', to: '/explore' },
      { label: 'Curated Trips', to: '/trips' },
      { label: 'Tour Guides', to: '/guides' },
      { label: 'AI Trip Planner', to: '/planner' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Historical Sites', to: '/explore' },
      { label: 'Museums & Culture', to: '/explore' },
      { label: 'Beaches & Nature', to: '/explore' },
      { label: 'Hidden Gems', to: '/explore' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'My Account', to: '/account' },
      { label: 'Share a Hidden Gem', to: '/account/share-gem' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-20 bg-footer text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            {/* the mark is the same logo as the navbar; the white lockup file is
                footer-coloured, so it disappears on the footer background */}
            <img src="img/logo-mark.png" alt="Guider logo" className="h-9 w-auto" />
            <span className="text-xl font-extrabold tracking-tight text-white">Guider</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Discover Egypt’s iconic landmarks, hidden gems, curated trips, and local tour guides.
          </p>
          <div className="mt-5 flex items-center gap-3 text-white/60">
            <span className="msym">photo_camera</span>
            <span className="msym">public</span>
            <span className="msym">mail</span>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="eyebrow text-primary-container">{col.title}</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {col.links.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Guider. All rights reserved. Booking Request Platform</p>
          <span className="text-white/35">Build {BUILD}</span>
        </div>
      </div>
    </footer>
  )
}
