import { useState, type FormEvent } from 'react';
import { MapPin, Instagram, Facebook, MessageCircle, Send, Check } from 'lucide-react';
import { BRAND, whatsappLink } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Bonjour Prestance X,\n\nNom: ${form.name}\nTéléphone: ${form.phone}\nMessage: ${form.message}`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', message: '' });
  };

  const inputClass =
    'w-full rounded-xl border border-ink-200/40 bg-cream-50 px-4 py-3.5 text-sm text-ink-900 placeholder-ink-400 transition-all focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20';

  return (
    <section id="contact" className="bg-cream-100 py-24 lg:py-32">
      <div ref={ref} className="container-lux">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: info */}
          <div className={`reveal ${visible ? 'is-visible' : ''}`}>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 section-title">Commander maintenant</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-500">
              Une question, une commande ou un conseil style ? Écrivez-nous
              directement. Nous répondons rapidement sur WhatsApp.
            </p>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink('Bonjour Prestance X, je souhaite commander.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-8"
            >
              <MessageCircle size={18} />
              Commander maintenant
            </a>

            {/* Info list */}
            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-950 text-gold-400">
                  <MapPin size={18} />
                </span>
                <div>
                  <div className="text-sm font-medium text-ink-900">{BRAND.name}</div>
                  <div className="text-sm text-ink-500">{BRAND.city}</div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-8">
              <div className="mb-4 text-xs uppercase tracking-widest text-ink-400">Suivez-nous</div>
              <div className="flex gap-3">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200/40 text-ink-700 transition-all hover:border-gold-500 hover:bg-ink-950 hover:text-gold-400"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={BRAND.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200/40 text-ink-700 transition-all hover:border-gold-500 hover:bg-ink-950 hover:text-gold-400"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={whatsappLink('Bonjour Prestance X !')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200/40 text-ink-700 transition-all hover:border-gold-500 hover:bg-ink-950 hover:text-gold-400"
                >
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div
            className={`reveal rounded-2xl border border-ink-200/40 bg-white p-8 shadow-lux sm:p-10 ${visible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '150ms' }}
          >
            <h3 className="font-display text-2xl font-medium text-ink-900">Envoyez-nous un message</h3>
            <p className="mt-2 text-sm text-ink-500">
              Votre message sera transmis via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-widest text-ink-600">
                  Nom
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom complet"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-xs font-medium uppercase tracking-widest text-ink-600">
                  Téléphone
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+228 ..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-widest text-ink-600">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Votre message ou demande..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                {sent ? (
                  <>
                    <Check size={16} />
                    Message envoyé
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Envoyer
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
