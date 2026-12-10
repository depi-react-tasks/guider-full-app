import { Link } from 'react-router-dom'

// The small header the Stitch auth screens use: logo, "Continue Browsing as
// Guest" and "Create an Account" (sign-up swaps the last one for Log In).
export default function AuthHeader({ mode = 'login' }) {
  return (
    <header className="border-b border-outline bg-card">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <span className="msym text-[22px]">explore</span>
          </span>
          <span className="font-headline text-xl font-semibold text-primary">Guider</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-primary">
            <span className="msym text-[18px]">arrow_back</span>
            <span className="hidden sm:inline">Continue Browsing as Guest</span>
          </Link>
          {mode === 'login' ? (
            <Link to="/signup" className="btn-outline px-4 py-2">
              Create an Account
            </Link>
          ) : (
            <Link to="/login" className="btn-outline px-4 py-2">
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
