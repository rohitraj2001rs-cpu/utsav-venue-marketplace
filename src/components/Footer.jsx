import { Instagram, Facebook, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#4D1928] text-[#f8eee2]">
      <div className="page-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-display text-3xl font-bold">utsav<span className="text-[#c9a66b]">.</span></p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#dfc9bd]">Har celebration ki jagah. Discover spaces for the moments that matter, from intimate gatherings to grand celebrations.</p>
          <p className="mt-4 flex items-center gap-2 text-xs text-[#dfc9bd]"><MapPin size={14}/> Starting in Patna, Bihar</p>
        </div>
        <div>
          <p className="mb-4 text-sm font-bold">Explore</p>
          <div className="space-y-3 text-sm text-[#dfc9bd]"><a className="block hover:text-white" href="#venues">Find a venue</a><a className="block hover:text-white" href="#categories">Browse celebrations</a><a className="block hover:text-white" href="#how-it-works">How it works</a></div>
        </div>
        <div id="list-your-venue">
          <p className="mb-4 text-sm font-bold">For venue partners</p>
          <div className="space-y-3 text-sm text-[#dfc9bd]"><a className="block hover:text-white" href="mailto:partners@utsav.example">List your venue</a><a className="block hover:text-white" href="mailto:partners@utsav.example">Partner support</a><a className="block hover:text-white" href="mailto:hello@utsav.example">Contact us</a></div>
          <div className="mt-5 flex gap-3"><a href="#top" aria-label="Instagram"><Instagram size={18}/></a><a href="#top" aria-label="Facebook"><Facebook size={18}/></a><a href="mailto:hello@utsav.example" aria-label="Email"><Mail size={18}/></a></div>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="page-shell flex flex-col justify-between gap-2 py-5 text-xs text-[#cdb6aa] sm:flex-row"><span>© {new Date().getFullYear()} Utsav. All rights reserved.</span><span>Made for moments that matter.</span></div></div>
    </footer>
  )
}
