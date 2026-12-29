import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { X, CalendarDays, Clock3, Sparkles, CheckCircle2, Info } from 'lucide-react'
import { LogoMark } from './Logo'
import { SERVICES, BOOKING_TIMES, type ServiceId } from '../data/content'

type Props = {
  open: boolean
  initialService?: ServiceId | ''
  onClose: () => void
}

type FormState = { name: string; email: string; phone: string; service: string; date: string; time: string; notes: string }
const INITIAL: FormState = { name: '', email: '', phone: '', service: '', date: '', time: '', notes: '' }
type Errors = Partial<Record<keyof FormState, string>>

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (!f.service) e.service = 'Please select a service.'
  if (!f.date) e.date = 'Please choose a preferred date.'
  else {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    if (new Date(f.date + 'T00:00:00') < today) e.date = 'Please choose a future date.'
  }
  if (!f.time) e.time = 'Please pick a preferred time.'
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.phone.trim().length < 8 || !/^[+\d][\d\s()\-]+$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
  return e
}

export default function BookingModal({ open, initialService = '', onClose }: Props) {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (open) {
      setForm({ ...INITIAL, service: initialService ?? '' })
      setErrors({})
      setSent(false)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open, initialService])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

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

  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const selectedService = SERVICES.find((s) => s.id === form.service)
  const prettyDate = form.date
    ? new Date(form.date + 'T00:00:00').toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : null

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <button aria-label="Close booking form" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="animate-rise relative max-h-[94svh] w-full max-w-4xl overflow-y-auto bg-ivory shadow-luxe sm:mx-4">
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-ivory transition hover:bg-gold hover:text-ink">
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-5">
          {/* Summary panel */}
          <aside className="relative hidden overflow-hidden md:col-span-2 md:block">
            <img src="/images/gallery-updo-red.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" aria-hidden />
            <div className="relative flex h-full flex-col justify-between p-8">
              <LogoMark className="h-12 w-12" />
              <div>
                <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-gold">Appointment Enquiry</p>
                <h2 id="booking-title" className="mt-3 font-serif text-4xl leading-tight text-ivory">Your hair,<br /><span className="italic text-gold">your way.</span></h2>
                <dl className="mt-7 space-y-4 border-t border-ivory/25 pt-6 text-[14px] text-ivory/85">
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.24em] uppercase text-ivory/55">Service</dt>
                    <dd className="mt-1 font-medium">{selectedService ? selectedService.title : 'To be selected'}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.24em] uppercase text-ivory/55">Preferred date</dt>
                    <dd className="mt-1 font-medium">{prettyDate ?? 'To be selected'}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.24em] uppercase text-ivory/55">Preferred time</dt>
                    <dd className="mt-1 font-medium">{form.time || 'To be selected'}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>

          {/* Form panel */}
          <div className="p-6 sm:p-9 md:col-span-3">
            {sent ? (
              <div className="flex flex-col items-center py-12 text-center" role="status">
                <CheckCircle2 className="h-14 w-14 text-gold" strokeWidth={1.4} />
                <h3 className="mt-5 font-serif text-3xl text-ink">Enquiry prepared</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/65">
                  Thank you, {form.name.split(' ')[0]}. In this concept demonstration your appointment enquiry
                  for <strong className="text-ink">{selectedService?.title}</strong> on{' '}
                  <strong className="text-ink">{prettyDate}</strong> at <strong className="text-ink">{form.time}</strong> is
                  ready — on the live site it would be sent to the studio and confirmed personally.
                </p>
                <p className="mt-4 flex max-w-sm items-start gap-2 rounded-sm bg-gold/15 px-4 py-3 text-left text-[12.5px] leading-relaxed text-ink/70">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-golddark" />
                  Demonstration only: no appointment has been booked and no real calendar is connected.
                </p>
                <button onClick={onClose} className="mt-8 bg-ink px-8 py-3.5 text-[11px] font-extrabold tracking-[0.22em] uppercase text-ivory transition hover:bg-gold hover:text-ink">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-golddark md:hidden">Appointment Enquiry</p>
                <h3 className="mt-2 font-serif text-[30px] leading-tight text-ink">Request an appointment</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
                  Tell us what you’d like and when — we’ll confirm availability personally once the studio is live.
                </p>

                <div className="mt-7 space-y-5">
                  <div>
                    <label htmlFor="b-service" className="flabel"><Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-golddark" />Select a service *</label>
                    <select id="b-service" className={`field ${errors.service ? 'field-error' : ''}`} value={form.service} onChange={set('service')} aria-invalid={!!errors.service}>
                      <option value="">Choose a service…</option>
                      {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                    {errors.service && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.service}</p>}
                  </div>

                  <div>
                    <label htmlFor="b-date" className="flabel"><CalendarDays className="mr-1.5 inline h-3.5 w-3.5 text-golddark" />Preferred date *</label>
                    <input id="b-date" type="date" lang="en-AU" min={today} className={`field ${errors.date ? 'field-error' : ''}`} value={form.date} onChange={set('date')} aria-invalid={!!errors.date} />
                    {errors.date && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.date}</p>}
                  </div>

                  <fieldset>
                    <legend className="flabel"><Clock3 className="mr-1.5 inline h-3.5 w-3.5 text-golddark" />Preferred time *</legend>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Preferred appointment time">
                      {BOOKING_TIMES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={form.time === t}
                          onClick={() => { setForm((f) => ({ ...f, time: t })); setErrors((e) => ({ ...e, time: undefined })) }}
                          className={`border px-4 py-2.5 text-[13px] font-semibold transition ${
                            form.time === t
                              ? 'border-gold bg-gold text-ink'
                              : 'border-stonewarm bg-white text-ink/75 hover:border-gold hover:text-ink'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.time && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.time}</p>}
                    <p className="mt-2.5 text-[12px] italic text-ink/45">Illustrative times for this concept — live availability will be connected at launch.</p>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="b-name" className="flabel">Your name *</label>
                      <input id="b-name" className={`field ${errors.name ? 'field-error' : ''}`} placeholder="Full name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
                      {errors.name && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="b-phone" className="flabel">Phone *</label>
                      <input id="b-phone" type="tel" className={`field ${errors.phone ? 'field-error' : ''}`} placeholder="04xx xxx xxx" value={form.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} />
                      {errors.phone && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="b-email" className="flabel">Email *</label>
                    <input id="b-email" type="email" className={`field ${errors.email ? 'field-error' : ''}`} placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
                    {errors.email && <p className="mt-2 text-[13px] text-red-600" role="alert">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="b-notes" className="flabel">Anything we should know?</label>
                    <textarea id="b-notes" rows={3} className="field resize-none" placeholder="Hair goals, inspiration, questions… (optional)" value={form.notes} onChange={set('notes')} />
                  </div>
                </div>

                <button type="submit" className="mt-7 w-full bg-gold px-8 py-4 text-[12px] font-extrabold tracking-[0.24em] uppercase text-ink transition hover:bg-ink hover:text-ivory">
                  Submit Appointment Enquiry
                </button>
                <p className="mt-3.5 text-center text-[12px] text-ink/45">Concept interface — no booking is made and no data is sent.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
