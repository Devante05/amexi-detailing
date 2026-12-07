import { ImageIcon } from 'lucide-react'
import Reveal from './Reveal'
import { galleryItems } from '../data/site'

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
                  <span className="rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-xs font-medium text-accent-soft">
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
