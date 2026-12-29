import { ArrowUpRight } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'
import { SERVICES, type ServiceId } from '../data/content'

type Props = { onBook: (service?: ServiceId) => void }

// Editorial spans: a varied rhythm rather than six identical cards
const SPANS = [
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-7',
]

export default function Services({ onBook }: Props) {
  return (
    <section id="services" className="relative bg-coal py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><Eyebrow light>Our Services</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl xl:text-[56px]">
                Services crafted<br />around <span className="italic text-gold">you</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-ivory/65">
              Thoughtful hair services for every style and occasion. Select a service to begin your
              appointment enquiry.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 120} className={`${SPANS[i]} col-span-1`}>
              <article className="group relative h-[380px] overflow-hidden bg-ink sm:h-[420px]">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  style={{ objectPosition: s.id === 'colouring' ? '50% 12%' : s.id === 'treatments' ? '50% 72%' : '50% 50%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.88] via-black/40 to-black/10 transition group-hover:via-black/55" aria-hidden />
                <span className="absolute right-6 top-6 font-serif text-5xl italic text-ivory/35 transition group-hover:text-gold/80" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)] sm:p-9">
                  <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-gold">{s.tag}</p>
                  <h3 className="mt-2.5 font-serif text-3xl font-medium text-ivory sm:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-md overflow-hidden text-[14.5px] leading-relaxed text-ivory/85 transition-all duration-500 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-28 lg:group-hover:opacity-100">
                    {s.description}
                  </p>
                  <button
                    onClick={() => onBook(s.id)}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.26em] uppercase text-ivory transition hover:text-gold"
                    aria-label={`Book an appointment for ${s.title}`}
                  >
                    Explore More
                    <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only">— opens appointment enquiry for {s.title}</span>
                  </button>
                  <span className="mt-4 block h-px w-14 bg-gold transition-all duration-500 group-hover:w-28" aria-hidden />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center text-[12px] tracking-[0.18em] uppercase text-ivory/40">
            Service menu to be personalised with Sufiyan once confirmed
          </p>
        </Reveal>
      </div>
    </section>
  )
}
