import { X, MapPin, Users, Star, CheckCircle2, CalendarDays } from 'lucide-react'

const money = amount => `₹${amount.toLocaleString('en-IN')}`

export default function VenueModal({ venue, onClose }) {
  if (!venue) return null
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="venue-modal-title" className="modal-card">
        <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-utsav-ink shadow" aria-label="Close details"><X size={18} /></button>
        <img src={venue.image} alt={venue.name} className="h-56 w-full object-cover sm:h-72" />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-utsav-gold">{venue.type}</p>
          <h2 id="venue-modal-title" className="mt-1 font-display text-3xl font-semibold text-utsav-maroon">{venue.name}</h2>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-utsav-muted">
            <span className="flex items-center gap-1"><MapPin size={15}/>{venue.area}, {venue.city}</span>
            <span className="flex items-center gap-1"><Users size={15}/>Up to {venue.capacity.toLocaleString('en-IN')} guests</span>
            <span className="flex items-center gap-1"><Star size={15} className="text-utsav-gold"/>{venue.rating} ({venue.reviews} reviews)</span>
          </div>
          <p className="mt-5 leading-7 text-utsav-muted">{venue.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">{venue.tags.map(tag => <span key={tag} className="rounded-full bg-utsav-ivory px-3 py-1.5 text-xs font-medium text-utsav-ink">{tag}</span>)}</div>
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#eee5da] pt-5 sm:flex-row sm:items-center">
            <div><p className="text-xs text-utsav-muted">Starting from</p><p className="font-display text-2xl font-bold text-utsav-maroon">{money(venue.price)} <span className="font-sans text-xs font-normal text-utsav-muted">/ event</span></p></div>
            <button onClick={() => alert(venue.mode === 'instant' ? 'Booking flow will be connected in the next milestone.' : 'Enquiry form will be connected in the next milestone.')} className="button-primary">
              {venue.mode === 'instant' ? <><CalendarDays size={17}/> Check availability</> : <><CheckCircle2 size={17}/> Send an enquiry</>}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
