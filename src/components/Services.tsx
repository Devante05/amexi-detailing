import { Car, Check, Droplets, Gauge, Sparkle, Sparkles, Shield, Wind, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from './Reveal'
import { services } from '../data/site'

const iconMap: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  sparkle: Sparkle,
  shield: Shield,
  droplets: Droplets,
  wrench: Wrench,
  car: Car,
  wind: Wind,
  gauge: Gauge,
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">What we do</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-5">Detailing built around your car's needs.</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="muted mt-4 text-lg">
              From a quick refresh to full paint correction and ceramic coating — every service is performed by
              hand with pro-grade products.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Sparkles
            return (
              <Reveal key={service.title} delay={index * 60}>
                <article className="card group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0"
                    aria-hidden="true"
                  />
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-semibold text-accent-soft">
                      from {service.from}
                    </span>
                    <span className="text-zinc-500">{service.duration}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.description}</p>
                  <ul className="mt-5 space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-zinc-300">
                        <Check className="h-4 w-4 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
