import { Link, useLocation } from 'react-router-dom';
import { Images, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { getWhatsAppUrl } from '../config/brand';

export function MobileBottomBar() {
  const { pathname } = useLocation();
  const builderHref = pathname === '/' ? '#armar-pileta' : '/#armar-pileta';

  return (
    <nav
      aria-label="Accesos rápidos móviles"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_-8px_25px_rgba(11,36,71,0.08)] lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={builderHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-brand-navy transition active:scale-95 hover:bg-sky-50"
        >
          <SlidersHorizontal className="h-5 w-5 text-brand-ocean" />
          <span className="text-[11px] font-bold">Armar pileta</span>
        </a>

        <Link
          to="/obras"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-brand-navy transition active:scale-95 hover:bg-sky-50"
        >
          <Images className="h-5 w-5 text-brand-ocean" />
          <span className="text-[11px] font-bold">Ver obras</span>
        </Link>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-extrabold text-white shadow transition active:scale-95 hover:bg-emerald-600"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
