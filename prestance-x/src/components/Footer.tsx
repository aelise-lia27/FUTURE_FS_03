import { Instagram, Facebook, MessageCircle, ArrowUp } from 'lucide-react';
import { BRAND, NAV_LINKS, whatsappLink } from '../data/content';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 pt-20 pb-10">
      <div className="absolute inset-0 bg-grain opacity-30" />

      <div className="container-lux relative">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#accueil" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/60 font-display text-xl font-semibold text-gold-400">
                X
              </span>
              <span className="font-display text-2xl font-medium text-cream-50">
                Prestance <span className="text-gradient-gold">X</span>
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-400">
              Vêtements classiques de seconde main sélectionnés avec soin pour
              un style professionnel, élégant et accessible. Basé à {BRAND.city}.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200/15 text-ink-300 transition-all hover:border-gold-500 hover:text-gold-400">
                <Instagram size={17} />
              </a>
              <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200/15 text-ink-300 transition-all hover:border-gold-500 hover:text-gold-400">
                <Facebook size={17} />
              </a>
              <a href={whatsappLink('Bonjour Prestance X !')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200/15 text-ink-300 transition-all hover:border-gold-500 hover:text-gold-400">
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-gold-400">Navigation</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-ink-400 transition-colors hover:text-cream-100">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-gold-400">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-ink-400">
              <li>{BRAND.name}</li>
              <li>{BRAND.city}</li>
              <li>
                <a href={whatsappLink('Bonjour Prestance X !')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-cream-100">
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink-200/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} {BRAND.name}. Tous droits réservés.
          </p>
          <a
            href="#accueil"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-400 transition-colors hover:text-gold-400"
          >
            Retour en haut
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
