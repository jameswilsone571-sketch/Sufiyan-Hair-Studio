import { useState, type FormEvent } from 'react'
import { MapPin, Mail, Phone, Send, CheckCircle2, ArrowRight } from 'lucide-react'
import Reveal, { Eyebrow } from './Reveal'
import { SERVICES } from '../data/content'

type Props = { onBook: () => void }

export function CtaBanner({ onBook }: Props) {
  return (
    <section className="relative overflow-hidden py-28 lg:py-40" aria-label="Book your appointment">
      <img
        src="/images/cta-waves.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-105 object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-coal/70" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-coal/60 via-transparent to-coal/60" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal><Eyebrow light>Begin Your Transformation</Eyebrow></Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
            Ready for your<br /><span className="italic text-gold">next look?</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-ivory/80">
            Let’s create a look that feels uniquely yours. Get in touch to discuss your hair goals and
            appointment preferences.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onBook}
              className="group inline-flex items-center gap-2.5 bg-gold px-9 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ink transition hover:bg-ivory"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 border border-ivory/50 px-9 py-4 text-[12px] font-extrabold tracking-[0.22em] uppercase text-ivory transition hover:border-gold hover:text-gold"
            >
              Contact Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type FormState = { name: string; email: string; phone: string; service: string; date: string; message: string }
const INITIAL: FormState = { name: '', email: '', phone: '', service: '', date: '', message: '' }
type Errors = Partial<Record<keyof FormState, string>>

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.phone.trim().length >= 6 && !/^[+\d][\d\s()\-]{5,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number, or leave this blank.'
  if (!f.service) e.service = 'Please choose a service.'
  if (f.date) {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    if (new Date(f.date + 'T00:00:00') < today) e.date = 'Please choose a future date.'
  }
  if (f.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  return e
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  const today = new Date().toISOString().slice(0, 10)

  return (
    <section id="contact" className="bg-ivory py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Info panel */}
        <div className="lg:col-span-5">
          <Reveal><Eyebrow>Get in Touch</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
              Let’s talk about<br /><span className="italic text-golddark">your hair.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/70">
              Questions about a service, an idea you’d like to explore, or ready to request an appointment?
              Send a message and we’ll take it from there.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 text-golddark"><MapPin className="h-5 w-5" /></span>
                <span>
                  <span className="block text-[10px] font-bold tracking-[0.28em] uppercase text-taupe">Studio Location</span>
                  <span className="mt-1 block font-serif text-[22px] text-ink">Pakenham South, Victoria</span>
                  <span className="text-[13px] text-ink/55">Australia — street address to be confirmed</span>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 text-golddark"><Mail className="h-5 w-5" /></span>
                <span>
                  <span className="block text-[10px] font-bold tracking-[0.28em] uppercase text-taupe">Email</span>
                  <span className="mt-1 block font-serif text-[22px] italic text-ink/60">To be confirmed</span>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 text-golddark"><Phone className="h-5 w-5" /></span>
                <span>
                  <span className="block text-[10px] font-bold tracking-[0.28em] uppercase text-taupe">Phone</span>
                  <span className="mt-1 block font-serif text-[22px] italic text-ink/60">To be confirmed</span>
                </span>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={380}>
            <div className="mt-12 hidden overflow-hidden lg:block">
              <img src="/images/salon-interior.jpg" alt="Elegant salon interior with styling stations and mirrors" className="aspect-[16/9] w-full object-cover shadow-soft" loading="lazy" />
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={150} className="lg:col-span-7">
          <div className="border border-stonewarm bg-cream p-7 shadow-soft sm:p-10">
            {sent ? (
              <div className="flex flex-col items-center py-14 text-center" role="status">
                <CheckCircle2 className="h-14 w-14 text-gold" strokeWidth={1.4} />
                <h3 className="mt-6 font-serif text-3xl text-ink">Thank you, {form.name.split(' ')[0]}.</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/65">
                  Your enquiry has been prepared successfully in this concept demonstration. In the live
                  website, messages like this would be delivered straight to the studio inbox.
                </p>
                <button
                  onClick={() => { setForm(INITIAL); setSent(false) }}
                  className="mt-8 border border-ink/25 px-7 py-3.5 text-[11px] font-extrabold tracking-[0.22em] uppercase text-ink transition hover:border-gold hover:text-golddark"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="font-serif text-[28px] text-ink">Send an enquiry</h3>
                <p className="mt-1.5 text-[13px] text-ink/55">Fields marked with an asterisk are required.</p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="flabel">Full name *</label>
                    <input id="c-name" className={`field ${errors.name ? 'field-error' : ''}`} placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
                    {errors.name && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="flabel">Email address *</label>
                    <input id="c-email" type="email" className={`field ${errors.email ? 'field-error' : ''}`} placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
                    {errors.email && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="flabel">Phone number</label>
                    <input id="c-phone" type="tel" className={`field ${errors.phone ? 'field-error' : ''}`} placeholder="04xx xxx xxx" value={form.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} />
                    {errors.phone && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-date" className="flabel">Preferred date</label>
                    <input id="c-date" type="date" lang="en-AU" min={today} className={`field ${errors.date ? 'field-error' : ''}`} value={form.date} onChange={set('date')} aria-invalid={!!errors.date} />
                    {errors.date && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.date}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-service" className="flabel">Preferred service *</label>
                    <select id="c-service" className={`field ${errors.service ? 'field-error' : ''}`} value={form.service} onChange={set('service')} aria-invalid={!!errors.service}>
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                      <option value="unsure">Not sure yet — I’d like advice</option>
                    </select>
                    {errors.service && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.service}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="flabel">Your message *</label>
                    <textarea id="c-message" rows={5} className={`field resize-none ${errors.message ? 'field-error' : ''}`} placeholder="Tell us about your hair goals, ideas or questions…" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
                    {errors.message && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.message}</p>}
                  </div>
                </div>

                <button type="submit" className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 bg-ink px-8 py-4 text-[12px] font-extrabold tracking-[0.24em] uppercase text-ivory transition hover:bg-gold hover:text-ink sm:w-auto">
                  Send Enquiry
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="mt-4 text-[12px] text-ink/45">Concept demonstration form — no information is sent or stored.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
