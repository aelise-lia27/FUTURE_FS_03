import { ArrowRight, MessageCircle } from 'lucide-react';
import heroImage from '../assets/images/hero-img.webp';
import { whatsappLink } from '../data/content';

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Homme élégant en costume"
          className="h-full w-full object-cover object-center opacity-60"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      </div>

      {/* Decorative gold line */}
      <div className="absolute left-0 top-1/2 hidden h-px w-1/3 gold-line opacity-40 lg:block" />

      {/* Content */}
      <div className="container-lux relative flex min-h-screen flex-col justify-center pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <span className="eyebrow flex items-center gap-3 text-gold-400">
              <span className="h-px w-10 bg-gold-500" />
              Friperie premium · Lomé
            </span>
          </div>

          <h1 className="mt-6 animate-fade-up font-display text-5xl font-medium leading-[1.05] text-cream-50 text-balance sm:text-6xl lg:text-7xl">
            Révélez votre élégance avec{' '}
            <span className="text-gradient-gold italic">Prestance X</span>
          </h1>

          <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-cream-200/80 text-balance [animation-delay:0.15s] opacity-0">
            Des vêtements classiques sélectionnés avec soin pour un style
            professionnel, élégant et accessible.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-4 [animation-delay:0.3s] opacity-0 sm:flex-row sm:items-center">
            <a href="#collections" className="btn-primary group">
              Découvrir la collection
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink('Bonjour Prestance X, je souhaite passer une commande.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group"
            >
              <MessageCircle size={16} />
              Commander sur WhatsApp
            </a>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid max-w-lg animate-fade-up grid-cols-3 gap-6 border-t border-ink-200/15 pt-8 [animation-delay:0.45s] opacity-0">
            {[
              { value: '7+', label: 'Catégories' },
              { value: '100%', label: 'Sélectionnées' },
              { value: '2ᵉ', label: 'Main responsable' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-semibold text-gold-400">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-ink-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] uppercase tracking-ultra text-ink-400">Défiler</span>
        <span className="h-12 w-px animate-pulse bg-gradient-to-b from-gold-500 to-transparent" />
      </div>
    </section>
  );
}
