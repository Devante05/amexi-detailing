import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { company, navLinks, services } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label={`${company.name} home`}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-gradient shadow-glow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink-950" fill="currentColor" aria-hidden="true">
                  <path d="M3 19 12 4l9 15h-4.4L12 11.4 7.4 19z" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Amexi<span className="text-accent">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Premium mobile car detailing, paint correction, and ceramic coating. We bring the showroom to your
              driveway.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-zinc-400">
              <a href={company.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-accent" />
                {company.phone}
              </a>
              <a href={company.emailHref} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-accent" />
                {company.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                {company.serviceArea}
              </span>
              <a
                href={company.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Instagram className="h-4 w-4 text-accent" />
                {company.instagramHandle}
              </a>
            </div>
          </div>

          <FooterColumn title="Explore">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {services.slice(0, 4).map((service) => (
              <li key={service.title}>
                <a href="#services" className="hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Get started">
            <li>
              <a href="#book" className="inline-flex items-center gap-1 text-accent hover:text-accent-soft">
                Book a detail <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>{company.hours}</li>
            <li>Fully insured &amp; mobile</li>
            <li>Satisfaction guaranteed</li>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">{children}</ul>
    </div>
  )
}
