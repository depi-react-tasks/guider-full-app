import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Field } from '../../components/ui.jsx'

export default function ForgotPassword() {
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
    <div className="flex min-h-screen items-center justify-center bg-surface px-6 py-12">
      <div className="w-full max-w-md">
        <Link to="/login" className="mb-6 inline-flex items-center gap-1 text-xs font-semibold text-ink-soft hover:text-primary">
          <span className="msym text-[16px]">arrow_back</span> Back to Login
        </Link>
        {sent ? (
          <div className="card p-8 text-center">
            <span className="msym text-[36px] text-primary">mark_email_read</span>
            <h1 className="mt-2 text-xl font-extrabold text-primary-ink">Check Your Email</h1>
            <p className="mt-2 text-sm text-ink-soft">If the account is eligible for password recovery, you’ll receive instructions to reset your password.</p>
            <Link to="/login" className="btn-primary mt-6 w-full justify-center">Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="card space-y-4 p-8">
            <span className="msym text-[36px] text-primary">lock_reset</span>
            <h1 className="text-xl font-extrabold text-primary-ink">Forgot Your Password?</h1>
            <p className="text-sm text-ink-soft">Don’t worry. Enter your email address and we’ll help you reset it.</p>
            <Field label="Email Address" required error={error}>
              <input value={email} onChange={(event) => setEmail(event.target.value)} className="input py-2" placeholder="you@example.com" />
            </Field>
            <button type="submit" className="btn-primary w-full justify-center">Send Reset Link</button>
            <Link to="/login" className="block text-center text-xs font-semibold text-primary">Back to Login</Link>
          </form>
        )}
      </div>
    </div>
  )
}
