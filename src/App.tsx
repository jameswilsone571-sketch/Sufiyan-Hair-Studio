import { useCallback, useEffect, useState } from 'react'
import { CalendarHeart } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Services from './components/Services'
import { WhyChooseUs, Experience } from './components/WhyExperience'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import { CtaBanner, Contact } from './components/Contact'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import type { ServiceId } from './data/content'

const MARQUEE = ['Hair Cutting & Styling', 'Hair Colouring', 'Treatments', 'Styling & Finishing', 'Transformations', 'Personalised Consultations']

function MarqueeStrip() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y border-gold/40 bg-ink py-4" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-serif text-xl italic text-ivory/85">{word}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingService, setBookingService] = useState<ServiceId | ''>('')

  const openBooking = useCallback((service: ServiceId | '' = '') => {
    setBookingService(service)
    setBookingOpen(true)
  }, [])

  const [showFloating, setShowFloating] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 650)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <a href="#services" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        Skip to services
      </a>
      <Navbar onBook={() => openBooking()} />
      <main>
        <Hero onBook={() => openBooking()} />
        <MarqueeStrip />
        <Intro />
        <Services onBook={(s) => openBooking(s ?? '')} />
        <WhyChooseUs />
        <Gallery />
        <Experience onBook={() => openBooking()} />
        <Testimonials />
        <CtaBanner onBook={() => openBooking()} />
        <Contact />
      </main>
      <Footer onBook={() => openBooking()} />

      {/* Mobile floating booking button */}
      <button
        onClick={() => openBooking()}
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-gold px-5 py-3.5 text-[11px] font-extrabold tracking-[0.18em] uppercase text-ink shadow-luxe transition-all duration-500 hover:bg-ink hover:text-ivory lg:hidden ${
          showFloating && !bookingOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-16 opacity-0'
        }`}
        aria-label="Book an appointment"
        aria-hidden={!showFloating}
        tabIndex={showFloating ? 0 : -1}
      >
        <CalendarHeart className="h-4 w-4" />
        Book Now
      </button>

      <BookingModal open={bookingOpen} initialService={bookingService} onClose={() => setBookingOpen(false)} />
    </div>
  )
}
