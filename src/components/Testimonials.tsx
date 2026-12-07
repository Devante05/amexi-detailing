import { Quote, Star } from 'lucide-react'
import Reveal from './Reveal'
import { testimonials } from '../data/site'

export default function Testimonials() {
  return (
    <section id="reviews" className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Loved by owners</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-5">Five stars, one detail at a time.</h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 90} className="h-full">
              <figure className="card flex h-full flex-col p-7">
                <Quote className="h-8 w-8 text-accent/60" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-zinc-300">
                  “{t.quote}”
                </blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-accent-gradient font-display text-sm font-bold text-ink-950">
                    {t.initials}
                  </span>
                  <div className="flex-1">
                    <figcaption className="font-semibold text-white">{t.name}</figcaption>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                  <div className="flex text-accent" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
