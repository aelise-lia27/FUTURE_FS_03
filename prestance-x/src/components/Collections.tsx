import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, whatsappLink } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Collections() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="collections" className="bg-cream-50 py-24 lg:py-32">
      <div ref={ref} className="container-lux">
        {/* Header */}
        <div className={`reveal mx-auto max-w-2xl text-center ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Nos collections</span>
          <h2 className="mt-4 section-title">Une garde-robe pour chaque occasion</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            Explorez nos catégories de vêtements classiques soigneusement
            sélectionnés pour le professionnel moderne.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <article
              key={cat.title}
              className={`card-lux group reveal flex flex-col ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-ink-800 backdrop-blur">
                  {cat.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-medium text-ink-900">{cat.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{cat.description}</p>
                <a
                  href={whatsappLink(`Bonjour Prestance X, je suis intéressé par : ${cat.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-widest text-gold-600 transition-colors hover:text-gold-500"
                >
                  Découvrir
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
