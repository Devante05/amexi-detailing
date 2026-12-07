import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { company, navLinks } from '../data/site'

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={`${company.name} home`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-accent-gradient shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink-950" fill="currentColor" aria-hidden="true">
          <path d="M3 19 12 4l9 15h-4.4L12 11.4 7.4 19z" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Amexi<span className="text-accent">.</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between sm:h-20" aria-label="Primary">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={company.phoneHref} className="btn-ghost !px-5 !py-2.5">
            <Phone className="h-4 w-4" />
            {company.phone}
          </a>
          <a href="#book" className="btn-primary !px-5 !py-2.5">
            Book now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[32rem]' : 'max-h-0 border-transparent'
        }`}
      >
        <div className="container-x flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-medium text-zinc-200 hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a href={company.phoneHref} className="btn-ghost w-full">
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
            <a href="#book" onClick={() => setOpen(false)} className="btn-primary w-full">
              Book now
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
