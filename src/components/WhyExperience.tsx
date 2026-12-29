import { HeartHandshake, Scissors, Gem, Fingerprint, ArrowRight } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'

const FEATURES = [
  {
    icon: HeartHandshake,
    title: 'Personalised Attention',
    text: 'You’re never just the next appointment. Your hair, preferences and lifestyle shape every recommendation we make.',
  },
  {
    icon: Scissors,
    title: 'Professional Approach',
    text: 'A considered, professional process from consultation to finish — with honest advice and careful craftsmanship.',
  },
  {
    icon: Gem,
    title: 'Quality & Care',
    text: 'Attention to detail in every snip, blend and finishing touch, with hair health always in mind.',
  },
  {
    icon: Fingerprint,
    title: 'Your Style, Your Way',
    text: 'Trends come and go. We help you find the look that feels authentic to you — not a copy of anyone else.',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Get in Touch',
    text: 'Send an enquiry or request an appointment online and let us know what you’re dreaming of.',
  },
  {
    n: '02',
    title: 'Discuss Your Style',
    text: 'Chat through your hair goals, references and lifestyle so we can plan the perfect approach.',
  },
  {
    n: '03',
    title: 'Enjoy Your Experience',
    text: 'Relax in the studio while your look comes together — then leave feeling polished and confident.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-cream py-24 lg:py-36" aria-label="Why choose Sufiyan Hair Studio">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><Eyebrow>Why Choose Us</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl xl:text-[56px]">
                The difference is<br />in the <span className="italic text-golddark">details.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/70">
                Beautiful hair isn’t an accident — it’s the result of listening carefully, asking the right
                questions and caring about the small things most people rush past.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <img
                src="/images/chair-detail.jpg"
                alt="A classic leather salon chair in warm studio lighting"
                className="mt-10 hidden aspect-[16/10] w-full object-cover shadow-soft lg:block"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 110}>
              <div className="group flex gap-6 border-t border-ink/10 py-9 transition-colors first:border-t-0 hover:bg-ivory sm:gap-8 sm:px-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 text-golddark transition group-hover:bg-gold group-hover:text-ink">
                  <f.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink sm:text-[28px]">{f.title}</h3>
                  <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-ink/65">{f.text}</p>
                </div>
                <span className="ml-auto hidden font-serif text-xl italic text-taupe sm:block" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Experience({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 lg:py-32" aria-label="Your appointment experience">
      <span aria-hidden className="text-outline-ink pointer-events-none absolute bottom-0 left-0 select-none font-serif text-[110px] font-semibold italic leading-none lg:text-[170px]">
        Experience
      </span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><div className="flex justify-center"><Eyebrow>The Experience</Eyebrow></div></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
              A little about your <span className="italic text-golddark">next appointment</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent md:block" aria-hidden />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 150} className="relative text-center">
              <span className="relative z-10 inline-flex h-[72px] w-[72px] items-center justify-center rounded-full border border-gold bg-ivory font-serif text-[26px] italic text-golddark shadow-soft">
                {s.n}
              </span>
              <h3 className="mt-6 font-serif text-[26px] font-medium text-ink">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-16 flex justify-center">
            <button
              onClick={onBook}
              className="group inline-flex items-center gap-2.5 bg-ink px-9 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ivory transition hover:bg-gold hover:text-ink"
            >
              Start with Step One
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
