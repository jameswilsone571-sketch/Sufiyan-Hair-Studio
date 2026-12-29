import { useCallback, useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'
import { GALLERY } from '../data/content'

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (dir: 1 | -1) =>
      setIndex((cur) => (cur === null ? cur : (cur + dir + GALLERY.length) % GALLERY.length)),
    [],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, close, step])

  const current = index !== null ? GALLERY[index] : null

  return (
    <section id="our-work" className="bg-coal py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><Eyebrow light>Our Work</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl xl:text-[56px]">
                Style that speaks<br />for <span className="italic text-gold">itself.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-[15px] leading-relaxed text-ivory/65">
              A glimpse of the looks, textures and finishes we love creating. Select any image to view it up close.
            </p>
          </Reveal>
        </div>

        <div className="masonry mt-14">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 100}>
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`View larger: ${g.title} — ${g.note}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full object-cover transition duration-[1100ms] ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" aria-hidden />
                <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block font-serif text-[22px] text-ivory">{g.title}</span>
                  <span className="mt-0.5 block text-[10px] font-bold tracking-[0.26em] uppercase text-gold">{g.note}</span>
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-ivory opacity-0 backdrop-blur-sm transition duration-500 group-hover:opacity-100" aria-hidden>
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-4 text-center text-[12px] tracking-[0.18em] uppercase text-ivory/40">
            Gallery imagery is illustrative — Sufiyan’s own portfolio to be added on launch
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — image viewer`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-10"
          onClick={close}
        >
          <button onClick={close} aria-label="Close image viewer" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold">
            <X className="h-5 w-5" />
          </button>
          <p className="absolute left-6 top-7 text-[11px] font-bold tracking-[0.3em] text-ivory/60">
            {String((index ?? 0) + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')}
          </p>

          <button
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:bg-gold hover:text-ink sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:bg-gold hover:text-ink sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} className="max-h-[76svh] w-auto object-contain shadow-luxe" />
            <figcaption className="mt-5 text-center">
              <span className="font-serif text-2xl text-ivory">{current.title}</span>
              <span className="mt-1 block text-[10px] font-bold tracking-[0.3em] uppercase text-gold">{current.note}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
