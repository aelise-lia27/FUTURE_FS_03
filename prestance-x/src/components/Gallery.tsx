import { Eye } from 'lucide-react';
import { GALLERY, whatsappLink } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Gallery() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="galerie" className="bg-cream-50 py-24 lg:py-32">
      <div ref={ref} className="container-lux">
        <div className={`reveal flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end ${visible ? 'is-visible' : ''}`}>
          <div className="max-w-xl">
            <span className="eyebrow">Galerie</span>
            <h2 className="mt-4 section-title">La boutique en images</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              Un aperçu de nos pièces : chemises, pantalons, chaussures et
              looks complets sélectionnés pour vous.
            </p>
          </div>
          <a
            href={whatsappLink('Bonjour Preance X, j\'aimerais voir plus de photos de vos produits.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost shrink-0"
          >
            Voir plus sur WhatsApp
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[260px]">
          {GALLERY.map((item, i) => (
            <figure
              key={i}
              className={`reveal group relative overflow-hidden rounded-2xl ${item.span} ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 flex translate-y-3 items-center gap-2 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Eye size={16} className="text-gold-300" />
                <span className="text-sm font-medium text-cream-50">{item.alt}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
