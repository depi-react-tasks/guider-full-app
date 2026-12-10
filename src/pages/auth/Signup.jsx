import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthHero from '../../components/AuthHero.jsx'
import { Field } from '../../components/ui.jsx'
import { useAuth } from '../../lib/auth.jsx'

export default function Signup() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/home'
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
    <div className="grid min-h-screen md:grid-cols-2">
      <AuthHero city="Luxor" temperature="27°C" mood="Sunny" tip="Karnak is quietest in the first hour after opening" tipPlace="Luxor" tipPrice="06:00" />
      <div className="flex flex-col justify-center bg-surface px-6 py-12 md:px-14">
        <div className="mx-auto w-full max-w-md">
          <Link to="/home" className="mb-6 inline-flex items-center gap-1 text-xs font-semibold text-ink-soft hover:text-primary">
            <span className="msym text-[16px]">arrow_back</span> Continue Browsing as Guest
          </Link>
          <h1 className="text-2xl font-extrabold text-primary-ink">Join the Guider Community</h1>
          <p className="mt-1 text-sm text-ink-soft">Create your account and start discovering destinations, planning trips, and sharing hidden gems.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <Field label="Full Name" required error={errors.name}>
              <input value={form.name} onChange={set('name')} className="input py-2" placeholder="Your full name" />
            </Field>
            <Field label="Email Address" required error={errors.email}>
              <input value={form.email} onChange={set('email')} className="input py-2" placeholder="you@example.com" />
            </Field>
            <Field label="Password" required error={errors.password}>
              <input type="password" value={form.password} onChange={set('password')} className="input py-2" placeholder="Choose a password" />
            </Field>
            <ul className="space-y-1 text-xs">
              {rules.map((rule) => (
                <li key={rule.label} className={rule.ok ? 'flex items-center gap-1 text-primary' : 'flex items-center gap-1 text-ink-soft'}>
                  <span className="msym text-[14px]">{rule.ok ? 'check_circle' : 'radio_button_unchecked'}</span> {rule.label}
                </li>
              ))}
            </ul>
            <Field label="Confirm Password" required error={errors.confirm}>
              <input type="password" value={form.confirm} onChange={set('confirm')} className="input py-2" placeholder="Repeat your password" />
            </Field>
            <label className="flex items-start gap-2 text-xs text-ink-soft">
              <input type="checkbox" checked={form.terms} onChange={(event) => setForm({ ...form, terms: event.target.checked })} className="mt-0.5 h-4 w-4 rounded border-outline" />
              <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
            </label>
            {errors.terms && <p className="text-xs font-semibold text-danger">{errors.terms}</p>}
            <button type="submit" className="btn-primary w-full justify-center">Create Account</button>
          </form>
          <p className="mt-4 text-center text-xs text-ink-soft">
            Already have an account? <Link to={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-primary">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
