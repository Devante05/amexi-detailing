import { ArrowRight, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { company, stats } from '../data/site'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* ===== HERO BACKGROUND =====
          Full-bleed Higgsfield render with a slow cinematic drift.
          The overlays keep the headline legible on the left while letting
          the cars read on the right. Replace public/hero-bg.jpg to update. */}
      <div
        className="absolute inset-0 -z-20 animate-ken-burns bg-ink-900 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        aria-hidden="true"
      />
      {/* Readability + mood overlays */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_38%,transparent_28%,rgba(6,7,8,0.68)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-[120px] animate-pulse-slow"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-crimson/20 blur-[120px] animate-pulse-slow"
        aria-hidden="true"
      />

      <div className="container-x relative flex min-h-[92vh] flex-col justify-center pb-16 pt-28 sm:pt-32 lg:min-h-screen">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            <MapPin className="h-3.5 w-3.5" />
            {company.serviceArea}
          </p>

          <h1 className="heading-xl">
            A showroom shine,
            <br />
            <span className="bg-brand-text bg-clip-text text-transparent">
              delivered to your driveway.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
            {company.name} brings pro-grade detailing, paint correction, and ceramic protection straight to you —
            with obsessive attention to every panel, seam, and stitch.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#book" className="btn-primary text-base">
              Book your detail
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#packages" className="btn-ghost text-base">
              View packages
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <div className="flex text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-zinc-400">
                <span className="font-semibold text-white">5.0</span> from 120+ reviews
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Fully insured & mobile
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Sparkles className="h-4 w-4 text-accent" />
              Premium products only
            </div>
          </div>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink-900/70 px-5 py-5 backdrop-blur-sm">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">{stat.label}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
