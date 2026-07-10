import { Check } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import completVeste from '../assets/images/completVeste.webp';


const PILLARS = [
  'Sélection rigoureuse',
  'Élégance',
  'Prix accessibles',
  'Mode responsable',
];

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="apropos" className="relative overflow-hidden bg-ink-950 py-24 lg:py-32">
      {/* Decorative grain */}
      <div className="absolute inset-0 bg-grain opacity-50" />

      <div ref={ref} className="container-lux relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <div className={`reveal relative ${visible ? 'is-visible' : ''}`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src={completVeste}
                alt="Style professionnel Prestance X"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-gold-500/30 bg-ink-900/90 px-6 py-5 backdrop-blur-xl sm:block lg:-right-8">
              <div className="font-display text-4xl font-semibold text-gradient-gold">100%</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-ink-300">
                Pières vérifiées
              </div>
            </div>
            {/* Decorative frame */}
            <div className="absolute -left-4 -top-4 -z-10 h-2/3 w-2/3 rounded-2xl border border-gold-500/20" />
          </div>

          {/* Text side */}
          <div className={`reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: '150ms' }}>
            <span className="eyebrow text-gold-400">À propos</span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-cream-50 sm:text-5xl">
              L'élégance masculine, accessible et responsable
            </h2>
            <p className="mt-6 text-base leading-relaxed text-cream-200/75">
              Prestance X est une marque spécialisée dans la sélection de
              vêtements classiques de seconde main. Notre mission est de
              permettre à chacun d'adopter un style élégant et professionnel
              tout en profitant de pièces de qualité à prix accessibles.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 rounded-xl border border-ink-200/10 bg-ink-900/50 px-4 py-3.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
                    <Check size={15} />
                  </span>
                  <span className="text-sm font-medium text-cream-100">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4 border-t border-ink-200/10 pt-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 font-display text-2xl font-semibold text-gold-400">
                X
              </div>
              <div>
                <div className="font-display text-lg text-cream-50">Prestance X</div>
                <div className="text-sm text-ink-400">Lomé, Togo · Depuis 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
