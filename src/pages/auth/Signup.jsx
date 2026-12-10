import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthHeader from '../../components/AuthHeader.jsx'
import AuthHero from '../../components/AuthHero.jsx'
import { Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'
import { intendedDestination } from '../../lib/nextLabel.js'

export default function Signup() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/'
  const { signIn } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false })
  const [errors, setErrors] = useState({})
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const rules = [
    { label: '8+ characters', ok: form.password.length >= 8 },
    { label: 'Upper & lowercase', ok: /[a-z]/.test(form.password) && /[A-Z]/.test(form.password) },
    { label: 'At least 1 number', ok: /\d/.test(form.password) },
  ]

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Please enter your full name.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) found.email = 'Please enter a valid email address.'
    if (!rules.every((rule) => rule.ok)) found.password = 'Password does not meet all security requirements.'
    if (form.confirm !== form.password) found.confirm = 'Passwords do not match.'
    if (!form.terms) found.terms = 'You must agree to the Terms & Conditions and Privacy Policy to create an account.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    signIn({ name: form.name, email: form.email })
    navigate(next, { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <AuthHeader mode="signup" />

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <AuthHero
          image="img/stitch/white-desert-national-park-in-farafra.jpg"
          badge={`Intended Destination: ${intendedDestination(next)}`}
          title="Create Your Guider Account"
          subtitle="Save destinations, request trips and guides, and keep every AI itinerary in one place."
        />

        <section className="flex items-center justify-center bg-surface p-6 lg:col-span-6 lg:p-10">
          <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-outline bg-card p-6 lg:p-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-2xl font-semibold text-ink">Join the Guider Community</h2>
              <p className="text-sm text-ink-soft">Create your account to start planning your next trip.</p>
            </div>

            <form onSubmit={submit} className="flex flex-col gap-4">
              <Field label="Full Name" required error={errors.name}>
                <input value={form.name} onChange={set('name')} className="input py-2.5" placeholder="Your full name" />
              </Field>
              <Field label="Email Address" required error={errors.email}>
                <input value={form.email} onChange={set('email')} className="input py-2.5" placeholder="you@example.com" type="email" />
              </Field>
              <Field label="Password" required error={errors.password}>
                <input type="password" value={form.password} onChange={set('password')} className="input py-2.5" placeholder="Choose a password" />
              </Field>
              <ul className="flex flex-col gap-1 text-xs">
                {rules.map((rule) => (
                  <li key={rule.label} className={rule.ok ? 'flex items-center gap-1 text-success' : 'flex items-center gap-1 text-ink-soft'}>
                    <span className="msym text-[14px]">{rule.ok ? 'check_circle' : 'radio_button_unchecked'}</span> {rule.label}
                  </li>
                ))}
              </ul>
              <Field label="Confirm Password" required error={errors.confirm}>
                <input type="password" value={form.confirm} onChange={set('confirm')} className="input py-2.5" placeholder="Repeat your password" />
              </Field>
              <label className="flex items-start gap-2 text-xs text-ink-soft">
                <input
                  type="checkbox"
                  checked={form.terms}
                  onChange={(event) => setForm({ ...form, terms: event.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-outline"
                />
                <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
              </label>
              {errors.terms && <p className="text-xs font-semibold text-danger">{errors.terms}</p>}
              <button type="submit" className="btn-primary w-full justify-center">Create Account</button>
            </form>

            <p className="text-center text-xs text-ink-soft">
              Already have an account?{' '}
              <Link to={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-primary">Log In</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
