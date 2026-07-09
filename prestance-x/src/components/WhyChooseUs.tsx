import { Gem, Briefcase, Wallet, Recycle } from 'lucide-react';
import { ADVANTAGES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const ICONS = { Gem, Briefcase, Wallet, Recycle };

export default function WhyChooseUs() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-cream-100 py-24 lg:py-32">
      <div ref={ref} className="container-lux">
        <div className={`reveal mx-auto max-w-2xl text-center ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Nos avantages</span>
          <h2 className="mt-4 section-title">Pourquoi choisir Prestance X ?</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            Une expérience d'achat pensée pour l'homme qui valorise le style,
            la qualité et la responsabilité.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((adv, i) => {
            const Icon = ICONS[adv.icon as keyof typeof ICONS];
            return (
              <div
                key={adv.title}
                className={`reveal group relative overflow-hidden rounded-2xl border border-ink-200/40 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/60 hover:shadow-lux ${
                  visible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Number watermark */}
                <span className="absolute right-4 top-2 font-display text-7xl font-semibold text-ink-100/60 transition-colors group-hover:text-gold-100">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-950 text-gold-400 transition-all duration-500 group-hover:bg-gold-500 group-hover:text-ink-950">
                    <Icon size={24} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-medium text-ink-900">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{adv.description}</p>
                </div>

                {/* Bottom accent */}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
