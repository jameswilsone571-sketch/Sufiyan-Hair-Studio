import { Quote } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'

const PLACEHOLDERS = [
  {
    prompt: '“A verified client testimonial will live here — describing their visit, their new look and how they felt leaving the studio.”',
  },
  {
    prompt: '“A verified client testimonial will live here — highlighting the consultation, the experience and the finished result.”',
  },
  {
    prompt: '“A verified client testimonial will live here — sharing why they chose Sufiyan Hair Studio and whether they’d return.”',
  },
]

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-coal py-24 lg:py-36" aria-label="Client testimonials placeholder">
      <span aria-hidden className="text-outline-ivory pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[100px] font-semibold italic leading-none opacity-50 lg:text-[150px]">
        Kind Words
      </span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl pt-10 text-center lg:pt-14">
          <Reveal><div className="flex justify-center"><Eyebrow light>Client Words</Eyebrow></div></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-ivory sm:text-5xl">
              What clients will <span className="italic text-gold">say</span>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-[15px] leading-relaxed text-ivory/65">
              Testimonials are coming soon. The panels below are clearly-marked placeholders, ready to be
              replaced with verified client reviews before launch — no ratings or claims have been invented.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PLACEHOLDERS.map((t, i) => (
            <Reveal key={i} delay={i * 140}>
              <figure className="flex h-full flex-col border border-dashed border-gold/50 bg-ivory/[0.04] p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Quote className="h-5 w-5" />
                </span>
                <blockquote className="mt-6 flex-1 font-serif text-[21px] italic leading-relaxed text-ivory/85">
                  {t.prompt}
                </blockquote>
                <figcaption className="mt-7 border-t border-ivory/10 pt-5">
                  <span className="block text-[14px] font-semibold text-ivory/70">[ Client Name ]</span>
                  <span className="mt-1 block text-[10px] font-bold tracking-[0.28em] uppercase text-gold">
                    Sample placeholder — replace before launch
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
