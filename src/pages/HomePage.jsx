import { useMemo, useState } from 'react'
import { ArrowRight, Sparkles, ShieldCheck, BadgeIndianRupee, Headphones, SlidersHorizontal } from 'lucide-react'
import Header from '../components/Header'
import SearchPanel from '../components/SearchPanel'
import CategoryStrip from '../components/CategoryStrip'
import VenueCard from '../components/VenueCard'
import VenueModal from '../components/VenueModal'
import Footer from '../components/Footer'
import { venues } from '../data/venues'

const initialFilters = { city: 'Patna', date: '', guests: '', budget: '', sort: 'recommended' }

export default function HomePage() {
  const [filters, setFilters] = useState(initialFilters)
  const [applied, setApplied] = useState(initialFilters)
  const [category, setCategory] = useState('')
  const [selectedVenue, setSelectedVenue] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const filteredVenues = useMemo(() => {
    let result = venues.filter(venue => {
      const cityMatch = !applied.city || `${venue.city} ${venue.area}`.toLowerCase().includes(applied.city.toLowerCase())
      const guest = Number(applied.guests)
      const guestMatch = !guest || (guest === 100 ? venue.capacity <= 100 : guest === 1001 ? venue.capacity >= 1000 : venue.capacity >= guest)
      const budgetMatch = !applied.budget || venue.price <= Number(applied.budget)
      const categoryMatch = !category || venue.eventTypes?.includes(category)
      return cityMatch && guestMatch && budgetMatch && categoryMatch
    })
    if (applied.sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (applied.sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    if (!showAll) result = result.slice(0, 4)
    return result
  }, [applied, category, showAll])

  const runSearch = () => { setApplied(filters); setShowAll(true); document.getElementById('venues')?.scrollIntoView({ behavior: 'smooth' }) }
  const clearSearch = () => { setFilters({ ...initialFilters, city: '' }); setApplied({ ...initialFilters, city: '' }); setCategory(''); setShowAll(true) }

  return (
    <div id="top" className="min-h-screen bg-utsav-paper">
      <Header />
      <main>
        <section className="hero-section">
          <div className="page-shell relative grid items-center gap-10 py-12 lg:min-h-[570px] lg:grid-cols-[.9fr_1.1fr] lg:py-16">
            <div className="relative z-10">
              <div className="eyebrow"><span className="h-px w-8 bg-utsav-gold"/><Sparkles size={14}/> MAKE ROOM FOR CELEBRATION</div>
              <h1 className="mt-5 max-w-xl font-display text-5xl font-semibold leading-[1.08] text-utsav-maroon sm:text-6xl xl:text-[68px]">Har khushi ke liye,<br/><em className="font-medium">ek perfect jagah.</em></h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-utsav-muted sm:text-lg">From the first celebration to the grandest day, discover a venue that feels just right.</p>
              <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-utsav-muted">
                <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-utsav-gold"/> Verified venues</span>
                <span className="flex items-center gap-1.5"><BadgeIndianRupee size={15} className="text-utsav-gold"/> Clear pricing</span>
                <span className="flex items-center gap-1.5"><Headphones size={15} className="text-utsav-gold"/> Booking support</span>
              </div>
            </div>
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=90" alt="Elegant Indian wedding celebration venue" className="hero-image" />
              <div className="hero-image-frame"/>
              <div className="hero-note"><span className="font-display text-2xl text-utsav-maroon">Moments</span><span className="text-[10px] uppercase tracking-[.2em] text-utsav-muted">worth celebrating</span></div>
            </div>
          </div>
          <div className="page-shell relative z-10 -mb-14">
            <SearchPanel filters={filters} setFilters={setFilters} onSearch={runSearch} onClear={clearSearch}/>
          </div>
        </section>

        <section id="categories" className="page-shell scroll-mt-28 pt-28">
          <div className="section-heading">
            <div><p className="section-kicker">A PLACE FOR EVERY OCCASION</p><h2 className="section-title">What are we celebrating?</h2></div>
            <p className="hidden max-w-sm text-sm leading-6 text-utsav-muted md:block">Whatever the occasion, find a space that brings everyone together.</p>
          </div>
          <CategoryStrip selected={category} onSelect={setCategory}/>
        </section>

        <section id="venues" className="page-shell scroll-mt-28 pt-20">
          <div className="section-heading">
            <div><p className="section-kicker">HANDPICKED FOR YOU</p><h2 className="section-title">Venues worth the moment</h2><p className="mt-2 text-sm text-utsav-muted">Explore celebration spaces around Patna.</p></div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-utsav-muted"/>
              <select aria-label="Sort venues" value={filters.sort} onChange={e => { const next = { ...filters, sort: e.target.value }; setFilters(next); setApplied(next); setShowAll(true) }} className="rounded-xl border border-[#e8ddce] bg-white px-3 py-2 text-xs font-semibold text-utsav-ink outline-none focus:border-utsav-gold">
                <option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="rating">Top rated</option>
              </select>
            </div>
          </div>
          {(applied.guests || applied.budget || applied.city) && <p className="mb-4 text-xs text-utsav-muted">Showing {filteredVenues.length} matching demo venue{filteredVenues.length === 1 ? '' : 's'}{applied.date ? ` for ${applied.date}` : ''}. Availability is not yet connected to a live booking system.</p>}
          {filteredVenues.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredVenues.map(venue => <VenueCard key={venue.id} venue={venue} onView={setSelectedVenue}/>)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d9c9b7] bg-white px-6 py-14 text-center">
              <p className="font-display text-2xl text-utsav-maroon">No venues match those filters yet.</p>
              <p className="mt-2 text-sm text-utsav-muted">Try a different guest count, budget or location.</p>
              <button onClick={clearSearch} className="button-primary mt-5">Clear filters</button>
            </div>
          )}
          {!showAll && <div className="mt-9 text-center"><button onClick={() => setShowAll(true)} className="button-outline">Explore all venues <ArrowRight size={16}/></button></div>}
        </section>

        <section id="how-it-works" className="page-shell pt-20">
          <div className="rounded-[28px] bg-[#f1e7d9] px-6 py-10 sm:px-10">
            <div className="mx-auto max-w-2xl text-center"><p className="section-kicker">A LITTLE LESS PLANNING, A LOT MORE CELEBRATING</p><h2 className="section-title">Your venue, in three simple steps.</h2></div>
            <div className="mt-9 grid gap-8 md:grid-cols-3">
              {[['01','Discover','Tell us where, when and how many guests. Explore spaces that fit your celebration.'],['02','Compare','See venue photos, capacity, facilities and transparent starting prices.'],['03','Connect or book','Book eligible venues instantly or send an enquiry for a custom package.']].map(([n,title,desc]) => <div key={n} className="text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-utsav-gold/60 font-display text-lg text-utsav-maroon">{n}</span><h3 className="mt-4 font-display text-xl font-semibold text-utsav-maroon">{title}</h3><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-utsav-muted">{desc}</p></div>)}
            </div>
          </div>
        </section>

        <section className="page-shell pt-20">
          <div className="relative overflow-hidden rounded-[28px] bg-utsav-maroon px-7 py-10 text-center text-utsav-ivory sm:px-12 sm:py-14">
            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10"/><div className="absolute -bottom-32 -left-12 h-64 w-64 rounded-full border border-white/10"/>
            <p className="relative text-xs font-bold uppercase tracking-[.2em] text-[#d6b77e]">ARE YOU A VENUE OWNER?</p>
            <h2 className="relative mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">Let more people find their way to your venue.</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-6 text-[#ead7ce]">Showcase your space, manage enquiries and connect with people planning their next celebration.</p>
            <a href="mailto:partners@utsav.example" className="button-gold relative mt-6">Partner with Utsav <ArrowRight size={16}/></a>
          </div>
        </section>
      </main>
      <Footer />
      <VenueModal venue={selectedVenue} onClose={() => setSelectedVenue(null)}/>
    </div>
  )
}
