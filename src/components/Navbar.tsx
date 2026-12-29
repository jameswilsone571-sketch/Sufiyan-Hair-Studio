import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS } from '../data/content'

type Props = { onBook: () => void }

export default function Navbar({ onBook }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-ivory/95 shadow-[0_10px_40px_-18px_rgba(23,23,23,0.35)] backdrop-blur-md'
            : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#home" aria-label="Sufiyan Hair Studio — home" className="shrink-0 transition hover:opacity-85">
            <Logo variant={solid ? 'dark' : 'light'} />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative text-[12px] font-bold tracking-[0.24em] uppercase transition ${
                  solid ? 'text-ink/80 hover:text-ink' : 'text-ivory/90 hover:text-white'
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <button
              onClick={onBook}
              className="group inline-flex items-center gap-2 bg-gold px-6 py-3 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ink transition hover:bg-ivory"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </nav>

          <button
            className={`lg:hidden ${solid ? 'text-ink' : 'text-ivory'}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-coal transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col items-center justify-center gap-2 px-8 pt-16">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif text-4xl text-ivory transition hover:text-gold"
              style={{ transitionDelay: `${i * 40}ms` }}
              tabIndex={open ? 0 : -1}
            >
              {l.label}
            </a>
          ))}
          <div className="mt-6 h-px w-16 bg-gold/60" />
          <button
            onClick={() => { setOpen(false); onBook() }}
            className="mt-4 inline-flex items-center gap-2 bg-gold px-8 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ink"
            tabIndex={open ? 0 : -1}
          >
            Book an Appointment <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-6 text-[11px] tracking-[0.3em] uppercase text-ivory/50">Pakenham South · Victoria</p>
        </div>
      </div>
    </>
  )
}
