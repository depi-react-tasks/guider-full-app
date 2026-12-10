import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthHero from '../../components/AuthHero.jsx'
import { Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/home'
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) found.email = 'Please enter a valid email address.'
    if (!password) found.password = 'Please enter your password.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setLoading(true)
    setTimeout(() => {
      signIn({ name: 'Nadia El-Masry', email })
      navigate(next, { replace: true })
    }, 500)
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <AuthHero
        city="Cairo"
        temperature="24°C"
        mood="Clear skies"
        tip="Best time for the Giza plateau is an hour after opening"
        tipPlace="Giza"
        tipPrice="09:00"
      />
      <div className="flex flex-col justify-center bg-surface px-6 py-12 md:px-14">
        <div className="mx-auto w-full max-w-md">
          <Link to="/home" className="mb-6 inline-flex items-center gap-1 text-xs font-semibold text-ink-soft hover:text-primary">
            <span className="msym text-[16px]">arrow_back</span> Continue Browsing as Guest
          </Link>
          <h1 className="text-2xl font-extrabold text-primary-ink">Welcome Back to Guider</h1>
          <p className="mt-1 text-sm text-ink-soft">Sign in to continue your journey and manage your travel experiences.</p>
          {next !== '/home' && (
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary-container p-3 text-xs font-semibold text-primary-ink">
              <span className="msym text-[16px]">verified</span>
              After signing in, we’ll take you straight back to where you left off.
            </p>
          )}

          <form onSubmit={submit} className="mt-6 space-y-4">
            <Field label="Email Address" required error={errors.email}>
              <input value={email} onChange={(event) => setEmail(event.target.value)} className="input py-2" placeholder="you@example.com" />
            </Field>
            <Field label="Password" required error={errors.password}>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} className="input py-2 pr-11" placeholder="Your password" />
                <button type="button" onClick={() => setShow(!show)} aria-label="Show password" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-soft">
                  <span className="msym text-[18px]">{show ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </Field>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-soft">
                <input type="checkbox" className="h-4 w-4 rounded border-outline" /> Remember me
              </label>
              <Link to="/forgot-password" className="font-semibold text-primary">Forgot Password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-60">
              {loading ? <span className="msym animate-spin text-[18px]">progress_activity</span> : null} Log In
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-ink-soft">
            Don’t have an account?{' '}
            <Link to={`/signup?next=${encodeURIComponent(next)}`} className="font-bold text-primary">Create an Account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
