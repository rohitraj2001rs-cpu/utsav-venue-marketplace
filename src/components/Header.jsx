import { useState } from 'react'
import { Menu, X, Heart, UserRound } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Explore venues', '#venues'],
    ['How it works', '#how-it-works'],
    ['List your venue', '#list-your-venue']
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[#eadfd1] bg-utsav-paper/95 backdrop-blur">
      <div className="page-shell flex h-[76px] items-center justify-between">
        <a href="#" className="flex items-center gap-2" aria-label="Utsav home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-utsav-gold/50 bg-utsav-maroon text-xl font-display text-utsav-ivory">उ</span>
          <span>
            <span className="block font-display text-[26px] font-bold leading-none tracking-tight text-utsav-maroon">utsav<span className="text-utsav-gold">.</span></span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.22em] text-utsav-muted">Har celebration ki jagah</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-utsav-ink transition hover:text-utsav-maroon">{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="icon-button" aria-label="Saved venues"><Heart size={18} /></button>
          <button className="button-outline"><UserRound size={16} /> Sign in</button>
          <a href="#list-your-venue" className="button-primary !px-4 !py-2.5">List your venue</a>
        </div>

        <button className="rounded-xl p-2 text-utsav-maroon md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#eadfd1] bg-utsav-paper px-5 py-4 md:hidden">
          <nav className="page-shell flex flex-col gap-4">
            {links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="text-sm font-medium">{label}</a>)}
            <button className="button-outline justify-center">Sign in</button>
          </nav>
        </div>
      )}
    </header>
  )
}
