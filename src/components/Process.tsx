import Reveal from './Reveal'
import { processSteps } from '../data/site'

export default function Process() {
  return (
    <section id="process" className="section border-y border-white/5 bg-ink-900/40">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">How it works</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-5">Four steps to a flawless finish.</h2>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 80} className="h-full">
              <li className="card relative h-full p-6">
                <span className="font-display text-4xl font-bold text-white/10">{step.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <span
                    className="absolute right-5 top-6 hidden text-accent/40 lg:block"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
