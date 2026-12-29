import { MapPin, Users, Star, ArrowUpRight, Zap, MessageCircle } from 'lucide-react'

const money = amount => `₹${amount.toLocaleString('en-IN')}`

export default function VenueCard({ venue, onView }) {
  return (
    <article className="venue-card group">
      <div className="relative overflow-hidden">
        <img src={venue.image} alt={`${venue.name} venue`} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
        <div className="absolute left-3 top-3 flex gap-2">
          {venue.featured && <span className="photo-pill">Popular choice</span>}
          <span className={`photo-pill ${venue.mode === 'instant' ? 'bg-[#27664f]' : 'bg-[#72523d]'}`}>
            {venue.mode === 'instant' ? <><Zap size={12} /> Instant</> : <><MessageCircle size={12} /> Enquiry</>}
          </span>
        </div>
        <button className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-utsav-maroon shadow-sm transition hover:bg-white" aria-label={`Save ${venue.name}`}>
          <span className="text-lg">♡</span>
        </button>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[.14em] text-utsav-gold">{venue.type}</p>
            <h3 className="font-display text-xl font-semibold text-utsav-ink">{venue.name}</h3>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#f7f0e5] px-2 py-1 text-xs font-bold text-utsav-ink"><Star size={13} className="fill-utsav-gold text-utsav-gold" /> {venue.rating}</span>
        </div>
        <p className="mb-3 flex items-center gap-1.5 text-sm text-utsav-muted"><MapPin size={14} /> {venue.area}, {venue.city}</p>
        <div className="mb-4 flex items-center gap-1.5 text-sm text-utsav-muted"><Users size={15} /> Up to {venue.capacity.toLocaleString('en-IN')} guests <span className="text-[#c8b9a8]">·</span> {venue.reviews} reviews</div>
        <div className="flex items-end justify-between border-t border-[#eee5da] pt-3">
          <div>
            <p className="text-[11px] text-utsav-muted">Starting from</p>
            <p className="font-display text-xl font-bold text-utsav-maroon">{money(venue.price)} <span className="font-sans text-[11px] font-normal text-utsav-muted">/ event</span></p>
          </div>
          <button onClick={() => onView(venue)} className="button-text">View details <ArrowUpRight size={15} /></button>
        </div>
      </div>
    </article>
  )
}
