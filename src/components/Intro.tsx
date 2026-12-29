import { Check } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'

const POINTS = [
  'A style consultation tailored to you, every visit',
  'Honest guidance on looks that suit your hair and lifestyle',
  'Careful attention to the finishing details',
]

export default function Intro() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 lg:py-36">
      <span aria-hidden className="text-outline-ink pointer-events-none absolute -top-6 right-0 select-none font-serif text-[130px] font-semibold italic leading-none lg:text-[190px]">
        Style
      </span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Image collage */}
        <div className="relative">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full border border-gold/60" aria-hidden />
              <img
                src="/images/intro-stylist.jpg"
                alt="Stylist blow-drying and finishing a client’s short hairstyle in a bright modern studio"
                className="relative aspect-[4/3] w-full object-cover shadow-luxe"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={180} className="absolute -bottom-10 -right-2 hidden w-48 sm:block lg:-right-8 lg:w-60">
            <img
              src="/images/intro-afro.jpg"
              alt="Woman with a beautiful natural curly hairstyle in a studio portrait"
              className="aspect-square w-full border-[6px] border-ivory object-cover shadow-luxe"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={300} className="absolute -left-3 bottom-8 sm:-left-6">
            <div className="bg-ink px-6 py-5 shadow-luxe">
              <p className="font-serif text-2xl italic leading-tight text-ivory">Hair that feels<br />uniquely <span className="text-gold">yours</span></p>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="pt-6 lg:pt-0">
          <Reveal><Eyebrow>The Studio</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl xl:text-[56px]">
              More than just a hair service.{' '}
              <span className="italic text-golddark">It’s your style statement.</span>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 text-[16px] leading-relaxed text-ink/70">
              At Sufiyan Hair Studio, great hair begins with listening. Every appointment starts with a
              conversation about you — your hair, your lifestyle and the look you’d love to walk out with.
              From there, thoughtful craftsmanship and carefully chosen techniques bring your style to life.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/70">
              Whether you’re after a refined refresh or a transformation you’ve been imagining for a while,
              you’ll receive personal attention, creative input and a finish that feels polished — and
              unmistakably you.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <ul className="mt-8 space-y-3.5">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-ink/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20">
                    <Check className="h-3 w-3 text-golddark" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-10 font-serif text-3xl italic text-ink/85">— Sufiyan</p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.3em] uppercase text-taupe">Sufiyan Hair Studio · Pakenham South</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
