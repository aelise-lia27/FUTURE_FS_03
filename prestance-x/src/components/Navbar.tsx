import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS, whatsappLink } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/90 backdrop-blur-xl shadow-lg shadow-ink-950/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-lux flex h-20 items-center justify-between">
        {/* Logo */}
        <a href="#accueil" className="group flex items-center gap-3" aria-label={BRAND.name}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/60 font-display text-xl font-semibold text-gold-400 transition-colors group-hover:border-gold-400 group-hover:text-gold-300">
            X
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-medium tracking-wide text-cream-50">
              Prestance <span className="text-gradient-gold">X</span>
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-ultra text-ink-300">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium tracking-wide text-cream-100/80 transition-colors hover:text-gold-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={whatsappLink('Bonjour Prestance X, je souhaite découvrir votre collection.')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-gold-500/50 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-gold-300 transition-all hover:bg-gold-500 hover:text-ink-950 lg:inline-flex"
        >
          Commander
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200/20 text-cream-50 lg:hidden"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-ink-950/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? 'max-h-[480px] border-t border-ink-200/10' : 'max-h-0'
        }`}
      >
        <ul className="container-lux flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-cream-100/90 transition-colors hover:bg-ink-800 hover:text-gold-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href={whatsappLink('Bonjour Prestance X, je souhaite découvrir votre collection.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Commander sur WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
