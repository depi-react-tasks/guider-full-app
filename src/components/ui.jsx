import { Link } from 'react-router-dom'

// Small shared pieces used by more than one page.

export function PageHero({ eyebrow, title, subtitle, image, children }) {
  return (
    <section className="relative overflow-hidden bg-deep">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/70 to-deep/40" />
        </>
      )}
      <div className="container-page relative py-14 text-white md:py-20">
        {eyebrow && <span className="eyebrow text-primary-container">{eyebrow}</span>}
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-sm text-white/80 md:text-base">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <span className="eyebrow text-teal">{eyebrow}</span>}
        <h2 className="mt-1 text-2xl font-extrabold text-primary-ink md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-ink-soft">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    pending: { icon: 'schedule', label: 'Pending', cls: 'bg-gold/20 text-primary-ink' },
    accepted: { icon: 'check_circle', label: 'Accepted', cls: 'bg-primary-container text-primary-ink' },
    rejected: { icon: 'cancel', label: 'Rejected', cls: 'bg-danger/10 text-danger' },
    published: { icon: 'check_circle', label: 'Published', cls: 'bg-primary-container text-primary-ink' },
  }
  const item = map[status] || map.pending
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${item.cls}`}>
      <span className="msym text-[16px]">{item.icon}</span>
      {item.label}
    </span>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="flex flex-wrap items-center gap-1 text-xs text-ink-soft" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1">
          {item.to ? (
            <Link to={item.to} className="hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-primary-ink">{item.label}</span>
          )}
          {index < items.length - 1 && <span className="msym text-[14px] text-ink-muted">chevron_right</span>}
        </span>
      ))}
    </nav>
  )
}

export function Stepper({ steps, current }) {
  return (
    <ol className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => {
        const number = index + 1
        const done = number < current
        const active = number === current
        return (
          <li key={step} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                done ? 'bg-primary text-white' : active ? 'bg-primary text-white' : 'bg-muted text-ink-muted'
              }`}
            >
              {done ? <span className="msym text-[16px]">check</span> : number}
            </span>
            <span className={`text-xs font-semibold ${active || done ? 'text-primary-ink' : 'text-ink-muted'}`}>{step}</span>
            {index < steps.length - 1 && <span className="mx-1 hidden h-px w-8 bg-outline sm:block" />}
          </li>
        )
      })}
    </ol>
  )
}

export function EmptyState({ icon = 'search_off', title, text, action }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <span className="msym text-[32px] text-ink-muted">{icon}</span>
      <h3 className="text-lg font-bold text-primary-ink">{title}</h3>
      {text && <p className="max-w-md text-sm text-ink-soft">{text}</p>}
      {action}
    </div>
  )
}

export function Field({ label, required, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-primary-ink">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
      {error ? (
        <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger">
          <span className="msym text-[14px]">error</span>
          {error}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-ink-muted">{hint}</span>
      )}
    </label>
  )
}

export function SignInPrompt({ open, title, text, cta = 'Log In & Continue', onClose, onContinue }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="card w-full max-w-md p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold text-primary-ink">
            <span className="msym text-primary">lock</span> Sign in to continue
          </span>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-muted">
            <span className="msym text-ink-soft">close</span>
          </button>
        </div>
        <h3 className="mt-3 text-xl font-extrabold text-primary-ink">{title}</h3>
        <p className="mt-2 text-sm text-ink-soft">{text}</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="btn-outline justify-center">
            Cancel
          </button>
          <button type="button" onClick={onContinue} className="btn-primary justify-center">
            {cta} <span className="msym text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  )
}
