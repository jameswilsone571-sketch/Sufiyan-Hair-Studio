import { ArrowUp, MapPin } from 'lucide-react'

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  )
}
import Logo from './Logo'
import { NAV_LINKS, SERVICES } from '../data/content'

type Props = { onBook: () => void }

export default function Footer({ onBook }: Props) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-coal text-ivory">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" size="lg" stacked />
            <p className="mx-auto mt-6 max-w-sm text-center text-[14.5px] leading-relaxed text-ivory/60">
              A premium hair studio in Pakenham South, Victoria — personalised services, thoughtful
              craftsmanship and looks that feel uniquely yours.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <a href="#" aria-label="Sufiyan Hair Studio on Instagram (placeholder link)" onClick={(e) => e.preventDefault()} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:text-gold">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Sufiyan Hair Studio on Facebook (placeholder link)" onClick={(e) => e.preventDefault()} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:text-gold">
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav className="md:col-span-2" aria-label="Footer navigation">
            <h3 className="text-[11px] font-extrabold tracking-[0.3em] uppercase text-gold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} className="text-[15px] text-ivory/70 transition hover:text-gold">{l.label}</a></li>
              ))}
              <li>
                <button onClick={onBook} className="text-[15px] text-ivory/70 transition hover:text-gold">Book an Appointment</button>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-extrabold tracking-[0.3em] uppercase text-gold">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}><a href="#services" className="text-[15px] text-ivory/70 transition hover:text-gold">{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-extrabold tracking-[0.3em] uppercase text-gold">Visit</h3>
            <p className="mt-5 flex items-start gap-2.5 text-[15px] leading-relaxed text-ivory/70">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              Pakenham South,<br />Victoria, Australia
            </p>
            <p className="mt-4 text-[13px] italic text-ivory/45">Street address, phone &amp; hours to be confirmed.</p>
            <a href="#home" className="mt-7 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.24em] uppercase text-ivory/70 transition hover:text-gold">
              <ArrowUp className="h-4 w-4" /> Back to top
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-ivory/10 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-[13px] text-ivory/50">© {year} Sufiyan Hair Studio. All rights reserved.</p>
          <p className="text-[11px] tracking-[0.16em] uppercase text-ivory/40">
            Complimentary concept design by Core Vision Technology
          </p>
        </div>
      </div>
    </footer>
  )
}
