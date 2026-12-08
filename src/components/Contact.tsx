import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import Reveal from './Reveal'
import { company, packages, services } from '../data/site'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    package: packages[1].name,
    message: '',
  })

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')

    // No backend needed: if a Formspree endpoint is configured we POST to it,
    // otherwise we gracefully fall back to opening the visitor's email client.
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('success')
        setForm({ name: '', email: '', phone: '', vehicle: '', package: packages[1].name, message: '' })
        return
      } catch {
        setStatus('error')
        return
      }
    }

    const subject = encodeURIComponent(`Detailing request — ${form.name || 'New booking'}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Vehicle: ${form.vehicle}`,
        `Package: ${form.package}`,
        '',
        form.message,
      ].join('\n'),
    )
    window.location.href = `${company.emailHref}?subject=${subject}&body=${body}`
    setStatus('success')
  }

  const contactItems = [
    { icon: Phone, label: 'Call or text', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email', value: company.email, href: company.emailHref },
    { icon: Clock, label: 'Hours', value: company.hours },
    { icon: MapPin, label: 'Service area', value: company.serviceArea },
  ]

  return (
    <section id="book" className="section border-t border-white/5 bg-ink-900/40">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow">Book your detail</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-5">Let's get your car looking its best.</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="muted mt-4 text-lg">
              Tell us a bit about your vehicle and we'll confirm your appointment — usually within a few hours.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {contactItems.map((item, index) => {
              const Icon = item.icon
              const content = (
                <div className="card flex h-full items-start gap-3 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{item.label}</p>
                    <p className="mt-0.5 text-sm text-zinc-200">{item.value}</p>
                  </div>
                </div>
              )
              return (
                <Reveal key={item.label} delay={index * 60}>
                  {item.href ? (
                    <a href={item.href} className="block transition-opacity hover:opacity-90">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal delay={120}>
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="name">
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => update('name')(e.target.value)}
                  className={inputClass}
                  placeholder="Jordan Smith"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update('email')(e.target.value)}
                  className={inputClass}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Phone" htmlFor="phone">
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone')(e.target.value)}
                  className={inputClass}
                  placeholder="(555) 123-4567"
                  autoComplete="tel"
                />
              </Field>
              <Field label="Vehicle" htmlFor="vehicle">
                <input
                  id="vehicle"
                  value={form.vehicle}
                  onChange={(e) => update('vehicle')(e.target.value)}
                  className={inputClass}
                  placeholder="2022 Tesla Model 3"
                />
              </Field>
              <Field label="Package" htmlFor="package" className="sm:col-span-2">
                <select
                  id="package"
                  value={form.package}
                  onChange={(e) => update('package')(e.target.value)}
                  className={inputClass}
                >
                  {packages.map((pkg) => (
                    <option key={pkg.name} value={pkg.name}>
                      {pkg.name} — from {pkg.from}
                    </option>
                  ))}
                  {services
                    .filter((service) =>
                      ['Paint Correction', 'Ceramic Coatings', 'Odor & Biohazard', 'Add-Ons & Extras', 'Maintenance'].includes(
                        service.title,
                      ),
                    )
                    .map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title} — from {service.from}
                      </option>
                    ))}
                  <option value="Not sure yet">Not sure yet — help me choose</option>
                </select>
              </Field>
              <Field label="Anything else?" htmlFor="message" className="sm:col-span-2">
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update('message')(e.target.value)}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us about your car, preferred date, or any problem areas…"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary mt-6 w-full text-base disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'submitting' ? (
                'Sending…'
              ) : (
                <>
                  Request my appointment
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>

            <div aria-live="polite" className="mt-4 min-h-[1.25rem]">
              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm text-accent-soft">
                  <CheckCircle2 className="h-4 w-4" />
                  Thanks! Your request is on its way — we'll be in touch shortly.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  Something went wrong. Please call or text us instead.
                </p>
              )}
            </div>
            <p className="mt-2 text-center text-xs text-zinc-500">
              No spam, ever. We only use your details to schedule your detail.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

const inputClass =
  'w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/20'

function Field({
  label,
  htmlFor,
  children,
  className = '',
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-400">{label}</span>
      {children}
    </label>
  )
}
