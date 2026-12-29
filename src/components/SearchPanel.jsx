import { Search, MapPin, CalendarDays, Users, Wallet } from 'lucide-react'

export default function SearchPanel({ filters, setFilters, onSearch, onClear }) {
  const update = (key, value) => setFilters(current => ({ ...current, [key]: value }))

  return (
    <form className="search-panel" onSubmit={e => { e.preventDefault(); onSearch() }}>
      <label className="search-field min-w-0">
        <span className="field-icon"><MapPin size={19} /></span>
        <span className="min-w-0 flex-1">
          <span className="field-label">Where</span>
          <input value={filters.city} onChange={e => update('city', e.target.value)} placeholder="City or locality" />
        </span>
      </label>
      <label className="search-field min-w-0">
        <span className="field-icon"><CalendarDays size={19} /></span>
        <span className="min-w-0 flex-1">
          <span className="field-label">When</span>
          <input type="date" value={filters.date} min={new Date().toISOString().slice(0, 10)} onChange={e => update('date', e.target.value)} />
        </span>
      </label>
      <label className="search-field min-w-0">
        <span className="field-icon"><Users size={19} /></span>
        <span className="min-w-0 flex-1">
          <span className="field-label">Guests</span>
          <select value={filters.guests} onChange={e => update('guests', e.target.value)}>
            <option value="">Any capacity</option>
            <option value="100">Up to 100</option>
            <option value="300">100–300</option>
            <option value="500">300–500</option>
            <option value="1000">500–1,000</option>
            <option value="1001">1,000+</option>
          </select>
        </span>
      </label>
      <label className="search-field min-w-0">
        <span className="field-icon"><Wallet size={19} /></span>
        <span className="min-w-0 flex-1">
          <span className="field-label">Budget</span>
          <select value={filters.budget} onChange={e => update('budget', e.target.value)}>
            <option value="">Any budget</option>
            <option value="50000">Under ₹50,000</option>
            <option value="75000">Under ₹75,000</option>
            <option value="100000">Under ₹1 lakh</option>
            <option value="150000">Under ₹1.5 lakh</option>
          </select>
        </span>
      </label>
      <button type="submit" className="button-primary search-submit"><Search size={18} /> <span>Find venues</span></button>
      <button type="button" onClick={onClear} className="sr-only">Clear search</button>
    </form>
  )
}
