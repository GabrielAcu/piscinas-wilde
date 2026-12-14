import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp a Piscinas Wilde"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-emerald-500 p-3.5 text-white shadow-xl transition-all hover:-translate-y-0.5 hover:bg-emerald-600 sm:px-5 sm:py-3.5"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 opacity-75" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="hidden text-sm font-bold sm:inline">Presupuesto sin cargo</span>
    </a>
  );
}
