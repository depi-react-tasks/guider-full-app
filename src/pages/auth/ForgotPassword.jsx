import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AuthHeader from '../../components/AuthHeader.jsx'
import AuthHero from '../../components/AuthHero.jsx'
import { Field } from '../../components/ui.jsx'

// There is no Stitch artboard for password recovery, so this screen reuses the
// login/sign-up shell so the auth flow stays one visual family.
export default function ForgotPassword() {
  const [params] = useSearchParams()
  const next = params.get('next') || ''
  const backToLogin = next ? `/login?next=${encodeURIComponent(next)}` : '/login'
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <AuthHeader mode="signup" next={next || undefined} />

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <AuthHero
          badge="Password Recovery"
          title="Reset Your Password"
          subtitle="Tell us the email on your Guider account and we’ll walk you through setting a new password."
          note={{
            title: 'Your Trips Stay Safe',
            text: 'A password reset never touches your saved destinations, AI itineraries or booking requests.',
          }}
        />

        <section className="flex items-center justify-center bg-surface p-6 lg:col-span-6 lg:p-10">
          <div className="flex w-full max-w-md flex-col gap-4">
            {sent ? (
              <div className="rounded-2xl border border-outline bg-card p-8 text-center">
                <span className="msym msym-fill text-[40px] text-primary">mark_email_read</span>
                <h1 className="mt-2 font-headline text-2xl font-semibold text-ink">Check Your Email</h1>
                <p className="mt-2 text-sm text-ink-soft">
                  If an account matches <span className="font-semibold text-ink">{email}</span>, you’ll get
                  instructions to set a new password.
                </p>
                <p className="mt-3 rounded-lg bg-surface-low px-3 py-2 text-xs text-ink-soft">
                  Demo notice: this is a front-end demo, so no email is actually sent.
                </p>
                <Link to={backToLogin} className="btn-primary mt-6 w-full justify-center">Back to Login</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4 rounded-2xl border border-outline bg-card p-6 lg:p-8">
                <div className="flex flex-col gap-1">
                  <h1 className="font-headline text-2xl font-semibold text-ink">Forgot Your Password?</h1>
                  <p className="text-sm text-ink-soft">Enter the email on your account and we’ll send reset instructions.</p>
                </div>
                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                  <Field label="Email Address" required error={error}>
                    <div className="relative">
                      <span className="msym pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-ink-muted">mail</span>
                      <input
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="input py-2.5 pl-10"
                        placeholder="you@example.com"
                        type="email"
                        autoComplete="email"
                      />
                    </div>
                  </Field>
                  <button type="submit" className="btn-primary w-full justify-center">Send Reset Link</button>
                </form>
                <Link to={backToLogin} className="text-center text-xs font-semibold text-ink-soft hover:text-primary">
                  Back to Login
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
