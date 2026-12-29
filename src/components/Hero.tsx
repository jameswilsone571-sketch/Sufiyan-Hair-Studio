import { ArrowRight, MapPin } from 'lucide-react'

type Props = { onBook: () => void }

export default function Hero({ onBook }: Props) {
  return (
    <section id="home" className="relative bg-coal">
      <div className="grid min-h-svh lg:grid-cols-12">
        {/* Image panel — first on mobile so the photography lands immediately */}
        <div className="relative order-1 h-[56svh] overflow-hidden lg:order-2 lg:col-span-7 lg:h-auto">
          <img
            src="/images/hero-waves.jpg"
            alt="Editorial beauty portrait of a woman with long, glossy, professionally styled waves"
            className="animate-kenburns absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: '32% 18%' }}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coal/45 via-transparent to-black/20 lg:bg-gradient-to-r lg:from-coal/35 lg:via-transparent lg:to-transparent" aria-hidden />
          {/* inset gold frame */}
          <div className="pointer-events-none absolute inset-4 border border-ivory/25 sm:inset-6" aria-hidden />
          {/* vertical caption */}
          <p className="absolute right-8 top-28 hidden text-[10px] font-bold tracking-[0.4em] text-ivory/90 uppercase [writing-mode:vertical-rl] lg:block">
            Hair · Style · Confidence
          </p>
          {/* floating badge */}
          <div className="animate-rise absolute bottom-8 left-8 hidden bg-coal/80 px-5 py-4 backdrop-blur-sm sm:block lg:bottom-12 lg:left-12" style={{ animationDelay: '700ms' }}>
            <p className="font-serif text-xl italic text-ivory">The art of great hair</p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.3em] uppercase text-gold">Pakenham South, Victoria</p>
          </div>
        </div>

        {/* Text panel */}
        <div className="relative order-2 flex flex-col justify-center overflow-hidden px-6 pb-20 pt-14 sm:px-10 lg:order-1 lg:col-span-5 lg:pb-16 lg:pt-32 lg:pl-14 lg:pr-10 xl:pl-20">
          <span
            aria-hidden
            className="text-outline-ivory pointer-events-none absolute -bottom-10 -right-8 select-none font-serif text-[110px] font-semibold italic leading-none tracking-tight opacity-60 lg:text-[130px]"
          >
            S
          </span>
          <div className="relative max-w-xl pb-14 lg:pb-16">
            <p className="animate-rise flex items-center gap-3 text-[11px] font-bold tracking-[0.36em] uppercase text-gold" style={{ animationDelay: '150ms' }}>
              <span className="h-px w-10 bg-gold" aria-hidden />
              Sufiyan Hair Studio
            </p>
            <h1 className="mt-6 font-serif text-[54px] font-medium leading-[0.98] text-ivory sm:text-7xl xl:text-[86px]">
              <span className="animate-rise block" style={{ animationDelay: '250ms' }}>Your hair.</span>
              <span className="animate-rise block italic text-gold" style={{ animationDelay: '400ms' }}>Your style.</span>
              <span className="animate-rise block" style={{ animationDelay: '550ms' }}>Your confidence.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-md text-[16px] leading-relaxed text-ivory/75" style={{ animationDelay: '700ms' }}>
              Discover professional hair services designed to bring out your individual style. Experience
              personalised care, attention to detail and beautiful results.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: '850ms' }}>
              <button
                onClick={onBook}
                className="group inline-flex items-center gap-2.5 bg-gold px-8 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ink transition hover:bg-ivory"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 border border-ivory/40 px-8 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ivory transition hover:border-gold hover:text-gold"
              >
                Explore Our Services
              </a>
            </div>
            <p className="animate-rise mt-10 flex items-center gap-2 text-[11px] font-semibold tracking-[0.26em] uppercase text-ivory/50" style={{ animationDelay: '1000ms' }}>
              <MapPin className="h-4 w-4 text-gold" aria-hidden />
              Pakenham South · Victoria · Australia
            </p>
          </div>

          {/* scroll indicator */}
          <a href="#about" aria-label="Scroll down to About section" className="absolute bottom-7 left-6 hidden items-center gap-3 sm:left-10 lg:left-14 xl:left-20 lg:flex">
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-ivory/40 pt-2">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <span className="text-[10px] font-bold tracking-[0.34em] uppercase text-ivory/60">Scroll</span>
          </a>
        </div>
      </div>
    </section>
  )
}
