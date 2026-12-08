import { Star } from 'lucide-react'
import Reveal from './Reveal'
import { packages } from '../data/site'

export default function Packages() {
  return (
    <section id="packages" className="section border-y border-white/5 bg-ink-900/40">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Packages & pricing</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-5">Simple packages. Serious results.</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="muted mt-4 text-lg">
              Transparent starting prices by vehicle size. Sedan pricing shown below — larger vehicles are quoted up
              front and confirmed before we start.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 90} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 ${
                  pkg.featured
                    ? 'border-accent/50 bg-gradient-to-b from-accent/10 to-ink-850 shadow-glow lg:-translate-y-2'
                    : 'border-white/10 bg-ink-850/70 hover:border-white/20'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent-gradient px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    <Star className="h-3 w-3 fill-current" />
                    Most popular
                  </span>
                )}

                <h3 className="font-display text-xl font-semibold text-white">{pkg.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{pkg.tagline}</p>

                <div className="mt-6 flex items-end gap-1.5">
                  <span className="pb-1 text-sm text-zinc-500">from</span>
                  <span className="font-display text-4xl font-bold text-white">{pkg.from}</span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">{pkg.duration}</p>

                <div className="my-6 divider" />

                <ul className="flex-1 space-y-3">
                  {pkg.prices.map((row) => (
                    <li key={row.label} className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-zinc-400">{row.label}</span>
                      <span className="font-semibold text-white">{row.price}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  className={`mt-8 w-full ${pkg.featured ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {pkg.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
