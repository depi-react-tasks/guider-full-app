import { Link } from 'react-router-dom'

export function DestinationCard({ place, onSave, saved }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-48 overflow-hidden">
        <img src={place.image} alt={place.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-ink">
          {place.category}
        </span>
        <button
          type="button"
          onClick={() => onSave?.(place)}
          aria-label={saved ? 'Saved' : 'Save to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/95 transition hover:text-primary ${
            saved ? 'text-danger' : 'text-ink-soft'
          }`}
        >
          <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[17px] font-bold text-primary-ink">{place.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
          <span className="msym text-[14px] text-ink-muted">location_on</span>
          {place.city}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{place.short}</p>
        <Link to={`/explore/${place.slug}`} className="mt-4 flex items-center gap-1 text-sm font-bold text-primary">
          View Details <span className="msym text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </article>
  )
}

export function TripCard({ trip }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-44 overflow-hidden">
        <img src={trip.image} alt={trip.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-ink">
          {trip.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-ink-muted">location_on</span>
            {trip.destination}
          </span>
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-ink-muted">schedule</span>
            {trip.duration}
          </span>
        </div>
        <h3 className="mt-2 text-[17px] font-bold text-primary-ink">{trip.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-ink-soft">{trip.short}</p>
        <div className="mt-4 flex items-center justify-between border-t border-muted2 pt-3">
          <span className="text-sm font-bold text-primary">From ${trip.price}</span>
          <Link to={`/trips/${trip.slug}`} className="btn-outline px-3 py-1.5 text-xs">
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export function GuideCard({ guide, onSave, saved }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-muted2 bg-card p-4 shadow-card">
      <div className="flex items-start gap-3">
        <img src={guide.image} alt={guide.name} className="h-16 w-16 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-[17px] font-bold leading-snug text-primary-ink">{guide.name}</h3>
          <p className="flex items-center gap-1 text-xs text-ink-soft">
            <span className="msym text-[14px] text-ink-muted">location_on</span>
            {guide.city} - {guide.years} years
          </p>
          <p className="mt-1 text-xs font-semibold text-teal">{guide.specialization}</p>
        </div>
        <button
          type="button"
          onClick={() => onSave?.(guide)}
          aria-label={saved ? 'Saved' : 'Save guide'}
          className={`flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted ${saved ? 'text-danger' : 'text-ink-soft'}`}
        >
          <span className={`msym text-[18px] ${saved ? 'msym-fill' : ''}`}>favorite</span>
        </button>
      </div>
      <p className="min-h-[1.1rem] text-xs leading-relaxed text-ink-soft">
        <span className="font-semibold text-ink">Languages:</span> {guide.languages.join(', ')}
      </p>
      <div className="mt-auto flex items-center gap-2">
        <Link to={`/guides/${guide.slug}`} className="btn-outline flex-1 justify-center px-3 py-2 text-xs">
          View Profile
        </Link>
        <Link to={`/guides/${guide.slug}/book`} className="btn-primary flex-1 justify-center px-3 py-2 text-xs">
          Book Guide
        </Link>
      </div>
    </article>
  )
}
