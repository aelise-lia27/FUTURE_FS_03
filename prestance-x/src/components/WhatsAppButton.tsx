import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { whatsappLink } from '../data/content';

export default function WhatsAppButton() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setBubble(true), 1500);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-end gap-3 transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      {/* Tooltip bubble */}
      {bubble && (
        <div className="relative hidden items-center sm:flex">
          <button
            onClick={() => setBubble(false)}
            className="absolute -right-1 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink-800 text-ink-300 hover:text-cream-50"
            aria-label="Fermer"
          >
            <X size={11} />
          </button>
          <div className="rounded-2xl rounded-br-none border border-ink-200/20 bg-ink-900 px-4 py-3 shadow-lux">
            <p className="text-sm text-cream-100">Besoin d'aide ?</p>
            <p className="text-xs text-ink-400">Écrivez-nous sur WhatsApp</p>
          </div>
        </div>
      )}

      {/* Button */}
      <a
        href={whatsappLink('Bonjour Prestance X, je souhaite passer une commande.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Commander sur WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/50"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
        <MessageCircle size={26} className="relative" fill="currentColor" />
      </a>
    </div>
  );
}
