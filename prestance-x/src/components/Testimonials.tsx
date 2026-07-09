import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="avis" className="relative overflow-hidden bg-ink-950 py-24 lg:py-32">
      <div className="absolute inset-0 bg-grain opacity-40" />

      <div ref={ref} className="container-lux relative">
        <div className={`reveal mx-auto max-w-2xl text-center ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow text-gold-400">Témoignages</span>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-cream-50 sm:text-5xl">
            Ce que disent nos clients
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream-200/70">
            La confiance de nos acheteurs est notre plus belle récompense.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={`reveal relative flex flex-col rounded-2xl border border-ink-200/10 bg-ink-900/40 p-8 backdrop-blur-sm transition-all duration-500 hover:border-gold-500/30 hover:bg-ink-900/70 ${
                visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${i * 130}ms` }}
            >
              <Quote className="mb-5 text-gold-500/40" size={36} />

              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={16} className="fill-gold-400 text-gold-400" />
                ))}
              </div>

              <blockquote className="flex-1 text-base leading-relaxed text-cream-100/90">
                « {t.quote} »
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-200/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/15 font-display text-lg font-semibold text-gold-400">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <div className="text-sm font-medium text-cream-50">{t.name}</div>
                  <div className="text-xs text-ink-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
