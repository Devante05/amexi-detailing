import { Check, ImageIcon, Instagram } from 'lucide-react'
import Reveal from './Reveal'
import InstagramEmbed from './InstagramEmbed'
import { company, galleryItems } from '../data/site'

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">The work</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading-lg mt-5">Results you can see from across the lot.</h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="muted max-w-sm text-sm sm:text-right">
              Real transformations from recent details. Swap these placeholders with your own before &amp; after
              photos.
            </p>
          </Reveal>
        </div>

        {/* Featured Instagram reel */}
        <Reveal>
          <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-2xl border border-white/10 bg-ink-850/60 p-5 shadow-card sm:p-8 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-12">
            <div className="mx-auto w-full max-w-[400px]">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                <InstagramEmbed title="Amexi Detailing reel" />
              </div>
            </div>
            <div>
              <span className="eyebrow">Watch the process</span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                From grime to glory, start to finish.
              </h3>
              <p className="muted mt-4 max-w-lg text-base leading-relaxed">
                Behind every gleaming finish is a meticulous process. Watch a real Amexi detail unfold — no filters,
                no shortcuts, just the work.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {['Safe wash & decontamination', 'Machine paint correction', 'Interior deep clean', 'Ceramic protection'].map(
                  (point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {point}
                    </li>
                  ),
                )}
              </ul>
              <a
                href={company.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-7"
              >
                <Instagram className="h-4 w-4" />
                Follow {company.instagramHandle}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px]">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 70} className={item.span}>
              <figure className="group relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(8,145,178,0.14),transparent_50%)]"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(115deg,transparent_45%,rgba(255,255,255,0.05)_50%,transparent_55%)] bg-[length:200%_100%] animate-shimmer"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 grid place-items-center text-zinc-600">
                  <ImageIcon className="h-10 w-10 opacity-40" aria-hidden="true" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent p-5">
                  <span className="font-display text-base font-semibold text-white">{item.title}</span>
                  <span className="rounded-full border border-crimson/30 bg-ink-950/60 px-2.5 py-1 text-xs font-medium text-crimson-soft">
                    {item.tag}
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
