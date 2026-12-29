import { Heart, Cake, Gem, BriefcaseBusiness, PartyPopper } from 'lucide-react'

const categories = [
  { name: 'Wedding', icon: Heart, query: 'wedding' },
  { name: 'Birthday', icon: Cake, query: 'birthday' },
  { name: 'Engagement', icon: Gem, query: 'engagement' },
  { name: 'Corporate', icon: BriefcaseBusiness, query: 'corporate' },
  { name: 'Other events', icon: PartyPopper, query: 'other' }
]

export default function CategoryStrip({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map(({ name, icon: Icon, query }) => (
        <button key={query} onClick={() => onSelect(selected === query ? '' : query)} className={`category-tile ${selected === query ? 'category-active' : ''}`}>
          <span className="category-icon"><Icon size={20} strokeWidth={1.7} /></span>
          <span className="text-sm font-semibold">{name}</span>
        </button>
      ))}
    </div>
  )
}
