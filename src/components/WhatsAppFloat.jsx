import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp a Piscinas Wilde"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-emerald-500 px-5 py-3.5 text-white shadow-xl transition-all hover:-translate-y-0.5 hover:bg-emerald-600 lg:flex"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 opacity-75" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="text-sm font-bold">Presupuesto sin cargo</span>
    </a>
  );
}
