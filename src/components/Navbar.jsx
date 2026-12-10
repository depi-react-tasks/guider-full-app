import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'

const links = [
  { label: 'Home', to: '/home' },
  { label: 'Explore', to: '/explore' },
  { label: 'Tour Guides', to: '/guides' },
  { label: 'Trips', to: '/trips' },
  { label: 'About', to: '/about' },
]

// Top navigation, shared by every page. The items and the guest/signed-in
// states follow the Stitch navigation spec (Guest: Log In + Sign Up,
// Signed in: My Account).
export default function Navbar() {
  const { pathname } = useLocation()
  const { loggedIn, user, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`)

  return (
    <header className="sticky top-0 z-40 border-b border-muted2 bg-card/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link to="/home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="img/logo-mark.png" alt="Guider logo" className="h-9 w-auto" />
          <span className="text-xl font-extrabold tracking-tight text-primary-ink">Guider</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                isActive(link.to)
                  ? 'rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white'
                  : 'rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:bg-muted'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {loggedIn ? (
            <>
              <Link
                to="/account"
                className="flex items-center gap-2 rounded-full border border-outline px-3 py-2 text-sm font-semibold text-primary-ink transition hover:border-primary"
              >
                <span className="msym text-[18px] text-primary">account_circle</span>
                {user?.name?.split(' ')[0] || 'My Account'}
              </Link>
              <button onClick={signOut} className="btn-soft" type="button">
                <span className="msym text-[18px]">logout</span> Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-muted">
                Log In
              </Link>
              <Link to="/signup" className="btn-primary py-2">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="msym text-ink">{open ? 'close' : 'menu'}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-muted2 bg-card lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={
                  isActive(link.to)
                    ? 'rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white'
                    : 'rounded-lg px-4 py-3 text-sm font-semibold text-ink-soft hover:bg-muted'
                }
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-muted2 pt-3">
              {loggedIn ? (
                <>
                  <Link to="/account" onClick={() => setOpen(false)} className="btn-outline justify-center">
                    <span className="msym text-[18px]">account_circle</span> My Account
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      signOut()
                      setOpen(false)
                      navigate('/home')
                    }}
                    className="btn-soft justify-center"
                  >
                    <span className="msym text-[18px]">logout</span> Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-outline justify-center">
                    Log In
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary justify-center">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
